// Wird. This small starter fetches Wird, keeps the last version that worked, and runs it.
const began = Date.now();
const base = "https://kaiyrly.github.io/wird-reader/next/";
const fm = FileManager.local();
const dir = fm.joinPath(fm.documentsDirectory(), "Wird2");
if (!fm.fileExists(dir)) fm.createDirectory(dir, true);
const at = (name) => fm.joinPath(dir, name);
const file = (hash) => "code-" + hash + ".js";
// The app and every widget size keep their own note, so they never overwrite each other's:
// latest: newest version seen, at: when, asked: last look for a new one, good: last version that worked here, bad: one that failed here.
const me = config.runsInWidget ? "widget-" + config.widgetFamily : "app";
const note = (name) => { try { return JSON.parse(fm.readString(at(name))) || {}; } catch (e) { return {}; } };
const mine = () => note("code-" + me + ".json");
const save = (changes) => fm.writeString(at("code-" + me + ".json"), JSON.stringify({ ...mine(), ...changes }));
const notes = () => fm.listContents(dir).filter((f) => /^code-.*\.json$/.test(f)).map(note);
const newest = (key) => Math.max(0, ...notes().map((x) => x[key] || 0));
// A short fingerprint of a text. Not for secrets, only to notice an old or cut download. Same code on the phone and in the build.
function sum(text) {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (b >>> 0).toString(16).padStart(8, "0") + (a >>> 0).toString(16).padStart(8, "0");
}
// A version is used only when its file is complete.
const whole = (hash) => { try { return !!hash && sum(fm.readString(at(file(hash)))) === hash; } catch (e) { return false; } };
async function fetchNew(wait) {
  save({ asked: Date.now() });
  const list = new Request(base + "files.json?t=" + Date.now());
  list.timeoutInterval = wait;
  const hash = (await list.loadJSON())["code.js"];
  if (!hash) return;
  if (!whole(hash)) {
    const request = new Request(base + "code.js?h=" + hash);
    request.timeoutInterval = wait;
    const text = await request.loadString();
    if (sum(text) !== hash) throw new Error("The download was not complete.");
    fm.writeString(at(file(hash)), text);
  }
  save({ latest: hash, at: Date.now() });
}
function load(hash) {
  let problem;
  for (const way of [
    () => importModule(at(file(hash))),
    () => importModule("Wird2/" + file(hash)),
    () => { const m = { exports: {} }; new Function("module", "exports", fm.readString(at(file(hash))))(m, m.exports); return m.exports; },
  ]) try { const code = way(); if (code && code.main) return code; } catch (e) { problem = e; }
  throw problem || new Error("Wird could not be loaded.");
}
// The versions on this phone, best first: the newest, the last good one here, then whatever worked elsewhere or is still there.
function choices() {
  const { good, bad } = mine(), all = notes().sort((a, b) => (b.at || 0) - (a.at || 0));
  const disk = fm.listContents(dir).map((f) => (/^code-([0-9a-f]{16})\.js$/.exec(f) || [])[1]);
  const list = [all.length ? all[0].latest : null, good, ...all.map((x) => x.good), ...disk].filter(whole);
  // One that failed here comes last, but it is never given up: the phone itself may have changed since.
  return [...new Set([...list.filter((x) => x !== bad), ...list])];
}
// Which Wird itself belongs to the version that just worked, for the short way below. The app only takes back what is out of date.
function remember(hash) {
  try {
    const core = "core-" + (/["']([0-9a-f]{16})["']/.exec(fm.readString(at(file(hash)))) || [])[1] + ".js";
    if (!fm.fileExists(at(core))) return;
    const last = note(QUICK);
    if (config.runsInWidget) { if (last.core !== core && !(last.not === core && Math.abs(began - last.at) < 6 * 3600000)) fm.writeString(at(QUICK), JSON.stringify({ core })); }
    else for (const f of fm.listContents(dir)) if (/^quick-.*\.json$/.test(f) && note(f).core !== core && note(f).not !== core) fm.remove(at(f));
  } catch (e) { console.warn("Wird: " + e); }
}
function worked(hash) {
  remember(hash);
  const { good, bad } = mine();
  if (good === hash) return;
  save({ good: hash, bad: bad === hash ? null : bad, trying: null, tries: 0 });
  const used = notes().reduce((all, x) => all.concat(x.good, x.latest), []);
  for (const f of fm.listContents(dir)) if (/^code-.*\.js$/.test(f) && !used.some((x) => x && f === file(x))) fm.remove(at(f));
}
async function run() {
  let list = choices();
  if (!list.length) { await fetchNew(20); list = choices(); }
  if (!list.length) throw new Error("no version");
  for (let i = 0; ; i++) {
    const hash = list[i], other = i + 1 < list.length, known = mine();
    if (known.good !== hash) {
      const tries = known.trying === hash ? known.tries + 1 : 1;
      // iOS stops a widget without a word. A new version that never once finished is left alone.
      if (tries > 5 && other) { save({ bad: hash, trying: null, tries: 0 }); continue; }
      save({ trying: hash, tries });
    }
    let ran = false;
    try { return await load(hash).main({ base, ok() { ran = true; worked(hash); } }); } catch (e) {
      // Once it has shown something, a later problem is no reason to start another version on top.
      if (ran || !other) throw e;
      if (mine().good !== hash) save({ bad: hash, trying: null, tries: 0 });
    }
  }
}
// Somebody waits: a tap, or the redraw just after it. Nothing is checked, listed or fetched then, Wird runs at once, as one plain script.
// Everything else is for the quiet runs. If the short way does not work, the usual way follows.
const QUICK = "quick-" + me + ".json";
async function straight() {
  if (!config.runsInWidget) return false;
  let shown = false, core;
  try {
    if (!args.widgetAction && !(Math.abs(began - note("tap-" + config.widgetFamily + ".json").end) < 20000)) return false;
    core = note(QUICK).core;
    if (!core) return false;
    const own = { Alert, Color, Data, Device, DocumentPicker, FileManager, Font, Image, LinearGradient, ListWidget, Notification, Point, Request, Safari, Script, Size, Timer, WebView, args, config };
    const m = { exports: {} };
    new Function("module", "exports", ...Object.keys(own), fm.readString(at(core)))(m, m.exports, ...Object.values(own));
    await m.exports.main({ base, began, quick: true, ok() { shown = true; } });
  } catch (e) { console.warn("Wird: " + e); }
  // A version that cannot start this way is left alone for six hours, or every tap would pay for both.
  if (!shown) try { fm.writeString(at(QUICK), JSON.stringify({ not: core, at: began })); } catch (e) {}
  return shown;
}
if (!(await straight())) {
const quiet = (e) => console.warn("Wird update: " + e);
const age = Date.now() - newest("asked"), first = !choices().length, widget = config.runsInWidget;
const early = !widget && !first && age > 600000 ? fetchNew(20).catch(quiet) : null;
let failed = false;
try { await run(); } catch (e) {
  failed = true;
  const text = first ? "Wird needs internet the first time · Алғаш рет интернет керек" : "Wird could not start: " + (e.message || e);
  if (widget) {
    const box = new ListWidget();
    box.addText(first ? "Tap to start Wird · Бастау үшін басыңыз" : text);
    box.url = "scriptable:///run?scriptName=" + encodeURIComponent(Script.name());
    Script.setWidget(box);
  } else {
    const box = new Alert();
    box.title = text;
    box.addAction("OK");
    await box.present();
  }
}
if (early) await early;
// After a failure look for a better version right away, otherwise every three hours. A tap never waits.
if (failed ? !first : widget && !args.widgetAction && age > 3 * 3600000) await fetchNew(8).catch(quiet);
}
Script.complete();

// Wird for Scriptable. Name this script Wird.
const base = "https://kaiyrly.github.io/wird-reader/";
const files = FileManager.local();
const folder = files.joinPath(files.documentsDirectory(), "WirdReader");
if (!files.fileExists(folder)) files.createDirectory(folder, true);
const path = (name) => files.joinPath(folder, name.replace("/", "-"));
const read = (name) =>
  files.fileExists(path(name))
    ? JSON.parse(files.readString(path(name)))
    : null;
const write = (name, value) =>
  files.writeString(path(name), JSON.stringify(value));
const now = new Date();
const day =
  Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000;
const query = args.queryParameters || {};
let settings = read("plan") || { start: day, index: 0, kk: false };
if (query.index && /^\d+$/.test(query.index)) {
  settings = {
    start: day,
    index: Number(query.index),
    kk: query.lang === "kk",
  };
}
write("plan", settings);
const widget = new ListWidget();
widget.backgroundColor = new Color("#164c42");
widget.url = base;
function line(value, size, gold = false, limit = 1) {
  const text = widget.addText(value);
  text.font = Font.systemFont(size);
  text.textColor = new Color(gold ? "#f6dfac" : "#fffdf0");
  text.lineLimit = limit;
  text.minimumScaleFactor = 0.75;
  text.centerAlignText();
}
async function load(name) {
  const cached = read(name);
  if (cached) return cached;
  const request = new Request(base + name);
  request.timeoutInterval = 10;
  const value = await request.loadJSON();
  write(name, value);
  return value;
}
try {
  const order = await load("order.json");
  const elapsed = Math.max(0, day - settings.start);
  const key = order[(settings.index + elapsed) % order.length];
  const [chapter, verse, part] = key.split(":").map(Number);
  const chapterData = await load("data/" + chapter + ".json");
  const row = chapterData.rows[verse - 1];
  const words = row.parts[part];
  const link = base + "?lesson=" + key;
  widget.url = link;
  const large = config.widgetFamily === "large" || !config.runsInWidget;
  const small = config.widgetFamily === "small";
  line(
    "Wird   ·   " +
      chapter +
      ":" +
      verse +
      (row.parts.length > 1 ? "   " + (part + 1) + "/" + row.parts.length : ""),
    13,
    true,
  );
  widget.addSpacer();
  const action = args.widgetAction && args.widgetAction.id;
  const slot = Math.floor(now.getHours() / 3);
  const previous = read("study");
  const state =
    previous &&
    previous.key === key &&
    previous.day === day &&
    previous.slot === slot
      ? previous
      : { key, day, slot, index: slot % words.length, hidden: false };
  if (action === "next" || action === "prev") {
    state.index =
      (state.index + words.length + (action === "next" ? 1 : -1)) %
      words.length;
  }
  if (action === "recall") state.hidden = !state.hidden;
  write("study", state);
  const wordIndex = state.index;
  const word = words[wordIndex];
  const kk = settings.kk;
  const meaning = kk ? row.kk : row.en;
  line(
    small ? word.ar : words.map((w) => w.ar).join(" "),
    small ? 26 : 24,
    false,
    large ? 3 : 2,
  );
  widget.addSpacer();
  if (!small && large) {
    line(
      state.hidden
        ? kk
          ? "Мағынасын еске түсіріңіз"
          : "Recall the meaning"
        : meaning,
      14,
      false,
      2,
    );
    widget.addSpacer();
  }
  line(
    state.hidden
      ? word.ar
      : small
        ? word.meaning
        : word.ar + "  ·  " + word.meaning,
    small ? 14 : 16,
    true,
    1,
  );
  if (!small) {
    if (large)
      line([word.sound, word.root].filter(Boolean).join("   ·   "), 14);
    widget.addSpacer();
    const bar = widget.addStack();
    bar.layoutHorizontally();
    if (
      typeof bar.addButton === "function" &&
      parseInt(Device.systemVersion()) >= 17
    ) {
      bar.addSpacer();
      bar.addButton("‹", { id: "prev" });
      bar.addSpacer(10);
      bar.addButton(
        state.hidden ? (kk ? "Көрсету" : "Reveal") : kk ? "Жасыру" : "Hide",
        { id: "recall" },
      );
      bar.addSpacer(10);
      bar.addButton("›", { id: "next" });
      bar.addSpacer();
    }
    if (large) {
      widget.addSpacer();
      const open = widget.addText(
        wordIndex +
          1 +
          "/" +
          words.length +
          (kk ? "   Талдау ↗" : "   Explore ↗"),
      );
      open.url = link + "&word=" + wordIndex;
      open.textColor = new Color("#f6dfac");
      open.font = Font.mediumSystemFont(14);
      open.centerAlignText();
    }
  }
  if (small) widget.url = link + "&word=" + wordIndex;
} catch (error) {
  line("Wird", 22, true);
  line("Open Scriptable online to refresh", 14, false, 3);
}
widget.refreshAfterDate = new Date(
  now.getFullYear(),
  now.getMonth(),
  now.getDate(),
  3 * (Math.floor(now.getHours() / 3) + 1),
);
Script.setWidget(widget);
if (!config.runsInWidget) await widget.presentLarge();
Script.complete();

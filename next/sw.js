// Files are cached by content, so an update downloads only what changed.
const files = {"index.html":"52b7f46a7d52","app.js":"9cbffca06a8d","style.css":"81f2c7ff7822","manifest.webmanifest":"c4001db88110","icon.png":"9ff56d13dedb","AmiriQuran.woff2":"35f4f02bbde8","22.mp3":"8b7bca4eda67","23.mp3":"fb84915a29ea","24.mp3":"62f55e161994","25.mp3":"ca45f73f9799","data/1.json":"0c02de324345","data/10.json":"db4bd04b4be2","data/100.json":"bb3b3a27cc20","data/101.json":"4b65464591e4","data/102.json":"88b7ad607728","data/103.json":"9c8cdae3c964","data/104.json":"b49cce7aeae0","data/105.json":"7b6e5361264b","data/106.json":"708476ece4fa","data/107.json":"8f57ff339e32","data/108.json":"065bbfef5ce4","data/109.json":"a48cae9d5c2a","data/11.json":"f7bae96cb187","data/110.json":"7d91a1297b74","data/111.json":"25eb2e04d16d","data/112.json":"b9b6b4d25377","data/113.json":"2f7a7acefc77","data/114.json":"fecf9b2ad9eb","data/12.json":"8570530b945b","data/13.json":"b7e0c3c5c0d3","data/14.json":"5f3df8a76c84","data/15.json":"069257ead8c3","data/16.json":"80c424f36fe2","data/17.json":"b3722be0436e","data/18.json":"c6ff6cba877c","data/19.json":"0d0f5ac8463a","data/2.json":"e0e8add395e6","data/20.json":"f19c882fa3ad","data/21.json":"e85bbb08ab02","data/22.json":"79ca2867d68f","data/23.json":"9ae19956cdcb","data/24.json":"c17238d52efe","data/25.json":"17f063646ce1","data/26.json":"e1acae9cf622","data/27.json":"c830b5a88da9","data/28.json":"a5dfe3bc39c5","data/29.json":"b4fd2fa334bf","data/3.json":"68766eb1993c","data/30.json":"58ec2c0e1894","data/31.json":"be1f6587eb08","data/32.json":"ee03eaaff3ff","data/33.json":"3a872184fd2b","data/34.json":"ffd248a3f6f8","data/35.json":"534c0a668a62","data/36.json":"b5a393a8fdc4","data/37.json":"8afc96e46983","data/38.json":"60e6b32a81d9","data/39.json":"ea9f0a3ba126","data/4.json":"766e3760e847","data/40.json":"52b37efb303c","data/41.json":"276dd5414aa4","data/42.json":"f4d12cb79ebc","data/43.json":"ae3effdc02a5","data/44.json":"ef6890074505","data/45.json":"a651cdc7ac6e","data/46.json":"22e53c25646b","data/47.json":"a2ffebff11dc","data/48.json":"ac69d6d919ce","data/49.json":"e3c49f0fd58a","data/5.json":"d580b84c91b9","data/50.json":"3c8b9cacac7e","data/51.json":"55f4cd7a5aaf","data/52.json":"046e262127fc","data/53.json":"733e037251e8","data/54.json":"e545007176ef","data/55.json":"fbfd84b2adb8","data/56.json":"aee051f1aaa0","data/57.json":"cf63308491c9","data/58.json":"bf0b2bb970db","data/59.json":"e399b23fc3a9","data/6.json":"797fb401e73d","data/60.json":"9c8c24a39330","data/61.json":"476e3e5d63b1","data/62.json":"b147fbc700dd","data/63.json":"00c1adfc091d","data/64.json":"bd4958730eac","data/65.json":"f92259bb9721","data/66.json":"71a93e59ab12","data/67.json":"ba4f8077f258","data/68.json":"6c16b0a2a612","data/69.json":"32453bfdf7fe","data/7.json":"101a1edcfe49","data/70.json":"9db9aa5562a8","data/71.json":"aca38bcb7680","data/72.json":"4a23bd1898fe","data/73.json":"4b374c555a19","data/74.json":"f06617ec7171","data/75.json":"173763def49d","data/76.json":"3394e11039c9","data/77.json":"7487d91eae8f","data/78.json":"b87c9c3d1ef9","data/79.json":"11da2b33e617","data/8.json":"cff63c765598","data/80.json":"3bd5838a2152","data/81.json":"615122275078","data/82.json":"c4948b1242a7","data/83.json":"025047e7a014","data/84.json":"bdbb91214d1d","data/85.json":"f358b6384c5f","data/86.json":"be7348292a38","data/87.json":"327015535369","data/88.json":"a2dd2d75dcbc","data/89.json":"7331ed33d9f7","data/9.json":"dc121be80a68","data/90.json":"643e288763fc","data/91.json":"c37f978b983b","data/92.json":"86b343a6617f","data/93.json":"89ac701e4ce0","data/94.json":"44d8f28429da","data/95.json":"27e309de026c","data/96.json":"f1db84aa58d9","data/97.json":"f7d1bea2ac81","data/98.json":"4216f4fc101e","data/99.json":"18fac163791b","data/credits.txt":"068d5ece0e74"};
const first = ["index.html","app.js","style.css","manifest.webmanifest","icon.png","AmiriQuran.woff2","data/1.json","data/78.json","data/79.json","data/80.json","data/81.json","data/82.json","data/83.json","data/84.json","data/85.json","data/86.json","data/87.json","data/88.json","data/89.json","data/90.json","data/91.json","data/92.json","data/93.json","data/94.json","data/95.json","data/96.json","data/97.json","data/98.json","data/99.json","data/100.json","data/101.json","data/102.json","data/103.json","data/104.json","data/105.json","data/106.json","data/107.json","data/108.json","data/109.json","data/110.json","data/111.json","data/112.json","data/113.json","data/114.json"];
const CACHE = "wnext-files";
const scope = self.registration.scope;
const keyOf = (path) => scope + path + "?h=" + files[path];
async function keep(path) {
  const cache = await caches.open(CACHE);
  if (await cache.match(keyOf(path))) return;
  const r = await fetch(new Request(scope + path, { cache: "reload" }));
  if (!r.ok) throw Error(path + " " + r.status);
  await cache.put(keyOf(path), r);
}
async function all(list, strict) {
  for (let i = 0; i < list.length; i += 6) {
    const jobs = await Promise.allSettled(list.slice(i, i + 6).map(keep));
    if (strict && jobs.some((x) => x.status === "rejected")) throw Error("offline copy incomplete");
  }
}
self.addEventListener("install", (e) => e.waitUntil(all(first, true).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  await self.clients.claim();
  await all(Object.keys(files), false);
  const cache = await caches.open(CACHE), wanted = new Set(Object.keys(files).map(keyOf));
  for (const r of await cache.keys()) if (!wanted.has(r.url)) await cache.delete(r);
})()));
// The page asks again on every visit, so an interrupted download continues.
self.addEventListener("message", (e) => e.data === "fill" && e.waitUntil(all(Object.keys(files), false)));
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || !url.href.startsWith(scope)) return;
  let path = url.pathname.slice(new URL(scope).pathname.length) || "index.html";
  if (!files[path]) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    let r = await cache.match(keyOf(path));
    if (!r) {
      r = await fetch(new Request(scope + path));
      if (r.ok) e.waitUntil(cache.put(keyOf(path), r.clone()));
    }
    const range = /^bytes=(\d+)-(\d*)$/.exec(e.request.headers.get("range") || "");
    if (!range || r.status !== 200) return r;
    const body = await r.arrayBuffer(), from = Number(range[1]), to = Math.min(range[2] ? Number(range[2]) : Infinity, body.byteLength - 1);
    if (from > to) return new Response(null, { status: 416, headers: { "content-range": "bytes */" + body.byteLength } });
    return new Response(body.slice(from, to + 1), { status: 206, headers: { "content-type": r.headers.get("content-type") || "audio/mpeg", "content-range": `bytes ${from}-${to}/${body.byteLength}`, "content-length": String(to - from + 1), "accept-ranges": "bytes" } });
  })());
});

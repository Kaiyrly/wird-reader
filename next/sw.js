// Files are cached by content, so an update downloads only what changed.
const files = {"index.html":"52b7f46a7d52","app.js":"8cf05e32c6dd","style.css":"90f98d35ef42","manifest.webmanifest":"c4001db88110","icon.png":"9ff56d13dedb","AmiriQuran.woff2":"35f4f02bbde8","22.mp3":"8b7bca4eda67","23.mp3":"fb84915a29ea","24.mp3":"62f55e161994","25.mp3":"ca45f73f9799","data/1.json":"f62439ed65e4","data/10.json":"d552be88147d","data/100.json":"07da80bd8927","data/101.json":"b84ee58d38ff","data/102.json":"88b7ad607728","data/103.json":"0b187a3c888b","data/104.json":"b49cce7aeae0","data/105.json":"496933bf37ff","data/106.json":"101818f767b7","data/107.json":"7353b575784d","data/108.json":"a86b5bbaa90b","data/109.json":"7352005794bf","data/11.json":"beb7ecd63881","data/110.json":"7d91a1297b74","data/111.json":"25eb2e04d16d","data/112.json":"b9b6b4d25377","data/113.json":"0006ecbc69d8","data/114.json":"6f18c167c07c","data/12.json":"7aa25c68007e","data/13.json":"82202687cb66","data/14.json":"877e32da57dc","data/15.json":"c516443e6962","data/16.json":"ef6033053b30","data/17.json":"5d12f0aa4e08","data/18.json":"133744b766f3","data/19.json":"7e3e4710f69f","data/2.json":"ae9f6bc113dc","data/20.json":"7582ca152d49","data/21.json":"d6317c07779e","data/22.json":"f1408e5b1ced","data/23.json":"2348512a020e","data/24.json":"05f671c89d47","data/25.json":"61a5c57c7612","data/26.json":"96a014190882","data/27.json":"faaf75c7e391","data/28.json":"f8d32cf8848c","data/29.json":"4d006f987faf","data/3.json":"fcccc177123f","data/30.json":"eda96a650af9","data/31.json":"1c0c6973e9df","data/32.json":"5fa13138dc70","data/33.json":"4308cc668ecf","data/34.json":"173255ef13ef","data/35.json":"a8b18db59262","data/36.json":"82b83eb4e8b7","data/37.json":"763205ef7bba","data/38.json":"1970047bbce4","data/39.json":"b32b54582ad7","data/4.json":"247673300a18","data/40.json":"dc5fdca701f0","data/41.json":"cd3167899152","data/42.json":"c36408bcaf2f","data/43.json":"46c370f18c71","data/44.json":"fd4dadc42b0b","data/45.json":"c8c084f4a737","data/46.json":"ebf6ab35fefe","data/47.json":"4eb0b8c3a04c","data/48.json":"a92d55bf8592","data/49.json":"ed464d1416fe","data/5.json":"8eb6b30ee7c1","data/50.json":"8cf8b75d39bb","data/51.json":"a254545b89b2","data/52.json":"66e9543db6d3","data/53.json":"c73b9720c26a","data/54.json":"5a2eb9aca244","data/55.json":"43536fe52cef","data/56.json":"4b3e742bb8d7","data/57.json":"76b4bd298d29","data/58.json":"6113284e3163","data/59.json":"e72af50a655f","data/6.json":"7c9c3f2d15da","data/60.json":"d98375b1c211","data/61.json":"dcb337e3233d","data/62.json":"8207f19ebbf8","data/63.json":"2eb4ffbe669e","data/64.json":"b2cf230681b9","data/65.json":"dd857d422bfb","data/66.json":"243a99a91a5b","data/67.json":"e13ac6061c02","data/68.json":"239dc707db3c","data/69.json":"13a4c41717e8","data/7.json":"05c3780c7b76","data/70.json":"ffda0dc4e381","data/71.json":"91c8c2070a64","data/72.json":"3cc8ef51e86f","data/73.json":"b5007a9cb4c9","data/74.json":"d803d92d9de0","data/75.json":"6b487422d3b4","data/76.json":"04aae45b82f8","data/77.json":"8bd10d2e4ee7","data/78.json":"2bd1c543f658","data/79.json":"61f185f1391b","data/8.json":"94819b69f9ef","data/80.json":"10665eb1feb6","data/81.json":"989d81bafb46","data/82.json":"728687b6a571","data/83.json":"6eb3e4970211","data/84.json":"a3a0f994bda3","data/85.json":"3b5ded9fc4aa","data/86.json":"a43e55dbed31","data/87.json":"ed7e7e24d428","data/88.json":"e6e3bff61eb1","data/89.json":"dacac0d744db","data/9.json":"fc5af0c57144","data/90.json":"32fcec8087c6","data/91.json":"7338f74f41df","data/92.json":"86b343a6617f","data/93.json":"89ac701e4ce0","data/94.json":"44d8f28429da","data/95.json":"37bb25916665","data/96.json":"def2cada4518","data/97.json":"95e041bb0a6b","data/98.json":"53b93c9ffaa4","data/99.json":"e29982ba9e0a","data/credits.txt":"068d5ece0e74"};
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

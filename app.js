/* Offline companion. Data arrives encrypted (data.bin); the key comes from the install link (?k=).
   Tickets are imported on each phone from a pack file and kept only in this app's storage. */
"use strict";

const ICONS = {
  sound: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.4a8 8 0 0 1 0 11.2"/>',
  pass: '<path d="M4 7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v2a2 2 0 0 0 0 4v4a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-4a2 2 0 0 0 0-4Z"/><path d="M9.5 4v16" stroke-dasharray="1.5 2.5"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="3.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M7.6 13.6h.01M12 13.6h.01M16.4 13.6h.01M7.6 17h.01M12 17h.01"/>',
  train: '<rect x="5" y="3" width="14" height="14" rx="3.5"/><path d="M5 10.5h14M9 20.5l-2 1.5M15 20.5l2 1.5M8.5 13.8h.01M15.5 13.8h.01"/><path d="M8 17l-1.5 2.5M16 17l1.5 2.5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
  walk: '<circle cx="13" cy="4.2" r="1.9"/><path d="m9 21 2.3-5.6L9.6 12l1-4.6 3 1.9 3.4 1.2M11.3 15.4 14.5 21M10.6 7.4 7.2 9.2 6.4 12.6"/>',
  bus: '<rect x="4.5" y="4" width="15" height="14" rx="3"/><path d="M4.5 11.5h15M7.5 18v2M16.5 18v2M8 14.9h.01M16 14.9h.01"/>',
  cloud: '<path d="M7.5 18.5a4.2 4.2 0 0 1-.5-8.4 5.6 5.6 0 0 1 10.8 1.3 3.6 3.6 0 0 1-.6 7.1Z"/>',
  case: '<rect x="4" y="8" width="16" height="12" rx="2.5"/><path d="M9 8V5.5A1.5 1.5 0 0 1 10.500 4h3A1.5 1.5 0 0 1 15 5.500V8M9 8v12M15 8v12"/>',
  route: '<circle cx="6" cy="18.500" r="2.300"/><circle cx="18" cy="5.500" r="2.300"/><path d="M8.300 18.500H15a3.300 3.300 0 0 0 0-6.600H9a3.200 3.200 0 0 1 0-6.400h6.700"/>',
  chevd: '<path d="m5 9 7 7 7-7"/>', arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  live: '<circle cx="12" cy="12" r="2"/><path d="M8 16a5.700 5.700 0 0 1 0-8M16 8a5.700 5.700 0 0 1 0 8M5.200 18.800a9.600 9.600 0 0 1 0-13.600M18.800 5.200a9.600 9.600 0 0 1 0 13.600"/>',
  swap: '<path d="M4 9.5h13.5L14 6M20 14.5H6.5L10 18"/>',
  ticket: '<path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a3 3 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a3 3 0 0 0 0-6Z"/><path d="M14 5v2.5M14 11v2M14 16.5V19"/>',
  list: '<path d="M9 6.5h11M9 12h11M9 17.5h11"/><path d="m3.5 6.5 1.3 1.3 2.2-2.6M3.5 12l1.3 1.3L7 10.7M3.5 17.5l1.3 1.3L7 16.2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.1"/>',
  left: '<path d="m15 5-7 7 7 7"/>', right: '<path d="m9 5 7 7-7 7"/>', close: '<path d="M6 6l12 12M18 6 6 18"/>',
  pin: '<path d="M12 21s-7-6-7-11.5a7 7 0 0 1 14 0C19 15 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
  car: '<path d="M5 17v1.5M19 17v1.5M3.5 13l1.8-5.2A2 2 0 0 1 7.2 6.5h9.6a2 2 0 0 1 1.9 1.3L20.5 13v4h-17Z"/><path d="M3.5 13h17M7 15.2h.01M17 15.2h.01"/>',
  nav: '<path d="M4 11.5 20 4l-7.5 16-2-6.5Z"/>',
  rise: '<path d="M3 19h18M7 19a5 5 0 0 1 10 0M12 10V3.5M9.2 6.3 12 3.5l2.8 2.8M4.6 12.6l1.4 1M19.4 12.6l-1.4 1"/>',
  set: '<path d="M3 19h18M7 19a5 5 0 0 1 10 0M12 3.5V10M9.2 7.2 12 10l2.8-2.8M4.6 12.6l1.4 1M19.4 12.6l-1.4 1"/>',
  bed: '<path d="M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11.5" r="2"/>',
  phone: '<path d="M6.5 3.5h3l1.5 4.5-2.2 1.4a11.5 11.5 0 0 0 5.8 5.8l1.4-2.2 4.5 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4z"/><path d="M14 14h2.5v2.5H14zM17.5 17.5H20V20h-2.5zM14 19h1.5M19 14h1"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  bell: '<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 2h-15Z"/><path d="M10 21h4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
  frame: '<path d="M4 9V6a2 2 0 0 1 2-2h3M15 4h3a2 2 0 0 1 2 2v3M20 15v3a2 2 0 0 1-2 2h-3M9 20H6a2 2 0 0 1-2-2v-3"/>',
  grow: '<path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/>',
  down: '<path d="M12 4v12M6.5 10.5 12 16l5.5-5.5M5 20h14"/>',
  plane: '<path d="M10.5 13.5 3 11l1.5-2 7 1 4-4.5c1-1 2.6-1.4 3.2-.8.6.6.2 2.2-.8 3.2L13.5 12l1 7-2 1.5-2.5-7.5-3 2.5.5 2.5-1.5 1-1.5-3-3-1.5 1-1.5 2.5.5Z"/>',
  cup: '<path d="M5 9h11v4.5A5.5 5.5 0 0 1 10.5 19h0A5.5 5.5 0 0 1 5 13.5Z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16M8.5 3.5V6M12 3.5V6"/>',
  chat: '<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4A8 8 0 1 1 20 12Z"/>',
  map: '<path d="m9 4.5-5 2v13l5-2 6 2 5-2v-13l-5 2Z"/><path d="M9 4.5v13M15 6.5v13"/>',
  alert: '<path d="M12 4 2.5 20h19Z"/><path d="M12 10v4.5M12 17.4v.1"/>',
  camera: '<path d="M4 8h3l2-2.5h6L17 8h3v11H4Z"/><circle cx="12" cy="13" r="3.5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  // what each ticket or booking is (data.bin gives the name): stadium, mine, castle…
  football: '<circle cx="12" cy="12" r="9"/><path d="m12 8.3 3.5 2.5-1.3 4.1H9.8l-1.3-4.1Z"/><path d="M12 8.3V3M15.5 10.8l5-1.6M14.2 14.9l3.1 4.3M9.8 14.9l-3.1 4.3M8.5 10.8l-5-1.6"/>',
  mine: '<path d="M3 9.5h18l-2 7H5Z"/><path d="M6 9.5c.3-2 1.6-3 3-2.7.6-1.6 2.5-2.3 4-1.3 1.5-.8 3.5 0 4 1.8 1.3.1 2 1 2 2.2"/><circle cx="8" cy="18.8" r="1.7"/><circle cx="16" cy="18.8" r="1.7"/><path d="M2 21.5h20"/>',
  crystal: '<path d="M6.5 4h11L21 9l-9 11L3 9Z"/><path d="M3 9h18M9.5 4 8 9l4 11 4-11-1.5-5"/>',
  castle: '<path d="M3 21h18M5 21v-9h3v9M16 21v-9h3v9M9.5 21V9h5v12"/><path d="m4.5 12 2-5 2 5M15.5 12l2-5 2 5M9 9l3-6 3 6"/><path d="M11 21v-2.5a1 1 0 0 1 2 0V21"/>',
  sportscar: '<path d="M4.5 16.5H3v-3.2l3-1.3 3-3.5h5.5l3.5 3.5 3 .9v3.6h-1.5M8.5 16.5h7"/><circle cx="6.5" cy="16.5" r="2"/><circle cx="17.5" cy="16.5" r="2"/>',
  boat: '<path d="M3 14h18l-2.5 4h-13Z"/><path d="M6 14v-3.5h9.5L18 14M9 10.5V8h5v2.5"/><path d="M2.5 21.5c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1"/>',
  abbey: '<path d="M2.5 20.5h19"/><path d="M4 20.5c2-3 4-4.5 6-5V11l2-1.5 2 1.5v4.5c2 .5 4 2 6 5"/><path d="M12 9.5V3M10.8 5h2.4"/>',
  crown: '<path d="M4.5 17.5 3 7.5l5 4 4-6.5 4 6.5 5-4-1.5 10Z"/><path d="M4.5 21h15"/>',
  pyramid: '<path d="M12 3.5 2.5 19.5h19Z"/><path d="M12 3.5 9 19.5M7.2 11.5h9.6M4.9 15.5h14.2"/>',
  fireworks: '<path d="M12 3v3.5M12 17.5V21M3 12h3.5M17.5 12H21M5.6 5.6l2.5 2.5M15.9 15.9l2.5 2.5M5.6 18.4l2.5-2.5M15.9 8.1l2.5-2.5"/><circle cx="12" cy="12" r="1.5"/>',
  swisspass: '<rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="M8 9.5v5M5.5 12h5M13.5 10.2h4M13.5 13.8h4"/>',
  chocolate: '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M6 9h12M6 15h12M12 3v18"/>',
  road: '<path d="M8 3 4 21M16 3l4 18M12 4v2.5M12 10.5v3M12 17.5V20"/>',
  parking: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M10 17V7h3.5a3 3 0 0 1 0 6H10"/>',
  eiffel: '<path d="M12 2.5v3M10.5 5.5h3M10.5 5.5 9 11 5.5 21M13.5 5.5 15 11l3.5 10M8.5 11h7M5 21h4.5a2.5 2.5 0 0 1 5 0H19"/>',
  arch: '<path d="M4 21V5h16v16h-5v-6a3 3 0 0 0-6 0v6Z"/><path d="M4 8.5h16"/>',
  gondola: '<path d="M3 5.5 21 2.5M12 4v4"/><rect x="6" y="8" width="12" height="12" rx="3"/><path d="M6 13h12"/>',
  mountain: '<path d="M2.5 20.5 9 9l3.5 6 2.5-4 6.5 9.5Z"/><path d="m7.3 12 1.7 1.5 1.5-1.5"/>',
  fork: '<path d="M7 3v6.5a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V3M9 11.5V21M17 21V3c-2.2 1-3.5 3.6-3.5 7.5V13H17"/>',
  bag: '<path d="M5 8h14l-1.1 12.5H6.1Z"/><path d="M9 10.5V7a3 3 0 0 1 6 0v3.5"/>',
  landmark: '<path d="M3 20.5h18M4.5 17.5h15M12 3.5l8.5 4.5h-17ZM6.5 10.5v7M10 10.5v7M14 10.5v7M17.5 10.5v7"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.4 5.2-5.2 2.4 2.4-5.2Z"/>',
};
const ic = (n, cls = "ic") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const app = $("#app");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const dObj = (iso) => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); };
const fmt = (iso, long) => { const d = dObj(iso); return `${WD[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}`; };
const pad = (n) => (n < 10 ? "0" : "") + n;
const TZF = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Berlin", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hourCycle: "h23" });
// the time where the trip is, whatever the phone's own clock says: someone following along from another country sees the same day
function tripNow() { const p = Object.fromEntries(TZF.formatToParts(new Date()).map((x) => [x.type, +x.value])); return new Date(p.year, p.month - 1, p.day, p.hour, p.minute); }
const todayIso = () => { const d = tripNow(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };

let D = null;          // trip data
let T = null;          // imported tickets: {built, tickets:[...]} or null
let KEY = null;
const byDay = new Map(), byTicket = new Map(), stubs = new Map();

/* ---------- crypto ---------- */
function b64u(s) { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; return Uint8Array.from(atob(s), (c) => c.charCodeAt(0)); }
let keyObj = null, keyFor = null;
async function decryptBuf(buf) {
  if (keyFor !== KEY) { keyObj = await crypto.subtle.importKey("raw", b64u(KEY), "AES-GCM", false, ["decrypt"]); keyFor = KEY; }
  const bytes = new Uint8Array(buf);
  return crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes.slice(0, 12) }, keyObj, bytes.slice(12));
}
async function unseal(buf) {
  const plain = await decryptBuf(buf);
  const text = await new Response(new Blob([plain]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
  return JSON.parse(text);
}

/* ---------- local ticket storage (IndexedDB, this phone only) ---------- */
function idb(name = "companion") {
  return new Promise((res, rej) => {
    const r = indexedDB.open(name, 1);
    r.onupgradeneeded = () => r.result.createObjectStore("kv");
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
// earlier builds stored the pack under a name that gave the trip away: move it over once
async function migrateStore() {
  const OLD = atob("ZXVyb3BlLXRyaXA=");
  if (!indexedDB.databases || !(await indexedDB.databases()).some((d) => d.name === OLD)) return;
  const old = await idb(OLD);
  const buf = await new Promise((res) => { const q = old.transaction("kv").objectStore("kv").get("pack"); q.onsuccess = () => res(q.result); q.onerror = () => res(null); });
  old.close();
  if (buf && !(await kv("get", "pack"))) await kv("put", "pack", buf);
  indexedDB.deleteDatabase(OLD);
}
async function kv(op, k, v) {
  const db = await idb();
  return new Promise((res, rej) => {
    const tx = db.transaction("kv", op === "get" ? "readonly" : "readwrite");
    const st = tx.objectStore("kv");
    const q = op === "get" ? st.get(k) : op === "delete" ? st.delete(k) : st.put(v, k);
    q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error);
  });
}

/* ---------- helpers ---------- */
/* Photos ship as separate encrypted full-resolution files (ph/<slug>.bin). They're unlocked when a
   screen shows them and kept as blob URLs, then the rest are preloaded quietly in the background. */
const PH = new Map(), PHP = new Map(), DECODED = [];  // keep decoded images alive so they paint instantly
const photo = (slug) => !!(slug && D.photos[slug]);
// each photo exists at the sizes it's shown at: sm (thumbnails), md (cards), xl (full-screen headers)
const SIZES = ["sm", "md", "xl"];
function sizeFor(slug, want) {
  const have = (D.photoInfo[slug] && D.photoInfo[slug].sizes) || ["xl"];
  return SIZES.slice(SIZES.indexOf(want)).find((z) => have.includes(z)) || have[have.length - 1];
}
const bg = (slug, want = "md") => {
  if (!photo(slug)) return "";
  const z = sizeFor(slug, want), info = D.photoInfo[slug];
  const key = (info.files && info.files[z]) || `${slug}-${z}`, u = PH.get(key);
  return ` data-ph="${key}"${u ? ` style="--img:url('${u}')"` : ""}`;
};
function getPhoto(key) {
  if (PH.has(key)) return Promise.resolve(PH.get(key));
  if (!PHP.has(key)) PHP.set(key, fetch(`ph/${key}.bin`).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
    .then(decryptBuf).then(async (plain) => {
      const u = URL.createObjectURL(new Blob([plain], { type: "image/webp" }));
      // decoded before it's painted: no hitch (capped, so a stalled decode never leaves a blank photo)
      const im = new Image(); im.src = u; await Promise.race([im.decode().catch(() => {}), new Promise((r) => setTimeout(r, 1500))]);
      if (!key.includes("-xl-")) DECODED.push(im);  // thumbnails and cards stay decoded; full-size headers are too big to pin
      PH.set(key, u); return u;
    })
    .catch(() => { PHP.delete(key); return null; }));
  return PHP.get(key);
}
const phInto = (el) => getPhoto(el.dataset.ph).then((u) => { if (u) el.style.setProperty("--img", `url('${u}')`); });
// big card photos in long lists load as they scroll near (the thumbnail underneath shows at once)
const LIO = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { LIO.unobserve(e.target); phInto(e.target); } }), { rootMargin: "500px 0px" }) : null;
function hydrate(root) {
  root.querySelectorAll("[data-ph]").forEach((el) => {
    if (el.style.getPropertyValue("--img")) return;
    if (el.dataset.lazy && LIO) LIO.observe(el); else phInto(el);
  });
}
async function preloadPhotos() {  // small ones first, then cards, then headers
  const all = SIZES.flatMap((z) => Object.keys(D.photos).map((s) => { const i = D.photoInfo[s]; return i.files && (!i.pre || i.pre.includes(z)) && i.files[z]; }).filter(Boolean));
  const lanes = 3;
  await Promise.all(Array.from({ length: lanes }, async (_, k) => { for (let i = k; i < all.length; i += lanes) await getPhoto(all[i]); }));
  preloadMaps();
}
const areaOf = (slug) => { const i = slug && D.photoInfo && D.photoInfo[slug]; return i && i.area ? i.what : null; };
const legName = (k) => (D.legs.find((l) => l.key === k) || {}).name || "";
function tripState() {
  const t = todayIso(), first = D.days[0].date, last = D.days[D.days.length - 1].date;
  return t < first ? "before" : t > last ? "after" : "during";
}
const mins = (t) => { const m = /(\d{1,2}):(\d{2})/.exec(t || ""); return m ? +m[1] * 60 + +m[2] : null; };
function nextItem(day) {
  const now = tripNow(), n = now.getHours() * 60 + now.getMinutes();
  return day.items.find((i) => { const m = mins(i.t); return m != null && m + 20 >= n; }) || null;
}
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("on"), 2600); }
const plain = (html) => { const d = document.createElement("div"); d.innerHTML = html; return d.textContent; };  // tags out, &amp; → &

/* ---------- views ---------- */
/* ---------- journeys: tap a train on a day → route map, options, stop by stop ----------
   Everything is drawn from the trip data (real timetable stops and coordinates), so it works offline. */
const dur = (k) => (k < 60 ? `${k} min` : `${Math.floor(k / 60)} h${k % 60 ? ` ${pad(k % 60)}` : ""}`);
const MODE_IC = { car: "car", walk: "walk", bus: "bus", plane: "plane", train: "train" };
const gap = (a, b) => (mins(a) == null || mins(b) == null ? null : (mins(b) - mins(a) + 1440) % 1440);  // time between trains
const isRide = (g) => g.m !== "walk";
const lineChip = (g) => `<span class="ln ln-${g.m}" style="--c:${g.c};--ci:${g.i}">${esc(g.l)}</span>`;
const lineChips = (o) => { const r = o.g.filter(isRide).filter((g, i, x) => !i || x[i - 1].l !== g.l);  // same line twice in a row: one chip
  return `<span class="lns">${r.length ? r.map(lineChip).join(ic("right", "ic lsep")) : `<span class="ln ln-walk">${ic("walk")}</span>`}</span>`; };
const changesOf = (o) => Math.max(0, o.g.filter(isRide).length - 1);
const optPick = new Map();  // journey id → option on screen

/* ---------- maps ----------
   Official national maps (roads, relief, rails, water). The trip's areas ship with the app as a few
   bundles of tiles, so they work with no signal; anywhere else loads live when online. */
const wx = (lon) => (lon + 180) / 360, wy = (lat) => { const r = (lat * Math.PI) / 180; return (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2; };
const LIVE = {
  fr: (z, x, y) => `https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2&STYLE=normal&FORMAT=image/png&TILEMATRIXSET=PM&TILEMATRIX=${z}&TILEROW=${y}&TILECOL=${x}`,
  ch: (z, x, y) => `https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.pixelkarte-farbe/default/current/3857/${z}/${x}/${y}.jpeg`,
  de: (z, x, y) => `https://sgx.geodatenzentrum.de/wmts_basemapde/tile/1.0.0/de_basemapde_web_raster_farbe/default/GLOBAL_WEBMERCATOR/${z}/${y}/${x}.png`,
  at: (z, x, y) => `https://mapsneu.wien.gv.at/basemap/bmaphidpi/normal/google3857/${z}/${y}/${x}.jpeg`,
};
const within = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i][1] > y !== P[j][1] > y && x < ((P[j][0] - P[i][0]) * (y - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
function landAt(z, x, y) {  // whose map covers this tile
  if (z < 8) return "fr";
  const n = 2 ** z, lon = ((x + 0.5) / n) * 360 - 180, lat = (Math.atan(Math.sinh(Math.PI * (1 - (2 * (y + 0.5)) / n))) * 180) / Math.PI;
  return ["ch", "at", "de"].find((k) => D.land[k].some((P) => within(P, lon, lat))) || "fr";
}
const BUN = new Map(), TILES = new Map();  // open bundles; ready tiles, oldest first
function bundle(i) {
  if (!BUN.has(i)) BUN.set(i, (async () => { const r = "caches" in window && await caches.match(D.mt.f[i]); return r ? r.blob() : null; })().catch(() => null).then((b) => { if (!b) BUN.delete(i); return b; }));
  return BUN.get(i);
}
function tileUrl(z, x, y, saved) {
  const k = `${z}/${x}/${y}`; let p = TILES.get(k);
  if (p) { TILES.delete(k); TILES.set(k, p); return p; }
  p = (async () => {
    const o = D.mt.t[k], b = o && await bundle(o[0]);
    if (b) return URL.createObjectURL(b.slice(o[1], o[1] + o[2], "image/webp"));
    return null;
  })();
  p = p.then((u) => { if (u) return u; TILES.delete(k); return saved || !navigator.onLine ? null : LIVE[landAt(z, x, y)](z, x, y); });
  TILES.set(k, p);
  if (TILES.size > 420) { const [k0, p0] = TILES.entries().next().value; TILES.delete(k0); p0.then((u) => u && u.startsWith("blob:") && URL.revokeObjectURL(u)); }
  return p;
}
async function preloadMaps() {  // after the photos, one bundle at a time; the offline copy keeps them
  if (!("caches" in window) || !navigator.serviceWorker || !navigator.serviceWorker.controller) return;
  for (const f of D.mt.f) { try { if (!(await caches.match(f))) await (await fetch(f)).arrayBuffer(); } catch (_) { return; } }
}
function unline(s) {  // packed track shape → [lat, lon] points
  const o = []; let i = 0, a = 0, b = 0;
  const n = () => { let r = 0, h = 0, c; do { c = s.charCodeAt(i++) - 63; r |= (c & 31) << h; h += 5; } while (c >= 32); return r & 1 ? ~(r >> 1) : r >> 1; };
  while (i < s.length) { a += n(); b += n(); o.push([a / 1e5, b / 1e5]); }
  return o;
}
function legLines(o) {  // each part of a journey as points on the ground
  const L = [];
  o.g.forEach((g, i) => {
    if (g.s) { L.push({ g, i, p: g.w ? unline(g.w) : g.s.map((s) => [s[2], s[3]]) }); return; }
    const a = o.g[i - 1], b = o.g[i + 1], end = a && a.s && a.s[a.s.length - 1], st = b && b.s && b.s[0];
    const p = end && st ? [[end[2], end[3]], [st[2], st[3]]] : g.c && end ? [[end[2], end[3]], g.c] : g.c && st ? [g.c, [st[2], st[3]]] : null;
    if (p) L.push({ g, i, p });
  });
  return L;
}
const CATC = { cafe: "#B4632A", food: "#D9432F", sight: "#2F6FDB", shop: "#8A4FD0" };
const catIcon = (k) => (D.placeCats.find((c) => c.key === k) || {}).icon || "pin";
const maps = new Set();
let here = null, watchId = null;  // live position, shared by every map, only while one asks for it
function watchHere(m) {
  if (!navigator.geolocation) return toast("Location isn't available");
  m.follow = true; if (here) m.flyTo(here, Math.max(m.z, 15));
  if (watchId != null) return;
  watchId = navigator.geolocation.watchPosition((p) => {
    here = [p.coords.latitude, p.coords.longitude, p.coords.accuracy];
    maps.forEach((x) => { if (!x.box.isConnected) maps.delete(x); else if (x.follow) { x.follow = false; x.flyTo(here, Math.max(x.z, 15)); } else x.draw(); });
  }, (e) => { navigator.geolocation.clearWatch(watchId); watchId = null; m.follow = false; toast(e.code === 1 ? "Location is off for this app" : "Location not found yet"); }, { enableHighAccuracy: true, maximumAge: 10000, timeout: 30000 });
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && watchId != null) { navigator.geolocation.clearWatch(watchId); watchId = null; } });

class TripMap {
  constructor(box, { fit, trips = [], pins = [], onPick, full }) {
    Object.assign(this, { box, fitPts: fit, pins, onPick, full, ptr: new Map(), z: 0, cx: 0, cy: 0, W: 0, H: 0, els: new Map(), sel: null });
    box.innerHTML = `<div class="mt" aria-hidden="true"></div><svg class="mo jsvg" role="img" aria-label="Map"><g class="m-l"></g><g class="m-s"></g><g class="m-p"></g><g class="m-n"></g></svg>
      <div class="mc"><button type="button" data-m="in" aria-label="Zoom in">${ic("plus")}</button><button type="button" data-m="out" aria-label="Zoom out">${ic("minus")}</button></div>
      <div class="mc mc-2"><button type="button" data-m="here" aria-label="My location">${ic("nav")}</button><button type="button" data-m="fit" aria-label="Show all">${ic("frame")}</button></div><span class="mcr">© IGN · swisstopo · basemap.de · basemap.at</span>`;
    this.tl = box.querySelector(".mt"); this.svg = box.querySelector("svg"); this.g = Object.fromEntries(["l", "s", "p", "n"].map((k) => [k, box.querySelector(".m-" + k)]));
    this.setTrips(trips);
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-m]"); if (!b) return; const a = b.dataset.m; if (a === "in" || a === "out") this.zoomBy(a === "in" ? 1 : -1); else if (a === "fit") this.fit(true); else watchHere(this); });
    box.addEventListener("pointerdown", (e) => this.down(e)); box.addEventListener("pointermove", (e) => this.move(e));
    ["pointerup", "pointercancel"].forEach((n) => box.addEventListener(n, (e) => this.up(e)));
    box.addEventListener("wheel", (e) => { e.preventDefault(); this.stop(); const r = box.getBoundingClientRect(); this.zoomAt(this.z - Math.max(-60, Math.min(60, e.deltaY)) / (e.ctrlKey ? 60 : 160), e.clientX - r.left, e.clientY - r.top); this.draw(); }, { passive: false });
    new ResizeObserver(() => { const w = box.clientWidth, h = box.clientHeight; if (!w || (w === this.W && h === this.H)) return; const first = !this.W; this.W = w; this.H = h; if (first) this.fit(); else this.draw(); }).observe(box);
    maps.add(this);
  }
  setTrips(trips) {
    this.lines = trips.flatMap(({ o }, t) => legLines(o).map((s) => ({ ...s, t, w: s.p.map(([a, b]) => [wx(b), wy(a)]) })));
    this.g.l.innerHTML = this.lines.map(({ g, i }) => (isRide(g) ? `<path class="m-case"/><path class="m-line" data-leg="${i}" style="stroke:${g.c}"/>` : `<path class="m-walk" data-leg="${i}"/>`)).join("");
    let k = 0; const P = [...this.g.l.children]; this.lines.forEach((l) => { l.el = isRide(l.g) ? [P[k++], P[k++]] : [P[k++]]; });
    this.stops = []; const hub = new Map();
    trips.forEach(({ o, f, t }) => {
      const R = o.g.map((g, i) => ({ g, i })).filter((x) => x.g.s && x.g.s.length);
      R.forEach(({ g, i }, n) => { if (isRide(g)) g.s.forEach((s, j) => { const end = j === 0 || j === g.s.length - 1, term = (n === 0 && j === 0) || (n === R.length - 1 && j === g.s.length - 1), key = s[0]; if (end) { if (!hub.has(key) || term) hub.set(key, { n: s[0], x: wx(s[3]), y: wy(s[2]), r: term ? 2 : 1 }); } else this.stops.push({ n: s[0], x: wx(s[3]), y: wy(s[2]), r: 0, i }); }); });
    });
    this.stops = [...[...hub.values()].sort((a, b) => b.r - a.r), ...this.stops.filter((s) => !hub.has(s.n))];
  }
  leg(i) {  // one part of the journey picked: light it and zoom to it
    this.svg.dataset.pick = i ?? ""; const l = this.lines.filter((x) => x.i === i).flatMap((x) => x.p), all = this.fitPts;
    if (l.length) this.fitPts = l; this.fit(true); this.fitPts = all;
  }
  px(x, y) { const s = 256 * 2 ** this.z; return [(x - this.cx) * s + this.W / 2, (y - this.cy) * s + this.H / 2]; }
  fit(anim) {
    const P = this.fitPts.length ? this.fitPts : [[47.2, 8.2]], X = P.map((p) => wx(p[1])), Y = P.map((p) => wy(p[0]));
    const x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y), top = this.full ? 150 : 34, bot = this.full ? 120 : 34;
    const z = Math.max(5, Math.min(15.4, Math.log2(Math.min((this.W - 90) / Math.max(x1 - x0, 1e-9), (this.H - top - bot) / Math.max(y1 - y0, 1e-9)) / 256)));
    const to = [(x0 + x1) / 2, (y0 + y1) / 2 + (bot - top) / 2 / (256 * 2 ** z), z];
    if (anim) this.anim(...to); else { [this.cx, this.cy, this.z] = to; this.draw(); }
  }
  flyTo([lat, lon], z) { this.anim(wx(lon), wy(lat), z); }
  anim(cx, cy, z) {
    this.stop(); const a = [this.cx, this.cy, this.z], t0 = performance.now(), T = reduce ? 1 : 380;
    const step = (t) => { const k = Math.min(1, Math.max(0, t - t0) / T), e = 1 - (1 - k) ** 3, zz = a[2] + (z - a[2]) * e;
      const f = Math.abs(z - a[2]) < 0.01 ? e : (2 ** (-a[2]) - 2 ** -zz) / (2 ** (-a[2]) - 2 ** -z);  // keeps the target point still while zooming
      this.cx = a[0] + (cx - a[0]) * f; this.cy = a[1] + (cy - a[1]) * f; this.z = zz; this.paint(); this.raf = k < 1 ? requestAnimationFrame(step) : 0; };
    this.raf = requestAnimationFrame(step);
  }
  stop() { if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0; }
  zoomAt(z, x, y) {
    z = Math.max(5, Math.min(17.6, z)); const s0 = 256 * 2 ** this.z, s1 = 256 * 2 ** z, dx = x - this.W / 2, dy = y - this.H / 2;
    this.cx += dx / s0 - dx / s1; this.cy += dy / s0 - dy / s1; this.z = z;
  }
  zoomBy(d, x = this.W / 2, y = this.H / 2) { const z = Math.max(5, Math.min(17.6, this.z + d)), s0 = 256 * 2 ** this.z, s1 = 256 * 2 ** z, dx = x - this.W / 2, dy = y - this.H / 2; this.anim(this.cx + dx / s0 - dx / s1, this.cy + dy / s0 - dy / s1, z); }
  at(e) { const r = this.box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  down(e) {
    if (e.target.closest("button,a")) return;
    this.stop(); try { this.box.setPointerCapture(e.pointerId); } catch (_) {}
    if (!this.ptr.size) { this.moved = 0; this.multi = false; this.v = [0, 0]; } else this.multi = true;
    this.ptr.set(e.pointerId, this.at(e)); this.tm = e.timeStamp;
  }
  move(e) {
    const o = this.ptr.get(e.pointerId); if (!o) return;
    const n = this.at(e), s = 256 * 2 ** this.z;
    if (this.ptr.size === 1) {
      const dx = n[0] - o[0], dy = n[1] - o[1], dt = Math.max(1, e.timeStamp - this.tm); this.moved += Math.hypot(dx, dy);
      this.cx -= dx / s; this.cy -= dy / s; this.v = [0.7 * (dx / dt) + 0.3 * this.v[0], 0.7 * (dy / dt) + 0.3 * this.v[1]]; this.tm = e.timeStamp;
    } else {
      const q = [...this.ptr].find(([id]) => id !== e.pointerId)[1], d0 = Math.hypot(o[0] - q[0], o[1] - q[1]), d1 = Math.hypot(n[0] - q[0], n[1] - q[1]);
      this.cx -= (n[0] - o[0]) / 2 / s; this.cy -= (n[1] - o[1]) / 2 / s; this.moved += 9;
      if (d0 > 8 && d1 > 8) this.zoomAt(this.z + Math.log2(d1 / d0), (n[0] + q[0]) / 2, (n[1] + q[1]) / 2);
    }
    this.ptr.set(e.pointerId, n); this.draw();
  }
  up(e) {
    const p = this.ptr.get(e.pointerId); if (!p) return;
    this.ptr.delete(e.pointerId); if (this.ptr.size) { this.v = [0, 0]; return; }
    if (e.type === "pointercancel") return;
    if (!this.multi && this.moved < 9) {
      const t = e.timeStamp, dbl = this.lt && t - this.lt.t < 320 && Math.hypot(this.lt.p[0] - p[0], this.lt.p[1] - p[1]) < 34;
      this.lt = dbl ? null : { t, p };
      if (dbl) this.zoomBy(1, p[0], p[1]); else this.tap(p);
      return;
    }
    let [vx, vy] = e.timeStamp - this.tm > 60 || this.multi ? [0, 0] : this.v, l = performance.now();
    if (Math.hypot(vx, vy) < 0.15 || reduce) return;
    const glide = (t) => { const dt = Math.min(40, Math.max(0, t - l)), s = 256 * 2 ** this.z; l = t; this.cx -= (vx * dt) / s; this.cy -= (vy * dt) / s; const f = Math.exp(-dt / 210); vx *= f; vy *= f; this.paint(); this.raf = Math.hypot(vx, vy) > 0.02 ? requestAnimationFrame(glide) : 0; };
    this.raf = requestAnimationFrame(glide);
  }
  tap(p) {
    let b = null, d = 26;
    this.pins.forEach((q, i) => { const [x, y] = this.px(q.x, q.y), k = Math.hypot(x - p[0], y - p[1]) - (i === this.sel ? 4 : 0); if (k < d) { d = k; b = i; } });
    this.sel = b; this.draw(); if (this.onPick) this.onPick(b == null ? null : this.pins[b]);
  }
  draw() { if (!this.q) this.q = requestAnimationFrame(() => { this.q = 0; this.paint(); }); }
  paint() {
    if (!this.W) return;
    this.cx = Math.min(1, Math.max(0, this.cx)); this.cy = Math.min(1, Math.max(0, this.cy));
    this.tiles(); this.overlay();
  }
  tiles() {
    const want = new Map(), Z = Math.max(5, Math.min(17, Math.ceil(this.z - (this.z < 9.5 ? 0.75 : 0.3)))), hw = this.W / 2 / 256 / 2 ** this.z, hh = this.H / 2 / 256 / 2 ** this.z;
    for (const [z, saved] of [[Z - 5, 1], [Z - 3, 1], [Z - 1, 1], [Z, 0]]) {  // saved wider tiles sit underneath, so a gap is never blank
      if (z < 5) continue;
      const n = 2 ** z, m = z === Z && !this.raf ? 0.35 : 0;
      for (let x = Math.floor((this.cx - hw) * n - m); x <= (this.cx + hw) * n + m; x++) for (let y = Math.floor((this.cy - hh) * n - m); y <= (this.cy + hh) * n + m; y++)
        if (x >= 0 && y >= 0 && x < n && y < n && (!saved || D.mt.t[`${z}/${x}/${y}`])) want.set(`${z}/${x}/${y}`, [z, x, y, saved]);
    }
    for (const [k, im] of this.els) if (!want.has(k)) { im.remove(); this.els.delete(k); }
    for (const [k, [z, x, y, saved]] of want) {
      let im = this.els.get(k);
      if (!im) {
        im = document.createElement("img"); im.alt = ""; im.draggable = false; im.decoding = "async"; im.style.zIndex = z; im.onload = () => im.classList.add("on"); im.onerror = () => { im.removeAttribute("src"); };
        this.els.set(k, im); this.tl.append(im); tileUrl(z, x, y, saved).then((u) => { if (u && im.isConnected) im.src = u; });
      }
      const n = 2 ** z, [px, py] = this.px(x / n, y / n), s = 256 * 2 ** (this.z - z);
      im.style.transform = `translate3d(${px.toFixed(2)}px,${py.toFixed(2)}px,0) scale(${((s + 0.5) / 256).toFixed(5)})`;
    }
  }
  overlay() {
    const F = (n) => n.toFixed(1), W = this.W, H = this.H, boxes = this.full ? [[W - 62, H - 250, W, H], [0, 0, W, 70]] : [[W - 58, 0, W, 104], [W - 58, H - 118, W, H], [0, 0, 58, 58]], free = (b) => b[0] > 2 && b[2] < W - 2 && b[1] > 2 && b[3] < H - 2 && !boxes.some((c) => b[0] < c[2] && b[2] > c[0] && b[1] < c[3] && b[3] > c[1]);
    for (const l of this.lines) {
      let d = "", lx = 1e9, ly = 1e9; const n = l.w.length;
      l.w.forEach(([a, b], i) => { const [x, y] = this.px(a, b); if (i && i < n - 1 && Math.abs(x - lx) + Math.abs(y - ly) < 2) return; d += (i ? "L" : "M") + F(x) + " " + F(y); lx = x; ly = y; });
      l.el.forEach((e) => e.setAttribute("d", d));
    }
    const S = this.stops.map((s) => { const [x, y] = this.px(s.x, s.y); return { ...s, x, y, on: x > -20 && y > -20 && x < W + 20 && y < H + 20 }; });
    const near = (s, k) => S.some((o, j) => j < k && o.on && Math.hypot(o.x - s.x, o.y - s.y) < (s.r ? 9 : 7));
    let dots = "", names = "", pins = ""; const shown = S.filter((s, k) => s.on && !near(s, k));
    shown.slice().reverse().forEach((s) => { dots += s.r ? `<circle class="m-hub${s.r === 2 ? " m-term" : ""}" cx="${F(s.x)}" cy="${F(s.y)}" r="${s.r === 2 ? 6 : 4.6}"/>` : `<circle class="m-stop${String(s.i) === this.svg.dataset.pick ? " sel" : ""}" data-leg="${s.i}" cx="${F(s.x)}" cy="${F(s.y)}" r="3"/>`; });
    shown.forEach((s) => { if (s.r) boxes.push([s.x - 7, s.y - 7, s.x + 7, s.y + 7]); });
    const name = (t, x, y, r, big) => {
      const w = t.length * (big ? 6.9 : 6) + 6, h = 16;
      for (const [a, b, an] of [[x + r, y - 8, "start"], [x - r - w, y - 8, "end"], [x - w / 2, y - r - h, "middle"], [x - w / 2, y + r, "middle"]]) {
        const q = [a, b, a + w, b + h]; if (!free(q)) continue; boxes.push(q);
        names += `<text class="m-name${big ? " m-end" : ""}" text-anchor="${an}" x="${F(an === "start" ? a : an === "end" ? a + w : a + w / 2)}" y="${F(b + 12)}">${esc(t)}</text>`; return;
      }
    };
    const P = this.pins.map((p, i) => { const [x, y] = this.px(p.x, p.y); return { p, i, x, y }; }).filter((q) => q.x > -30 && q.y > -30 && q.x < W + 30 && q.y < H + 40);
    const big = this.full ? this.z >= 13.4 || this.pins.length < 40 : true;
    P.sort((a, b) => (a.i === this.sel) - (b.i === this.sel) || (b.p.dim || 0) - (a.p.dim || 0) || a.y - b.y).forEach(({ p, i, x, y }) => {
      const on = i === this.sel || p.main, R = p.dim ? 5 : on ? 16 : big ? 12 : 6;
      pins += `<g class="m-pin${on ? " on" : ""}" transform="translate(${F(x)} ${F(y)})"><circle r="${R}" style="fill:${p.c}"/>${R < 10 ? "" : p.no ? `<text class="m-no" y="4.5" text-anchor="middle">${p.no}</text>` : `<use href="#i-${p.icon}" x="${-R * 0.58}" y="${-R * 0.58}" width="${R * 1.16}" height="${R * 1.16}"/>`}</g>`;
      if (R >= 10) boxes.push([x - R, y - R, x + R, y + R]);
    });
    shown.forEach((s) => { if (s.r) name(s.n, s.x, s.y, 10, s.r === 2); });
    P.slice().reverse().forEach(({ p, i, x, y }) => { if (!p.dim && (i === this.sel || p.main || this.z >= 14.2 || this.pins.length < 14)) name(p.n, x, y, i === this.sel || p.main ? 19 : 15, i === this.sel || p.main); });
    if (shown.length < 26 || this.z > 13) shown.forEach((s) => { if (!s.r) name(s.n, s.x, s.y, 7); });
    if (here) { const [x, y] = this.px(wx(here[1]), wy(here[0])), r = Math.min(400, (here[2] / (40075017 * Math.cos((here[0] * Math.PI) / 180))) * 256 * 2 ** this.z); pins += `<circle class="m-acc" cx="${F(x)}" cy="${F(y)}" r="${F(Math.max(r, 12))}"/><circle class="m-me" cx="${F(x)}" cy="${F(y)}" r="7.500"/>`; }
    this.g.s.innerHTML = dots; this.g.p.innerHTML = pins; this.g.n.innerHTML = names;
  }
}
/* what each map shows */
const placePin = (p, i, x = {}) => ({ x: wx(p.ll[1]), y: wy(p.ll[0]), ll: p.ll, n: p.name, c: CATC[p.cat], icon: catIcon(p.cat), place: i, ...x });
const placePins = (f) => D.places.map((p, i) => (p.ll && f(p) ? placePin(p, i) : null)).filter(Boolean);
function dayPins(d) {
  const o = [];
  d.items.forEach((it) => (it.mv ? [] : it.maps || []).forEach((m) => {
    const ll = D.pts[m.url]; if (!ll) return;
    const was = o.find((q) => q.n === m.label); if (was) return;
    const k = D.places.findIndex((p) => p.name === m.label); o.push({ x: wx(ll[1]), y: wy(ll[0]), ll, n: m.label, c: "var(--l" + d.leg.slice(1) + ")", icon: "pin", no: o.length + 1, url: m.url, t: it.t, photo: m.photo, place: k < 0 ? null : k });
  }));
  return o;
}
const dayTrips = (d) => d.items.map((it) => it.trip && D.trips[it.trip]).filter(Boolean).map((t) => ({ ...t, o: t.o[0] }));
const tripPts = (T0) => T0.flatMap((t) => legLines(t.o).flatMap((l) => l.p));
function mapSpec(kind, a) {
  if (kind === "trip") { const t = D.trips[a], o = t.o[Math.min(optPick.get(a) || 0, t.o.length - 1)], x = [{ ...t, o }]; return { trips: x, fit: tripPts(x) }; }
  if (kind === "place") { const p = D.places[+a]; return { pins: [...placePins((q) => q !== p && q.city === p.city).map((q) => ({ ...q, dim: 1 })), placePin(p, +a, { main: 1 })], fit: [[p.ll[0] - 0.0032, p.ll[1] - 0.004], [p.ll[0] + 0.0032, p.ll[1] + 0.004]] }; }
  if (kind === "day") { const d = byDay.get(a), pins = dayPins(d), trips = dayTrips(d), wide = (P) => Math.max(...P.map((p) => p[1])) - Math.min(...P.map((p) => p[1])) > 1.2;
    const near = trips.filter((t) => !wide(tripPts([t]))), fit = [...pins.map((p) => p.ll), ...tripPts(near)];  // a long train in or out doesn't shrink the day's own area
    return { pins, trips, fit: fit.length ? fit : tripPts(trips) }; }
  const c = CITYF && kind === "all" ? CITYF : "", pins = placePins((p) => (!a || (a === "plan" ? p.plan.length : p.cat === a)) && (!c || p.city === c));
  const mid = (i) => pins.map((p) => p.ll[i]).sort((x, y) => x - y)[pins.length >> 1], far = (p) => Math.hypot(p.ll[0] - mid(0), (p.ll[1] - mid(1)) * 0.68), typ = c ? pins.map(far).sort((x, y) => x - y)[Math.floor(pins.length * 0.7)] : 0;
  return { pins, fit: pins.filter((p) => !c || far(p) <= typ * 2.2 + 0.004).map((p) => p.ll) };  // a city opens on its centre, not stretched by one far-off place
}
let CITYF = "";
const dayMap = (d) => dayPins(d).length + dayTrips(d).length > 0;
function mountMaps(root) {
  root.querySelectorAll(".mchip.on").forEach((c) => requestAnimationFrame(() => { const p = c.parentElement; if (c.offsetLeft + c.offsetWidth > p.scrollLeft + p.clientWidth - 20 || c.offsetLeft < p.scrollLeft) p.scrollLeft = c.offsetLeft - 20; }));
  root.querySelectorAll("[data-map]").forEach((box) => {
    if (box.map) return; const [k, a = ""] = box.dataset.map.split(":"), full = box.hasAttribute("data-full"), card = full && root.querySelector(".mcard");
    box.map = new TripMap(box, { ...mapSpec(k, a), full, onPick: full ? (p) => { card.innerHTML = p ? pinCard(p) : ""; card.classList.toggle("on", !!p); if (p) hydrate(card); } : null });
  });
}
function pinCard(q) {
  const p = q.place != null && D.places[q.place], url = p ? p.url : q.url, pic = p ? p.photo : q.photo;
  return `<div class="mk-r">${photo(pic) ? `<span class="ph"${bg(pic, "sm")}></span>` : ""}<span class="tx"><b>${esc(q.n)}</b><span>${esc(q.t ? [q.t, p ? p.kind : ""].filter(Boolean).join(" · ") : p ? p.kind : "")}</span></span></div>
    <div class="btnrow"><a class="btn solid" href="${esc(url)}">${ic("nav")}Directions</a>${p ? `<a class="btn" href="#/place/${q.place}" data-dir="push">${ic("info")}About</a>` : ""}</div>`;
}
function viewMap(a, b) {
  const t = byDay.get(todayIso().replace(/-/g, "")), kind = ["trip", "day", "place"].includes(a) ? a : "all";
  const back = kind === "trip" ? `#/trip/${b}` : kind === "day" ? `#/day/${b}` : kind === "place" ? `#/place/${b}` : "#/attractions";
  const chip = (h, on, x) => `<a class="mchip${on ? " on" : ""}" href="${h}" data-dir="none"${on ? ' aria-current="true"' : ""}>${x}</a>`;
  const chips = kind === "all" ? `<div class="mchips">${t && dayMap(t) ? `<a class="mchip" href="#/map/day/${t.id}" data-dir="push">${ic("cal")}Today</a>` : ""}${chip("#/map", !a, "All")}${chip("#/map/plan", a === "plan", "In plan")}${D.placeCats.map((c) => chip("#/map/" + c.key, a === c.key, ic(c.icon) + esc(c.name))).join("")}</div>
    <div class="mchips">${D.cities.filter((c) => D.places.some((p) => p.city === c.name)).map((c) => `<button type="button" class="mchip${CITYF === c.name ? " on" : ""}" data-act="mcity" data-v="${esc(c.name)}">${esc(c.name)}</button>`).join("")}</div>` : "";
  const title = kind === "trip" ? `${D.trips[b].f} → ${D.trips[b].t}` : kind === "day" ? byDay.get(b).title : kind === "place" ? D.places[+b].name : "";
  return `<div class="mapv"><div class="mbox" data-full data-map="${kind === "all" ? "all:" + (a || "") : kind + ":" + b}"></div>
    <div class="mtop"><div class="topbar">${backBtn(back)}${title ? `<span class="chip-glass"><span class="cap">${esc(title)}</span></span>` : ""}</div>${chips}</div><div class="mcard"></div></div>`;
}
const mapLink = (h, label) => `<a class="mx" href="${h}" data-dir="push" aria-label="${label}">${ic("grow")}</a>`;

function optCard(o, n, on) {
  const c = changesOf(o), walk = !o.g.some(isRide);
  const big = o.d && !o.ev ? `${o.d} – ${o.a}` : dur(o.k);
  const sub = walk ? "Walk" : [o.d && !o.ev ? dur(o.k) : `Every ${o.ev}`, c ? `${c} change${c > 1 ? "s" : ""}` : "Direct"].join(" · ");
  return `<button type="button" class="jo${on ? " on" : ""}" data-act="opt" data-n="${n}" aria-pressed="${on}"><b class="tnum">${big}</b><span>${sub}</span><span class="jo-b">${lineChips(o)}${o.tag ? `<em class="badge ok">${esc(o.tag)}</em>` : ""}</span></button>`;
}
function stopList(o) {
  const last = o.g.length - 1;
  return o.g.map((g, i) => {
    if (!isRide(g)) {
      const inner = i > 0 && i < last && !g.h;
      return `<li class="jw"><span class="jt"></span><span class="jd"></span><span class="jx">${ic(inner && g.k ? "swap" : "walk")}${inner ? "Change" : "Walk"}${g.h ? ` ${esc(g.h)}` : ""}<em>${dur(inner ? gap(o.g[i - 1].e, o.g[i + 1].d) ?? g.k : g.k)}</em></span></li>`;
    }
    const s = g.s, mid = s.slice(1, -1), e = s[s.length - 1];
    const n = mid.length;
    return `<li class="jn" style="--c:${g.c}"><span class="jt tnum">${esc(g.d || "")}</span><span class="jd"></span><span class="jx"><b>${esc(s[0][0])}</b>${g.p ? `<em class="plat">Platform ${esc(g.p)}</em>` : ""}</span></li>
      <li class="jm" style="--c:${g.c}"><span class="jt"></span><span class="jd"></span><div class="jx"><button type="button" class="jleg" data-act="leg" data-leg="${i}" aria-expanded="false">${lineChip(g)}<span>${dur(g.k)}${n ? ` · ${n + 1} stops` : ""}</span>${n ? ic("chevd", "ic cd") : ""}</button>
        ${n ? `<div class="fold" inert><ul class="jstops">${mid.map((m) => `<li><span class="tnum">${esc(m[1] || "")}</span>${esc(m[0])}</li>`).join("")}</ul></div>` : ""}</div></li>
      <li class="jn jend" style="--c:${g.c}"><span class="jt tnum">${esc(g.e || "")}</span><span class="jd"></span><span class="jx"><b>${esc(e[0])}</b></span></li>`;
  }).join("");
}
function viewTrip(id) {
  const t = D.trips[id];
  if (!t) return viewHome();
  const d = D.days.find((x) => x.date === t.date), n = Math.min(optPick.get(id) || 0, t.o.length - 1), o = t.o[n];
  const q = t.q || [t.f, t.t], live = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(q[0])}&destination=${encodeURIComponent(q[1])}&travelmode=transit`;
  const tk = t.tk && n === 0 ? t.tk : null;
  return `<div class="tv jv lg-${d.leg}" data-trip="${id}"><div class="topbar">${backBtn("#/day/" + d.id)}<span class="sp"></span><a class="btn" href="#/day/${d.id}" data-dir="push">${fmt(d.date)}</a></div>
    <header class="jh"><h1>${esc(t.f.split(" ").slice(0, -1).join(" "))} <span class="nb">${esc(t.f.split(" ").pop())}${ic("arrow", "ic jarr")}</span> ${esc(t.t)}</h1></header>
    <div class="jmap"><div class="mbox" data-map="trip:${id}"></div>${mapLink("#/map/trip/" + id, "Full screen map")}</div>
    ${t.o.length > 1 ? `<div class="jos" role="group" aria-label="Options">${t.o.map((x, i) => optCard(x, i, i === n)).join("")}</div>` : `<div class="jsum">${lineChips(o)}<b>${dur(o.k)}</b>${o.ev ? `<span>Every ${esc(o.ev)}</span>` : ""}</div>`}
    <ol class="jl">${stopList(o)}</ol>
    ${tk ? `<a class="list jtk" href="#/ticket/${tk}"><span class="row tkrow" style="--inset:68px${brand(stubs.get(tk))}"><span class="qt">${ic("qr")}</span><span class="tx"><b>Ticket</b><span>${esc(t.seat || "")}</span></span>${ic("right", "ic chev")}</span></a>` : ""}
    <div class="btnrow jacts"><a class="btn solid wide" href="${esc(live)}">${ic("live")}Live times</a></div></div>`;
}

/* ---------- one step of a day: a title and one short line; the rest opens on tap ---------- */
const placeOf = (d, it) => D.places.findIndex((p) => p.plan.some((v) => v.date === d.date && v.t === it.t));
const mapBtn = (m, many) => `<a class="btn leg" href="${esc(m.url)}">${ic(m.drive ? "car" : "nav")}${many ? esc(m.label) : m.drive ? "Drive" : "Directions"}</a>`;
function stepRow(d, it) {
  const first = it.maps[0], t = it.trip && D.trips[it.trip];
  if (t && !it.m) {
    const o = t.o[0];
    return `<a class="jc" href="#/trip/${it.trip}" data-dir="push"><span class="tx"><b>${esc(it.h)}</b><span class="jc-l">${lineChips(o)}<em>${dur(o.k)}</em></span>${it.s ? `<span>${esc(it.s)}</span>` : ""}</span>${ic("right", "ic chev")}</a>`;
  }
  // a single extra fact sits on the line itself; only a longer list folds away
  const one = (it.m || []).length === 1 && (it.mv || !it.s), s = it.s || (one ? it.m[0] : ""), m = one ? [] : it.m || [];
  const pi = it.mv ? -1 : placeOf(d, it), btns = [];
  if (it.tk) btns.push(`<a class="btn leg" href="#/ticket/${it.tk}">${ic("qr")}Ticket</a>`);
  if (!it.mv) it.maps.forEach((m) => btns.push(mapBtn(m, it.maps.length > 1)));
  if (t) btns.push(`<a class="btn leg" href="#/trip/${it.trip}">${ic("train")}Route</a>`);
  if (pi >= 0) btns.push(`<a class="btn leg" href="#/place/${pi}" data-dir="push">${ic("info")}About</a>`);
  const more = m.length || btns.length, icon = it.mv ? MODE_IC[it.mv[0]] : it.ic;
  const sub = it.mv ? `<span class="mvl">${ic(icon)}${dur(it.mv[3])}${s ? ` · ${esc(s)}` : ""}</span>` : it.tk || s ? `<span>${it.tk ? `<i class="tkt">${ic("ticket")}</i>` : ""}${esc(s || "Ticket")}</span>` : "";
  const pic = (first && photo(first.photo) && first.photo) || it.pic;
  const thumb = !it.mv && photo(pic) ? `<span class="ph"${bg(pic, "sm")}></span>` : !it.mv && it.ic ? `<span class="ph sic">${ic(it.ic)}</span>` : "";
  const body = `<span class="tx"><b>${esc(it.h)}</b>${sub}</span>${thumb}`;
  const goBtn = it.mv && first ? `<a class="go-b" href="${esc(first.url)}" aria-label="${first.drive ? "Drive to" : "Directions to"} ${esc(first.label)}">${ic("nav")}</a>` : "";
  if (!more) return `<div class="st">${body}${goBtn}</div>`;
  return `<div class="st"><button type="button" class="st-b" data-act="more" aria-expanded="false">${body}${ic("chevd", "ic cd")}</button>${goBtn}</div>
    <div class="fold" inert><div class="more">${m.length ? `<ul class="facts">${m.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}${btns.length ? `<div class="btnrow">${btns.join("")}</div>` : ""}</div></div>`;
}
function toggleFold(b) {
  const f = b.closest(".st, .jx").parentElement.querySelector(".fold") || b.parentElement.querySelector(".fold");
  const box = b.classList.contains("jleg") ? b.nextElementSibling : f, on = b.getAttribute("aria-expanded") !== "true";
  b.setAttribute("aria-expanded", on);
  if (box && box.classList.contains("fold")) { box.classList.toggle("open", on); box.inert = !on; }
  return on;
}

function dayCard(d) {
  const p = photo(d.photo), t = todayIso();
  const cls = [`dcard lg-${d.leg}`, p ? "" : "noimg", d.date === t ? "is-today" : "", d.date < t ? "is-past" : ""].join(" ");
  const meta = [];
  const first = d.items.find((i) => mins(i.t) != null);
  if (first) meta.push(`<span>${esc(first.t.replace("~", ""))}</span>`);
  if (d.tickets.length) meta.push(`<span>${ic("ticket")}${d.tickets.length}</span>`);
  if (d.drive) meta.push(`<span>${ic("car")}Car</span>`);
  if (d.hol) meta.push(`<span>${esc(d.hol)}</span>`);
  const dd = dObj(d.date);
  return `<a class="${cls}" href="#/day/${d.id}"${bg(d.photo, "md")}>${d.date === t ? '<span class="today-tag">Today</span>' : ""}
    <span class="dbadge"><small>${WD[dd.getDay()]}</small><b>${dd.getDate()}</b></span>
    <span class="dbody"><span class="dtitle">${esc(d.title)}</span><span class="dmeta">${meta.join("")}</span></span></a>`;
}

/* three clocks pinned to the top of the home screen: where you are, Mumbai, Brisbane.
   "Here" is the phone's own clock; on a trip day it carries that day's place, otherwise the phone's time-zone city. */
const CLOCKS = [["here", ""], ["Mumbai", "Asia/Kolkata"], ["Brisbane", "Australia/Brisbane"]];
const clockAt = (tz) => {
  const o = { hour: "numeric", minute: "2-digit", weekday: "short", hourCycle: "h12" }; if (tz) o.timeZone = tz;
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", o).formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { time: `${p.hour}:${p.minute}`, ap: (p.dayPeriod || "").replace(/[^a-z]/gi, "").toLowerCase(), day: p.weekday };
};
function herePlace() {
  const a = clockAt(""), b = clockAt("Europe/Berlin"), today = byDay.get(todayIso().replace(/-/g, ""));
  if (today && a.time === b.time && a.ap === b.ap && a.day === b.day) return (today.place || legName(today.leg)).split(" / ")[0];
  const z = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  return /Kolkata|Calcutta/.test(z) ? "Mumbai" : z.split("/").pop().replace(/_/g, " ") || "Here";
}
const clocks = () => `<div class="clocks" aria-live="off"><div class="glass">${CLOCKS.map(([n, tz]) => {
  const c = clockAt(tz);
  return `<span class="clk" data-tz="${tz}"><span class="clk-n">${tz ? "" : ic("pin")}<i>${esc(tz ? n : herePlace())}</i><em>${c.day}</em></span><span class="clk-t"><b class="tnum">${c.time}</b><small>${c.ap}</small></span></span>`;
}).join("")}</div></div>`;
function tickClocks() {
  if (!D) return;
  $$(".clk").forEach((el) => {
    const c = clockAt(el.dataset.tz);
    $("b", el).textContent = c.time; $("small", el).textContent = c.ap; $("em", el).textContent = c.day;
    if (!el.dataset.tz) $("i", el).textContent = herePlace();
  });
}
(function minute() { setTimeout(() => { tickClocks(); refreshNow(); remind(); minute(); }, 60000 - (Date.now() % 60000) + 30); })();  // right on the minute
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") tickClocks(); });

function viewHome() {
  const st = tripState(), t = todayIso();
  const today = byDay.get(t.replace(/-/g, ""));
  const first = D.days[0];
  let hero;
  if (st === "before") {
    const n = Math.round((dObj(first.date) - dObj(t)) / 864e5);
    // a slow slideshow of what's coming: one photo per place, in trip order
    const seen = new Set(), slides = D.days.filter((d) => d.photo && photo(d.photo) && !seen.has(d.photo) && seen.add(d.photo));
    const cap = (d) => `${esc((d.place || legName(d.leg)).split(" / ")[0])} · ${esc(fmt(d.date))}`;
    const until = (d) => { const k = Math.round((dObj(d.date) - dObj(t)) / 864e5); return k === 1 ? "Tomorrow" : `In ${k} days`; };  // per slide: how far off that place is
    hero = `<a class="hero slideshow lg-${first.leg}" href="#/day/${first.id}"><div class="hero-head"><h1>${esc(D.trip.title)}</h1><p>${esc(D.trip.sub)}</p></div>
      ${slides.map((d, i) => `<span class="slide${i ? i === 1 ? " nx" : "" : " on"}"${bg(d.photo, "xl")} data-cap="${cap(d)}" data-when="${until(d)}"></span>`).join("")}
      <div class="hero-top"><span class="chip-glass">${ic("pin")}<span class="cap">${slides.length ? cap(slides[0]) : ""}</span></span><span class="chip-glass"><span class="cap when">${slides.length ? until(slides[0]) : n === 1 ? "Tomorrow" : "In " + n + " days"}</span></span></div>
      <div class="hero-bot"><span class="hero-big tnum">${n}</span><span class="hero-title">${n === 1 ? "day" : "days"} until ${esc(D.trip.title)}</span>
      <span class="hero-sub">${D.legs.map((l) => esc(l.name)).join(" · ")} · ${D.days.length} days</span></div></a>`;
  } else if (st === "during" && today) {
    hero = `<a class="hero lg-${today.leg}" href="#/day/${today.id}"${bg(today.photo, "xl")}><div class="hero-head"><h1>${esc(D.trip.title)}</h1><p>${esc(D.trip.sub)}</p></div>
      <div class="hero-top"><span class="chip-glass">${ic("sun")}Today · ${fmt(today.date)}</span><span class="chip-glass">${esc(legName(today.leg))}</span></div>
      <div class="hero-bot"><span class="hero-title">${esc(today.title)}</span></div></a>`;
    const nx = nextItem(today);
    if (nx) hero += nextCard(today, nx);
  } else {
    const last = D.days[D.days.length - 1];
    hero = `<a class="hero lg-${last.leg}" href="#/day/${last.id}"${bg(D.legs[2].photo, "xl")}><div class="hero-head"><h1>${esc(D.trip.title)}</h1><p>${esc(D.trip.sub)}</p></div><div class="hero-top"><span class="chip-glass">Trip complete</span></div>
      <div class="hero-bot"><span class="hero-title">What a trip</span><span class="hero-sub">Every day is still here</span></div></a>`;
  }
  const nudge = !T ? `<div class="sec"><a class="list" href="#/tickets"><span class="row" style="--inset:61px"><span class="tile" style="background:var(--orange)">${ic("ticket")}</span>
    <span class="tx"><b>Add your tickets</b></span>${ic("right", "ic chev")}</span></a></div>` : "";
  const legs = D.legs.map((l) => {
    const ds = D.days.filter((d) => d.leg === l.key);
    if (!ds.length) return "";
    const hotel = ds[0].hotel;
    const stay = hotel ? `<p class="stay-line">${ic("bed")}${hotel.name ? esc(hotel.name) : esc(hotel.city) + " hotel · " + esc(hotel.note)}</p>` : "";
    return `<section class="sec lg-${l.key}"><div class="sec-h"><h2><i></i>${esc(l.name)}</h2><span>${fmt(ds[0].date).slice(4)} – ${fmt(ds[ds.length - 1].date).slice(4)}</span></div>
      <div class="hs">${ds.map(dayCard).join("")}</div>${stay}</section>`;
  }).join("");
  return `${clocks()}${hero}${nudge}${legs}`;
}

function nextCard(day, it, onDay) {
  const m = mins(it.t), now = tripNow(), n = now.getHours() * 60 + now.getMinutes();
  const diff = m - n, when = diff <= 0 ? "now" : diff < 60 ? `in ${diff} min` : `in ${Math.floor(diff / 60)} h ${diff % 60} min`;
  const place = it.maps[0], t = it.trip && D.trips[it.trip], o = t && t.o[0];
  const sub = t ? `<span class="jc-l">${lineChips(o)}${dur(o.k)}</span>` : it.mv ? `<span>${dur(it.mv[3])}</span>` : it.s ? `<span>${esc(it.s)}</span>` : "";
  const b = [t ? `<a class="btn leg" href="#/trip/${it.trip}" data-dir="push">${ic("route")}Route</a>` : "", !t && place ? `<a class="btn leg" href="${esc(place.url)}">${ic(place.drive ? "car" : "nav")}${place.drive ? "Drive" : "Directions"}</a>` : "",
    it.tk || (t && t.tk) ? `<a class="btn leg" href="#/ticket/${it.tk || t.tk}">${ic("qr")}Ticket</a>` : "", onDay ? "" : `<a class="btn leg" href="#/day/${day.id}">Full day</a>`].join("");
  return `<div class="next lg-${day.leg}"><div class="next-row"><span class="next-time tnum">${esc(it.t)}<small>${when}</small></span>
    <span class="next-what">${esc(it.h)}${sub}</span></div>${b ? `<div class="btnrow">${b}</div>` : ""}</div>`;
}

const shortDay = (x) => { const xd = dObj(x.date); return `${WD[xd.getDay()]} ${xd.getDate()}`; };
function viewDay(id) {
  const d = byDay.get(id);
  if (!d) return viewHome();
  const i = D.days.indexOf(d), prev = D.days[i - 1], next = D.days[i + 1];
  const p = photo(d.photo), dd = dObj(d.date);
  let out = `<div class="dhero lg-${d.leg}${p ? "" : " noimg"}"${bg(d.photo, "xl")}>
    <div class="topbar"><a class="gbtn" href="#/" data-dir="pop" data-back aria-label="Back">${ic("left")}</a>
      <span class="nbchip">${prev ? `<a href="#/day/${prev.id}" data-dir="prev">${shortDay(prev)}</a>` : "<i></i>"}<b>${shortDay(d)}</b>${next ? `<a href="#/day/${next.id}" data-dir="next">${shortDay(next)}</a>` : "<i></i>"}</span>
</div>
    <div class="dhero-tx"><span class="when">${WD[dd.getDay()]} ${dd.getDate()} ${MON[dd.getMonth()]} · ${esc(legName(d.leg))}${d.hol ? `<span class="hol">${esc(d.hol)}</span>` : ""}</span>
    <h1>${esc(d.title)}</h1></div></div>`;
  out += `<div class="lg-${d.leg}">`;
  if (d.rise) out += `<div class="sunrow"><span class="pill">${ic("rise", "ic r")}${esc(d.rise)}</span><span class="pill">${ic("set", "ic s")}${esc(d.set)}</span>${dayMap(d) ? `<a class="pill mapp" href="#/map/day/${d.id}" data-dir="push">${ic("map")}Map</a>` : ""}${d.place ? `<span class="pill">${ic("pin")}${esc(d.place)}</span>` : ""}${d.note ? `<span class="pill">${ic("info", "ic i")}${esc(d.note)}</span>` : ""}</div>`;
  if (d.date === todayIso()) { const nx = nextItem(d); if (nx) out += nextCard(d, nx, true); }
  if (d.tickets.length) {
    const short = (w) => w.replace(/^[A-Z][a-z]{2} \d{1,2} [A-Z][a-z]{2}\s*(·\s*)?/, "");  // the date is this page's date
    out += `<section class="sec"><div class="sec-h"><h2>Tickets</h2>${T ? "" : '<a href="#/tickets">Import</a>'}</div><div class="hs tps">${d.tickets.map((tid) => {
      const s = stubs.get(tid), full = byTicket.get(tid);
      const n = full ? full.codes.length : 0;
      const sub = `${short(s ? s.when : "")}${n > 1 ? ` · ${n} codes` : ""}`;
      return `<a class="tp lg-${d.leg}" href="#/ticket/${tid}"${brand(s) ? ` style="${brand(s).slice(1)}"` : ""}>${ic((s && (s.icon || KIND_IC[s.kind])) || "qr")}<b>${esc(s ? s.name.split(/ · | \+ /)[0].replace(/ *\(.*\)/, "").replace(/^((?:TGV|IR)\D*\d+) .*→.*/, "$1") : tid)}</b><span>${esc(sub)}</span></a>`;
    }).join("")}</div></section>`;
  }
  out += `<section class="sec"><div class="sec-h"><h2>Plan</h2>${d.drive ? `<span>${ic("car", "ic")} Car day</span>` : ""}</div><ol class="sched">${d.items.map((it) => {
    return `<li class="${it.go ? "go" : ""}" data-t="${esc(it.t)}"><span class="t tnum">${esc(it.t)}</span><div class="w">${stepRow(d, it)}</div></li>`;
  }).join("")}</ol></section>`;
  if (d.todos.length) {
    out += `<section class="sec"><div class="sec-h"><h2>To do</h2></div><div class="list">${d.todos.map((t) => {
      const tag = t.href && t.href.startsWith("http") ? "a" : "div";
      return `<${tag} class="row"${tag === "a" ? ` href="${esc(t.href)}"` : ""}><span class="tx"><b>${esc(t.text)}</b>${t.sub ? `<span>${esc(t.sub)}</span>` : ""}</span><span class="badge">${esc(t.status)}</span></${tag}>`;
    }).join("")}</div></section>`;
  }
  if (d.hotel || d.home) {
    const h = d.hotel;
    out += `<section class="sec"><div class="sec-h"><h2>Tonight</h2></div><div class="list">${!h ? "" : h.name
      ? `<a class="row" href="#/hotel/${D.hotels.findIndex((x) => x.name === h.name)}" data-dir="push" style="--inset:61px"><span class="tile">${ic("bed")}</span><span class="tx"><b>${esc(h.name)}</b><span>${esc(h.address)}</span></span>${ic("right", "ic chev")}</a>
        ${h.phone ? `<a class="row" href="tel:${esc(h.phone.replace(/\s/g, ""))}" style="--inset:61px"><span class="tile" style="background:var(--green)">${ic("phone")}</span><span class="tx"><b>Call hotel</b><span>${esc(h.phone)}</span></span></a>` : ""}`
      : `<div class="row" style="--inset:61px"><span class="tile" style="background:var(--card-3)">${ic("bed")}</span><span class="tx"><b>${esc(h.city)} hotel</b><span>${esc(h.note)}</span></span></div>`}${d.home ? `<a class="row homerow" href="#/trip/${d.home}" data-dir="push" style="--inset:61px"><span class="tile">${ic("route")}</span><span class="tx"><b>${esc(D.trips[d.home].f)} → ${esc(D.trips[d.home].t)}</b><span>${lineChips(D.trips[d.home].o[0])}${dur(D.trips[d.home].o[0].k)}</span></span>${ic("right", "ic chev")}</a>` : ""}</div></section>`;
  }
  const cs = cafesFor(d);
  if (cs.length) out += `<section class="sec"><div class="sec-h"><h2>Cafés nearby</h2></div><div class="list">${cs.map(({ c, v, href }) =>
    `<a class="row" href="${href}" data-dir="push" style="--inset:85px"><span class="ph"${bg(c.photo, "sm")}></span><span class="tx"><b>${esc(c.name)}</b>
      <span>${v.fit === "plan" ? esc(v.why) : `${nearBy(v)} · ${esc(v.why)}`}</span></span>${ic("right", "ic chev")}</a>`).join("")}</div></section>`;
  out += `<nav class="daynav">${prev ? `<a href="#/day/${prev.id}" data-dir="prev"><small>‹ ${fmt(prev.date)}</small><b>${esc(prev.title)}</b></a>` : "<span></span>"}
    ${next ? `<a class="nx" href="#/day/${next.id}" data-dir="next"><small>${fmt(next.date)} ›</small><b>${esc(next.title)}</b></a>` : "<span></span>"}</nav></div>`;
  return out;
}

function importBlock(again) {
  return `<div class="empty"><span class="big-ic">${ic("ticket")}</span><h2>${again ? "Update tickets" : "Add your tickets"}</h2>
    <button class="btn solid wide" data-act="import">${ic("down")}Import ticket pack</button></div>`;
}

/* Tickets: a plain list in the order you'll use them. During the trip, today's come first;
   anything whose last day has passed sinks to "Used" at the bottom. Details live on each ticket's page. */
const KIND_IC = { hotel: "bed", car: "car", train: "train", entry: "qr" };
// a ticket can carry its issuer's colours (bg/ink in data.bin), e.g. FC Bayern red, Booking.com blue
function brand(s) { return s && s.bg ? `;--pass:${s.bg};--pass-ink:${s.ink || "#fff"}` : ""; }
function ticketList() {
  return D.tickets.map((s) => ({ ...s, until: s.until || s.date, leg: (D.days.find((d) => d.tickets.includes(s.id)) || D.days.find((d) => d.date === s.date) || D.days[0]).leg }))
    .sort((a, b) => (a.date || "").localeCompare(b.date || "") || (mins(a.when) ?? 9999) - (mins(b.when) ?? 9999));
}
function useLine(x, today) {
  const strip = (w) => w.replace(/^[A-Z][a-z]{2} \d{1,2} [A-Z][a-z]{2}\s*(·\s*)?/, "");
  if (x.kind === "hotel") {
    if (today && x.until === today) return "Check-out today";
    return `${fmt(x.date).slice(4)} → ${fmt(x.until).slice(4)}`;
  }
  if (x.until !== x.date) return today && x.until === today ? "Return today" : `Until ${fmt(x.until)}`;
  return strip(x.when).split(" · ")[0];
}
function tRow(x, today, used) {
  if (x.kind === "booked") {
    const tag = x.href ? "a" : "div";
    return `<${tag} class="row tkrow lg-${x.leg}${used ? " used" : ""}"${x.href ? ` href="${esc(x.href)}"` : ""} style="--inset:68px"><span class="qt">${ic(x.icon || "check")}</span>
      <span class="tx"><b>${esc(x.name)}</b><span>${esc((x.when || "").replace(/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) \d{1,2}\s*(·\s*)?/, ""))}</span></span></${tag}>`;
  }
  const tk = byTicket.get(x.id), locked = !tk;
  const note = tk && freeHere(tk) ? ` · ${isYouth(who) ? `free for ${who}` : `no ticket for ${who}`}` : "";
  return `<a class="row tkrow lg-${x.leg}${used ? " used" : ""}${locked ? " locked" : ""}" href="#/ticket/${x.id}" style="--inset:68px${brand(x)}">
    <span class="qt">${ic(x.icon || KIND_IC[x.kind] || "qr")}</span><span class="tx"><b>${esc(x.name)}</b><span>${esc(useLine(x, today) + note)}</span></span>${ic("right", "ic chev")}</a>`;
}
// bookings marked booked but with no ticket file (e.g. the flight home) still belong in the list
const words = (x) => (x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/[^a-z0-9]+/).filter((w) => w.length > 3);
function bookedOnly() {
  return D.bookings.filter((b) => b.ok && !b.ticket && !D.tickets.some((t) => {
    const tw = words(t.name);
    return (!b.date || !t.date || b.date === t.date || (t.until && b.date >= t.date && b.date <= t.until)) && words(b.what).some((w) => tw.includes(w));
  })).map((b) => ({ id: null, name: shortWhat(b.what), when: b.when, date: b.date, until: b.date, kind: "booked", icon: b.icon, leg: b.leg, href: b.href }));
}
const shortWhat = (w) => w.split(" · ")[0].replace(/\s*\([^)]*\)/g, "").trim();
// the day is already the group heading: show the time, or else the note in brackets (e.g. the Half Fare price)
const todoSub = (b) => b.when.replace(/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) \d{1,2}( [A-Z][a-z]{2})?\s*(·\s*)?/, "") || ((b.what.match(/\(([^)]*)\)/) || [])[1]) || b.when;
function todoRow(b) {
  const tag = b.href ? "a" : "div";
  return `<${tag} class="row tkrow lg-${b.leg} todo-row"${b.href ? ` href="${esc(b.href)}"` : ""} style="--inset:68px"><span class="qt">${ic(b.icon || (b.href ? "ext" : "list"))}</span>
    <span class="tx"><b>${esc(shortWhat(b.what))}</b><span>${esc(todoSub(b))}</span></span><span class="badge">${esc(b.status)}</span></${tag}>`;
}
function viewTickets() {
  const t = todayIso(), st = tripState(), all = ticketList().concat(bookedOnly().map((x) => ({ ...x, until: x.until || x.date })))
    .sort((a, b) => (a.date || "").localeCompare(b.date || "") || (mins(a.when) ?? 9999) - (mins(b.when) ?? 9999));
  const live = st === "during";
  const now = live ? all.filter((x) => x.date <= t && t <= x.until) : [];
  const used = all.filter((x) => x.until && x.until < t);
  const next = all.filter((x) => !now.includes(x) && !used.includes(x));
  const todo = D.bookings.filter((b) => !b.ok && (!b.date || b.date >= t)).sort((a, b) => (a.date || "9").localeCompare(b.date || "9"));
  let out = `<header class="lt"><div><h1>Tickets</h1><p>${live && T ? `${now.length} for today` : [all.length ? `${all.length} booked` : "", todo.length ? `${todo.length} still to book` : ""].filter(Boolean).join(" · ")}</p></div>${T ? `<div class="lt-r">${people().length ? `<a class="whochip" href="#/who" data-dir="push" aria-label="Traveller: ${esc(who || "everyone")}">${ic("user")}${who ? esc(who) : "Everyone"}</a>` : ""}<button class="act" data-act="replacepack" aria-label="Replace ticket pack">${ic("swap")}</button></div>` : ""}</header>`;
  if (!T) out += importBlock(false);
  if (now.length) out += `<section class="sec"><div class="sec-h"><h2>Today</h2><span>${fmt(t)}</span></div><div class="list">${now.map((x) => tRow(x, t)).join("")}</div></section>`;
  if (todo.length) {
    const g = new Map();
    todo.forEach((b) => { const k = b.date || ""; if (!g.has(k)) g.set(k, []); g.get(k).push(b); });
    out += `<section class="sec"><div class="sec-h"><h2>Still to book</h2><span>${todo.length}</span></div>${[...g].map(([date, bs]) =>
      `<h3 class="dayhead">${date ? fmt(date) : "Any time"}</h3><div class="list">${bs.map(todoRow).join("")}</div>`).join("")}</section>`;
  }
  if (next.length) {
    const byDate = new Map();
    next.forEach((x) => { if (!byDate.has(x.date)) byDate.set(x.date, []); byDate.get(x.date).push(x); });
    out += `<section class="sec"><div class="sec-h"><h2>${live ? "Coming up" : "Booked"}</h2></div>${[...byDate].map(([date, xs]) =>
      `<h3 class="dayhead">${fmt(date)}</h3><div class="list">${xs.map((x) => tRow(x)).join("")}</div>`).join("")}</section>`;
  }
  if (used.length) out += `<section class="sec"><div class="sec-h"><h2>Used</h2><span>${used.length}</span></div><div class="list">${used.map((x) => tRow(x, null, true)).join("")}</div></section>`;
  return out;
}

/* Pick a traveller from the Tickets list and each ticket opens on just their codes; Everyone shows
   every code as before. Codes carry who they're for in the pack; a per-person ticket with no code
   for the chosen traveller means they need none there (under-18s go in free). Kept on this phone. */
let who = null;  // null = not chosen yet, "" = everyone
try { who = localStorage.getItem("who"); } catch (_) {}
let whoBack = "#/tickets";
const people = () => (T && T.travellers) || [];
const isYouth = (p) => ((T && T.youth) || []).includes(p);
const perPerson = (tk) => tk.codes.some((c) => c.for);
const mine = (tk) => !!who && people().includes(who) && perPerson(tk);
const codesFor = (tk) => (mine(tk) ? tk.codes.filter((c) => c.for === who || c.all) : tk.codes);  // c.all: one shared code everyone sees
const freeHere = (tk) => mine(tk) && !tk.codes.some((c) => c.for === who);
function viewWho() {
  const back = `<div class="topbar"><a class="gbtn" href="${esc(whoBack)}" data-dir="pop" aria-label="Back">${ic("left")}</a></div>`;
  if (!people().length) return `<div class="tv">${back}</div>${importBlock(false)}`;
  const row = (v, name) => `<button type="button" class="row whorow" data-act="setwho" data-v="${esc(v)}" style="--inset:68px"${who !== null && who === v ? ' aria-current="true"' : ""}>
    <span class="av">${v ? esc(name.slice(0, 1)) : ic("user")}</span><span class="tx"><b>${esc(name)}</b></span>${who !== null && who === v ? ic("check", "ic tick") : ""}</button>`;
  return `<div class="tv">${back}</div><header class="lt" style="padding-top:4px"><div><h1>Select traveller</h1></div></header>
    <section class="sec" style="margin-top:18px"><div class="list">${people().map((p) => row(p, p)).join("")}</div>
    <div class="list" style="margin-top:14px">${row("", "Everyone")}</div></section>`;
}

// with a traveller picked, leave out pages that hold someone else's code (info pages with no code stay)
const fullLabel = (tk) => ((stubs.get(tk.id) || {}).kind === "entry" ? "Full ticket" : "Full booking");  // attractions are tickets, the rest bookings
function ticketPages(tk) {
  return tk.pages.map((p, i) => [p, i]).filter(([, i]) => {
    if (!mine(tk)) return true;
    const on = tk.codes.filter((c) => c.page === i + 1);
    return !on.length || on.some((c) => c.for === who || c.all);
  });
}
/* Full ticket: the original pages full screen, like opening the PDF. Tap a page to zoom in;
   close with ✕, Escape or the phone's Back. */
let viewer = null;
function openPages(tk) {
  if (viewer) return;
  const pg = ticketPages(tk);
  if (!pg.length) return;
  const ov = document.createElement("div");
  ov.className = "pdfv";
  ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", `${tk.name}, ${fullLabel(tk).toLowerCase()}`);
  ov.innerHTML = `<div class="pdfv-bar"><b>${esc(tk.name)}</b><button type="button" class="pdfv-x" aria-label="Close">${ic("close")}</button></div>
    <div class="pdfv-pages">${pg.map(([p, i]) => `<img src="${p}" alt="Page ${i + 1} of ${tk.pages.length}">`).join("")}</div>`;
  const prevFocus = document.activeElement;
  const close = (fromHistory) => {
    if (!viewer) return;
    viewer = null; removeEventListener("popstate", onPop); document.removeEventListener("keydown", onKey);
    document.documentElement.classList.remove("pdfv-open");
    ov.classList.remove("on"); setTimeout(() => ov.remove(), 220);
    if (!fromHistory) history.back();
    prevFocus?.focus?.();
  };
  const onPop = () => close(true);
  const onKey = (e) => { if (e.key === "Escape") close(false); };
  ov.addEventListener("click", (e) => {
    if (e.target.closest(".pdfv-x")) return close(false);
    const im = e.target.closest(".pdfv-pages img");
    if (im) { ov.classList.toggle("zoom"); if (ov.classList.contains("zoom")) im.scrollIntoView({ block: "nearest", inline: "center" }); }
  });
  history.pushState({ pdfv: 1 }, "", location.href);  // same URL: Back closes the viewer, no hashchange
  addEventListener("popstate", onPop); document.addEventListener("keydown", onKey);
  document.body.append(ov); viewer = ov;
  document.documentElement.classList.add("pdfv-open");
  void ov.offsetWidth;  // apply the start state so the fade-in runs
  ov.classList.add("on"); ov.querySelector(".pdfv-x").focus();
}

function viewTicket(id) {
  const stub = stubs.get(id), tk = byTicket.get(id);
  const day = D.days.find((d) => d.tickets.includes(id));
  const leg = day ? day.leg : D.legs[0].key;
  const back = `<div class="topbar"><a class="gbtn" href="${day && location.hash.includes("from=day") ? "#/day/" + day.id : "#/tickets"}" data-dir="pop" data-back aria-label="Back">${ic("left")}</a><span class="sp"></span>${day ? `<a class="btn" href="#/day/${day.id}" data-dir="push">${fmt(day.date)}</a>` : ""}</div>`;
  if (!tk) return `<div class="tv">${back}</div><header class="lt" style="padding-top:4px"><div><h1>${esc(stub ? stub.name : "Ticket")}</h1><p>${esc(stub ? stub.when : "")}</p></div></header>${importBlock(false)}`;
  const n = tk.codes.length, shown = codesFor(tk), m = shown.length, free = freeHere(tk);
  const codes = m ? `<div class="codes">${shown.map((c) => [c, tk.codes.indexOf(c)]).map(([c, i]) => (c.free
    ? `<figure class="code freecard"><span class="fc-ic">${ic("check")}</span><b>${esc(c.who)} goes in free</b>${c.what ? `<figcaption><span>${esc(c.what)}</span></figcaption>` : ""}</figure>`
    : `<figure class="code"><img src="${c.img}" alt="${esc(c.who ? c.who + " · " : "")}${esc(c.what ? c.what + " · " : "")}${esc(c.type)} code ${i + 1} of ${n}">${c.who ? `<figcaption><b>${esc(c.who)}</b>${c.what ? `<span>${esc(c.what)}</span>` : ""}</figcaption>` : ""}</figure>`)).join("")}</div>
    ${m > 1 ? `<div class="dots">${shown.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>` : ""}`
    : free ? `<div class="codes"><div class="code freecard"><span class="fc-ic">${ic(isYouth(who) ? "check" : "info")}</span>
      <b>${isYouth(who) ? `${esc(who)} goes in free` : `No ticket for ${esc(who)}`}</b></div></div>` : "";
  const pg = ticketPages(tk);
  return `<div class="tv lg-${leg}"${stub && stub.bg ? ` style="${brand(stub).slice(1)}"` : ""}>${back}<article class="tpass">
    <div class="hd"><div><small>${esc(legName(leg))}</small><h1>${esc(tk.name)}</h1></div>${pg.length ? `<button type="button" class="fullt" data-act="fullticket" data-t="${esc(tk.id)}">${fullLabel(tk)}</button>` : ""}</div>
    <div class="fields"><div class="full"><small>When</small><b>${esc(tk.when)}</b></div>
      <div class="full"><small>Booking ref</small><b>${esc(tk.ref)}</b></div></div>
    ${codes}</article>
    <div class="btnrow" style="margin-top:14px"><button class="btn" data-act="copy" data-v="${esc(tk.ref)}">${ic("copy")}Copy ref</button></div></div>`;
}

const INFO_SEGS = [["hotels", "Hotels"], ["help", "Help"], ["phrases", "Phrases"]];
function viewInfo(seg) {
  seg = INFO_SEGS.some(([k]) => k === seg) ? seg : "hotels";
  const L = (rows) => `<div class="list">${rows.join("")}</div>`;
  let out = `<header class="lt"><div><h1>Info</h1></div><div class="lt-r">${versionChip()}</div></header>
    <nav class="seg" aria-label="Info sections">${INFO_SEGS.map(([k, n]) => `<a href="#/info/${k}" data-dir="none"${k === seg ? ' class="on" aria-current="page"' : ""}>${n}</a>`).join("")}</nav>`;
  if (seg === "hotels") {
  out += !D.hotels.length ? importBlock(!!T) : `<section class="sec">${L(D.hotels.map((h) => {
    const rng = `${fmt(h.from).slice(4)} – ${fmt(h.to).slice(4)}`;
    return h.name ? `<a class="row" href="#/hotel/${D.hotels.indexOf(h)}" data-dir="push" style="--inset:61px"><span class="tile">${ic("bed")}</span><span class="tx"><b>${esc(h.city)} · ${esc(h.name)}</b><span>${rng}</span></span>${ic("right", "ic chev")}</a>`
      : `<div class="row" style="--inset:61px"><span class="tile" style="background:var(--card-3)">${ic("bed")}</span><span class="tx"><b>${esc(h.city)}</b><span>${rng} · ${esc(h.note)}</span></span><span class="badge">To add</span></div>`;
  }))}</section>`;
  } else if (seg === "help") {
  out += `<section class="sec">${L(D.emergency.map((e) => `<a class="row" href="tel:${esc(e.number)}" style="--inset:61px"><span class="tile" style="background:var(--red)">${ic("phone")}</span><span class="tx"><b>${esc(e.label)}</b>${e.note ? `<span>${esc(e.note)}</span>` : ""}</span><span class="num tnum">${esc(e.number)}</span></a>`))}
    <p class="foot">${esc(D.pharmacy)}</p></section>`;
  } else if (seg === "phrases") {
  out += Object.entries(D.phrases).map(([lang, items], li) => `<section class="sec"><div class="sec-h"><h2>${esc(lang.split(" (")[0])}</h2></div>${L(items.map(([en, fx], i) =>
    `<a class="row" href="#/say/${li}/${i}" data-dir="push"><span class="tx"><b>${esc(fx)}</b><span>${esc(en)}</span></span>${ic("right", "ic chev")}</a>`))}</section>`).join("");
  }
  return out;
}

/* ---------- attractions: 4 categories → places by city → place page. Read-only on the plan: "In plan" comes from it, nothing goes back. ---------- */
const placeCat = (k) => D.placeCats.find((c) => c.key === k);
const planStep = (v) => { const d = D.days.find((x) => x.date === v.date), it = d && d.items.find((i) => i.t === v.t); return it ? it.h : ""; };
function pcard(p) {
  const pl = p.plan[0], dd = pl && dObj(pl.date);
  return `<a class="ccard" href="#/place/${p.id}" data-dir="push"><span class="ph"${bg(p.photo, "sm")}><i class="hi" data-lazy="1"${bg(p.photo, "md")}></i>${pl ? `<em class="inplan">${ic("check")}In plan · ${WD[dd.getDay()]} ${dd.getDate()}</em>` : ""}${p.shut ? `<em class="shutb">${ic("alert")}Closed now</em>` : ""}</span>
    <span class="tx"><b>${esc(p.name)}</b><span>${esc(p.kind)}</span></span></a>`;
}
function viewAttractions() {
  const n = (k) => D.places.filter((p) => p.cat === k).length, inPlan = D.places.filter((p) => p.plan.length).length;
  return `<header class="lt"><div><h1>Attractions</h1><p>${D.places.length} places</p></div><div class="lt-r"><a class="btn" href="#/map" data-dir="push">${ic("map")}Map</a></div></header>
    <section class="sec" style="margin-top:16px"><div class="atiles">${D.placeCats.map((c) => `<a class="atile" href="#/attractions/${c.key}" data-dir="push"${bg(c.photo, "md")}>
      <span class="ai">${ic(c.icon)}</span><span class="at"><b>${esc(c.name)}</b><span>${n(c.key)} places</span><span>${esc(c.sub)}</span></span></a>`).join("")}</div></section>`;
}
function viewPlaces(cat) {
  const c = placeCat(cat);
  if (!c) return viewAttractions();
  const ps = D.places.map((p, id) => ({ ...p, id })).filter((p) => p.cat === cat);
  const cities = D.cities.map((ct, k) => ({ ...ct, k, list: ps.filter((p) => p.city === ct.name) })).filter((ct) => ct.list.length);
  let out = `<div class="tv"><div class="topbar">${backBtn("#/attractions")}</div></div><header class="lt" style="padding-top:4px"><div><h1>${esc(c.name)}</h1>
    <p>${ps.length} places · ${ps.filter((p) => p.plan.length).length} in your plan</p></div></header>`;
  if (cities.length > 1) out += `<div class="cchips">${cities.map((ct) => `<button type="button" class="cchip lg-${ct.leg}" data-act="jump" data-id="c-${cat}-${ct.k}"><i></i>${esc(ct.name)}<span>${ct.list.length}</span></button>`).join("")}</div>`;
  for (const ct of cities) out += `<section class="sec lg-${ct.leg}" id="c-${cat}-${ct.k}"><div class="sec-h"><h2><i></i>${esc(ct.name)}</h2><span>${ct.list.length}</span></div><div class="grid2">${ct.list.map(pcard).join("")}</div></section>`;
  return out;
}

/* ---------- café and hotel pages: photo, what it is, what to try, when it fits the plan, how to get there ---------- */
const WDS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function hoursText(h) {  // ["", "08:00-18:00", …] Sun..Sat → "Mon–Sat 08:00–18:00 · Sun closed"
  const order = [1, 2, 3, 4, 5, 6, 0], runs = [];
  for (const d of order) { const v = h[d] || ""; const r = runs[runs.length - 1]; if (r && r.v === v) r.to = d; else runs.push({ from: d, to: d, v }); }
  const f = (v) => (v === "24h" ? "open 24 hours" : v ? v.replace(/-/g, "–").replace(/, /g, " & ") : "closed");
  if (runs.length === 1) return runs[0].v === "24h" ? "Open all day, every day" : runs[0].v ? `Daily ${f(runs[0].v)}` : "Closed";
  return runs.map((r) => `${WDS[r.from]}${r.to !== r.from ? "–" + WDS[r.to] : ""} ${f(r.v)}`).join(" · ");
}
const nearBy = (v) => esc(v.m < 120 ? `At ${v.place}` : `${Math.max(2, Math.round(v.m / 80))} min walk from ${v.place}`);
const FIT = { plan: ["ok", "In plan"], open: ["ok", "Open then"], check: ["warn", "Check"], late: ["no", "Closed by then"], early: ["no", "Not open yet"], closed: ["no", "Closed"] };
const dayHref = (iso) => "#/day/" + iso.replace(/-/g, "");
function visitRow(v) {
  const [cls, tag] = FIT[v.fit] || FIT.closed, dd = dObj(v.date);
  const sub = v.fit === "plan" ? "" : `${nearBy(v)} · ${esc(v.why)}`;
  return `<a class="row vrow" href="${dayHref(v.date)}" data-dir="push" style="--inset:68px"><span class="vday"><small>${WD[dd.getDay()]}</small><b>${dd.getDate()}</b></span>
    <span class="tx"><b>${fmt(v.date)} · ${esc(v.t)}</b>${sub ? `<span>${sub}</span>` : ""}</span><span class="badge ${cls}">${tag}</span></a>`;
}
function backBtn(fallback) { return `<a class="gbtn" href="${fallback}" data-dir="pop" data-back aria-label="Back">${ic("left")}</a>`; }
function xHero(slug, leg, fallback) {
  const p = photo(slug);
  return `<div class="xhero lg-${leg}${p ? "" : " noimg"}"${bg(slug, "xl")}><div class="topbar">${backBtn(fallback)}</div></div>`;
}
function viewPlace(id) {
  const p = D.places[+id];
  if (!p) return viewAttractions();
  const leg = (D.cities.find((x) => x.name === p.city) || {}).leg || "l1", c = placeCat(p.cat), eat = p.cat === "cafe" || p.cat === "food";
  const visits = p.visits || [], good = visits.filter((v) => v.fit !== "late" && v.fit !== "early" && v.fit !== "closed");
  let out = `${xHero(p.photo, leg, "#/attractions/" + p.cat)}<div class="lg-${leg}"><div class="xhead"><h1>${esc(p.name)}</h1><p>${esc(p.kind)}</p>
    <div class="xpills"><span class="pill">${ic("pin")}${esc(p.city)}</span><span class="pill">${ic(c.icon)}${esc(c.name)}</span>${p.plan.length ? `<span class="pill inp">${ic("check")}In your plan</span>` : ""}${p.shut ? `<span class="pill shut">${ic("alert")}Closed now</span>` : ""}</div>
    ${p.shut || p.warn ? `<p class="pwarn${p.shut ? " no" : ""}">${ic("alert")}<span>${esc(p.shut || p.warn)}</span></p>` : ""}</div>
    <div class="btnrow xacts"><a class="btn solid" href="${esc(p.url)}">${ic("nav")}Directions</a>${p.web ? `<a class="btn" href="${esc(p.web)}">${ic("ext")}${eat ? "Menu & website" : "Website"}</a>` : ""}${p.phone ? `<a class="btn" href="tel:${esc(p.phone.replace(/\s/g, ""))}">${ic("phone")}Call</a>` : ""}</div>`;
  if (p.about) out += `<p class="xabout">${esc(p.about)}</p>`;
  if (p.plan.length && !visits.length) out += `<section class="sec"><div class="sec-h"><h2>In your plan</h2></div><div class="list">${p.plan.map((v) => {
    const dd = dObj(v.date);
    return `<a class="row vrow" href="${dayHref(v.date)}" data-dir="push" style="--inset:68px"><span class="vday"><small>${WD[dd.getDay()]}</small><b>${dd.getDate()}</b></span>
      <span class="tx"><b>${fmt(v.date)} · ${esc(v.t)}</b><span>${esc(planStep(v))}</span></span><span class="badge ok">In plan</span></a>`;
  }).join("")}</div></section>`;
  if (p.try && p.try.length) out += `<section class="sec"><div class="sec-h"><h2>${eat ? "Popular to try" : "Don't miss"}</h2></div><div class="list">${p.try.map((t) => `<div class="row trow"><i class="dot"></i><span class="tx"><b>${esc(t)}</b></span></div>`).join("")}</div></section>`;
  if (visits.length) out += `<section class="sec"><div class="sec-h"><h2>Best times</h2></div><div class="list">${visits.map(visitRow).join("")}</div></section>`;
  if (p.ll) out += `<section class="sec"><div class="sec-h"><h2>Map</h2></div><div class="mwrap"><div class="mbox sm" data-map="place:${D.places.indexOf(p)}"></div>${mapLink("#/map/place/" + D.places.indexOf(p), "Full screen map")}</div></section>`;
  const info = [];
  if (p.hours) info.push(`<div class="row" style="--inset:61px"><span class="tile">${ic("clock")}</span><span class="tx"><b>Usual hours</b><span>${esc(hoursText(p.hours))}</span></span></div>`);
  if (p.hol && p.hol.length) info.push(`<div class="row" style="--inset:61px"><span class="tile">${ic("cal")}</span><span class="tx"><b>Christmas hours</b><span>${esc(p.hol.map(([d, v]) => { const dd = dObj(d); return `${WD[dd.getDay()]} ${dd.getDate()} ${dd.toLocaleString("en-GB", { month: "short" })}: ${v ? v.replace(/-/g, "–").replace(/, /g, " & ") : "closed"}`; }).join(" · "))}</span></span></div>`);
  if (p.hnote) info.push(`<div class="row" style="--inset:61px"><span class="tile">${ic("info")}</span><span class="tx"><b>Good to know</b><span>${esc(p.hnote)}</span></span></div>`);
  if (p.near) info.push(`<div class="row" style="--inset:61px"><span class="tile">${ic("train")}</span><span class="tx"><b>Nearest stop</b><span>${esc(p.near)}</span></span></div>`);
  info.push(`<a class="row" href="${esc(p.url)}" style="--inset:61px"><span class="tile">${ic("pin")}</span><span class="tx"><b>Address</b><span>${esc(p.addr)}</span></span>${ic("right", "ic chev")}</a>`);
  out += `<section class="sec"><div class="sec-h"><h2>Details</h2></div><div class="list">${info.join("")}</div>${(D.cities.find((x) => x.name === p.city) || {}).hol ? `<p class="foot">${esc(D.cities.find((x) => x.name === p.city).hol)}</p>` : ""}</section></div>`;
  return out;
}
// old café links (day pages, saved links) open the same place page
function viewCafe(li, i) {
  const k = D.places.findIndex((p) => p.cafe && p.cafe[0] === +li && p.cafe[1] === +i);
  return k >= 0 ? viewPlace(k) : viewAttractions();
}
function viewHotel(i) {
  const h = D.hotels[+i];
  if (!h) return viewInfo("hotels");
  const nights = Math.round((dObj(h.to) - dObj(h.from)) / 864e5), leg = (D.days.find((d) => d.date === h.from) || D.days[0]).leg;
  let out = `${xHero(h.photo, leg, "#/info/hotels")}<div class="lg-${leg}"><div class="xhead"><h1>${esc(h.name || h.city + " hotel")}</h1>
    <p>${esc(h.city)} · ${fmt(h.from)} – ${fmt(h.to)} · ${nights} night${nights > 1 ? "s" : ""}</p>${h.address ? `<p>${esc(h.address)}</p>` : ""}${h.phone ? `<p class="tnum">${esc(h.phone)}</p>` : ""}</div>
    <div class="btnrow xacts">${h.url ? `<a class="btn solid" href="${esc(h.url)}">${ic("nav")}Directions</a>` : ""}${h.phone ? `<a class="btn" href="tel:${esc(h.phone.replace(/\s/g, ""))}">${ic("phone")}Call</a>` : ""}</div>`;
  if (h.near && h.near.length) out += `<section class="sec"><div class="sec-h"><h2>Nearest stations</h2></div><div class="list">${h.near.map(([n, d]) =>
    `<div class="row" style="--inset:61px"><span class="tile">${ic("train")}</span><span class="tx"><b>${esc(n)}</b><span>${esc(d)}</span></span></div>`).join("")}</div></section>`;
  const tips = [h.note, ...(h.tips || [])].filter(Boolean).flatMap((t) => t.split(" · ")).filter((t, k, a) => a.indexOf(t) === k);
  if (tips.length) out += `<section class="sec"><div class="sec-h"><h2>Good to know</h2></div><div class="list">${tips.map((t) => `<div class="row trow"><i class="dot"></i><span class="tx"><b>${esc(t)}</b></span></div>`).join("")}</div></section>`;
  return out + "</div>";
}
// cafés that fit a day: the ones the plan already visits, then open ones nearby
function cafesFor(d) {
  const out = [];
  D.legs.forEach((l, li) => l.cafes.forEach((c, i) => {
    const v = (c.visits || []).find((x) => x.date === d.date && (x.fit === "plan" || x.fit === "open" || x.fit === "check"));
    if (v) out.push({ c, v, href: `#/cafe/${li}/${i}` });
  }));
  return out.sort((a, b) => (a.v.fit === "plan") === (b.v.fit === "plan") ? (mins(a.v.t) || 0) - (mins(b.v.t) || 0) : a.v.fit === "plan" ? -1 : 1);
}

function viewSay(li, i) {
  const [lang, items] = Object.entries(D.phrases)[+li] || [];
  const p = items && items[+i];
  if (!p) return viewInfo("phrases");
  const act = (slow, label) => `<button type="button" class="sayb" data-act="speak" data-li="${+li}" data-i="${+i}"${slow ? ' data-slow="1"' : ""}>${ic("sound")}${label}</button>`;
  return `<div class="say"><a class="gbtn" href="#/info/phrases" data-dir="pop" aria-label="Close">${ic("close")}</a><b lang="${esc((D.phraseLang || {})[lang] || "")}">${esc(p[1]).replace(/\(([^)]*)\)/g, "<small>($1)</small>")}</b>${p[2] ? `<i class="pron">${esc(p[2])}</i>` : ""}<span>${esc(p[0])}</span>
    <div class="say-acts">${act(false, "Play")}${act(true, "Slowly")}</div></div>`;
}

/* Reading a phrase out loud with the phone's own German / French voice (on the device, so it works
   offline). Notes in brackets aren't read; "A / B" and "A · B" are read as two phrases. */
let VOICES = [];
if ("speechSynthesis" in window) {
  const load = () => { VOICES = speechSynthesis.getVoices(); };
  load(); speechSynthesis.addEventListener("voiceschanged", load);
}
// Apple's character voices (Eddy, Grandma, Rocko…) sound odd for this; prefer the regular ones
const NOVELTY = /^(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox)\b/i;
function voiceFor(lang) {
  const L = (v) => v.lang.replace("_", "-"), vs = VOICES.filter((v) => L(v).slice(0, 2) === lang.slice(0, 2) && !NOVELTY.test(v.name));
  return vs.find((v) => L(v) === lang && /premium|enhanced/i.test(v.name + v.voiceURI))
    || vs.find((v) => L(v) === lang && /^(anna|helena|petra|markus|thomas|audrey|aur[ée]lie|marie)\b/i.test(v.name))  // Apple's main natural voices
    || vs.find((v) => L(v) === lang && v.localService)
    || vs.find((v) => L(v) === lang) || vs[0] || null;
}
function speak(btn) {
  if (!("speechSynthesis" in window)) { toast("Read-aloud isn't available here"); return; }
  const [lang, items] = Object.entries(D.phrases)[+btn.dataset.li] || [], p = items && items[+btn.dataset.i];
  if (!p) return;
  speechSynthesis.cancel();
  $$(".sayb.playing").forEach((x) => x.classList.remove("playing"));
  const code = (D.phraseLang || {})[lang] || "";
  const u = new SpeechSynthesisUtterance(p[1].replace(/\([^)]*\)/g, "").split(/\s*[·\/]\s*/).map((x) => x.trim()).filter(Boolean).join(". "));
  u.lang = code; const v = code && voiceFor(code); if (v) u.voice = v;
  u.rate = btn.dataset.slow ? 0.6 : 0.9;
  u.onstart = () => btn.classList.add("playing");
  u.onend = u.onerror = () => btn.classList.remove("playing");
  speechSynthesis.speak(u);
}

/* ---------- search ----------
   Ranked by how well something matches, then by how useful it is now:
   exact name > name starts with it > word in the name > what it is or where > date > only mentioned in its details.
   What's in the plan and what's coming up next moves up; days already gone move down.
   Loose matches stay out of the list as long as there are good ones. Small typos are corrected. */
const norm = (x) => String(x || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss")
  .replace(/['’]/g, "").replace(/[^a-z0-9:./€+ ]+/g, " ").replace(/\s+/g, " ").trim();
const escRe = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const WDF = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const MONF = { 12: ["dec", "december"], 1: ["jan", "january"] };
const isoOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
let INDEX = null, VOCAB = null, focusItem = null, searchBack = "#/";
function dateWords(d) {
  const dd = dObj(d.date), n = dd.getDate(), m = dd.getMonth() + 1, mo = MONF[m] || ["", ""];
  const extra = /christmas|xmas/i.test(d.hol || "") ? "christmas xmas" : /new year/i.test(d.hol || "") ? "new year nye" : "";
  return [`${n} ${mo[0]}`, mo[1], `${n}/${m}`, `${n}.${m}`, WDF[dd.getDay()], d.hol || "", extra].join(" | ");
}
const TRIPW = { train: "train rail", rer: "train rer rail", sbahn: "train s-bahn rail", cog: "train cog mountain railway", metro: "metro subway underground", bus: "bus", coach: "bus coach", boat: "boat ferry", gondola: "gondola cable car" };
const CATW = { cafe: "cafe coffee cake bakery", food: "restaurant food eat dinner lunch", sight: "monument sight attraction", shop: "shop store shopping" };
const STYPES = [["day", "Days", "cal", "Day"], ["route", "Trains", "train", "Route"], ["plan", "Plan", "pin", "Plan"], ["ticket", "Tickets", "ticket", "Ticket"], ["hotel", "Hotels", "bed", "Hotel"], ["todo", "To do", "list", "To do"],
  ["sight", "Monuments", "landmark", "Monument"], ["food", "Restaurants", "fork", "Restaurant"], ["cafe", "Cafés", "cup", "Café"], ["shop", "Shopping", "bag", "Shop"], ["phrase", "Phrases", "chat", "Phrase"], ["help", "Help", "phone", "Help"]];
const STYPE = Object.fromEntries(STYPES.map((x) => [x[0], x]));
const TYPEW = { day: 1.6, ticket: 1.5, hotel: 1.3, route: 1, plan: 1, todo: 0.9, sight: 0.8, food: 0.7, cafe: 0.7, shop: 0.7, help: 0.5, phrase: 0.3 };
function buildIndex() {
  const docs = [];
  // title: its name · kw: what it is and where · dw: when · body: everything else
  const add = (o) => { o.nt = norm(o.title); o.nk = norm(o.kw || ""); o.nd = norm(o.dw || ""); o.nb = norm(o.body || ""); docs.push(o); };
  const legOf = (date) => (D.days.find((d) => d.date === date) || D.days[0]).leg;
  for (const d of D.days) {
    add({ type: "day", title: d.title, sub: `${fmt(d.date)} · ${legName(d.leg)}`, kw: `day ${legName(d.leg)} ${d.place || ""}`, dw: dateWords(d), body: d.note || "", href: `#/day/${d.id}`, date: d.date, photo: d.photo, leg: d.leg });
    d.items.forEach((it, i) => {
      const t = it.trip && D.trips[it.trip], route = !!t && !it.m, o = t && t.o[0], r = o ? o.g.filter(isRide) : [];
      add({ type: route ? "route" : "plan", title: it.h, sub: `${fmt(d.date)} · ${it.t}`, dw: dateWords(d), lines: route ? o : null,
        kw: route ? `route ${[...new Set(r.map((g) => TRIPW[g.m] || ""))].join(" ")} ${r.map((g) => `${g.l} line ${g.l}`).join(" ")} ${t.f} ${t.t} ${r.map((g) => `${g.s[0][0]} ${g.s[g.s.length - 1][0]}`).join(" ")}` : it.mv && it.mv[0] === "car" ? "drive car" : it.mv ? it.mv[0] : "",
        body: `${it.t} ${it.s || ""} ${(it.m || []).join(" ")} ${it.maps.map((m) => m.label).join(" ")}`,
        href: route ? `#/trip/${it.trip}` : `#/day/${d.id}`, focus: route ? null : `${d.id}|${i}`, date: d.date, leg: d.leg, go: it.go, photo: route ? null : (it.maps[0] || {}).photo || it.pic });
    });
    d.todos.forEach((t) => add({ type: "todo", title: t.text, sub: `${fmt(d.date)} · ${t.status}`, kw: "todo to do book buy", dw: dateWords(d), body: `${t.sub || ""} ${t.status}`, href: `#/day/${d.id}`, date: d.date, leg: d.leg }));
  }
  for (const t of D.tickets) {
    const full = byTicket.get(t.id), day = D.days.find((d) => d.date === t.date);
    add({ type: "ticket", title: t.name, sub: t.when, dw: day ? dateWords(day) : "",
      kw: `ticket booking ${t.kind === "train" ? "train rail" : t.kind === "hotel" ? "hotel" : t.kind === "car" ? "car rental" : "entry"}`,
      body: `${full ? full.ref + " " + full.info : ""}`, href: `#/ticket/${t.id}`, date: t.date, until: t.until, leg: legOf(t.date), kind: t.kind, icon: t.icon, bg: t });
  }
  for (const [hi, h] of D.hotels.entries()) add({ type: "hotel", title: h.name || `${h.city} hotel`, sub: `${h.city} · ${fmt(h.from).slice(4)} – ${fmt(h.to).slice(4)}`,
    kw: `hotel stay sleep ${h.city}`, body: `${h.address || ""} ${h.phone || ""} ${h.note || ""}`, href: `#/hotel/${hi}`, date: h.from, until: h.to, leg: legOf(h.from), city: h.city, photo: h.photo });
  D.places.forEach((p, k) => {
    const v = p.plan[0];
    add({ type: p.cat, title: p.name, sub: `${p.city} · ${p.kind}`, kw: `${p.city} attraction ${CATW[p.cat]} ${p.kind}`, body: `${p.about || ""} ${(p.try || []).join(" ")} ${p.addr || ""}`,
      href: `#/place/${k}`, photo: p.photo, leg: (D.cities.find((c) => c.name === p.city) || {}).leg, city: p.city, inplan: !!v, on: v && v.date });
  });
  Object.entries(D.phrases).forEach(([lang, items], li) => items.forEach(([en, fx], i) => add({ type: "phrase", title: fx, sub: en, kw: `phrase ${lang} ${en}`, href: `#/say/${li}/${i}` })));
  for (const e of D.emergency) add({ type: "help", title: e.label, sub: e.number, kw: `help emergency sos phone ${e.number}`, body: e.note || "", href: `tel:${e.number}` });
  INDEX = docs;
  VOCAB = new Set(docs.flatMap((o) => `${o.nt} ${o.nk} ${o.nd}`.split(/[^a-z]+/)).filter((w) => w.length > 2));
}
function matchScore(tk, o) {
  const num = /^\d{1,2}$/.test(tk);  // a day or line number matches whole: "4" is not "45"
  const re = num ? new RegExp(`(^|[^a-z0-9:])${tk}($|[^a-z0-9:])`) : new RegExp(`(^|[^a-z0-9])${escRe(tk)}`), whole = new RegExp(`(^|[^a-z0-9])${escRe(tk)}($|[^a-z0-9])`);
  if (re.test(o.nt)) return whole.test(o.nt) ? 6 : 5;
  if (re.test(o.nk)) return whole.test(o.nk) ? 4 : 3.4;
  if (re.test(o.nd)) return 3.6;
  if (tk.length >= 4 && (o.nt.includes(tk) || o.nk.includes(tk))) return 2.6;
  if (re.test(o.nb)) return 1.4;
  return tk.length >= 5 && o.nb.includes(tk) ? 0.8 : 0;
}
const FILLER = new Set("the a an to in at on of for and my our near is where when what".split(" "));
function editDist(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let p2 = null, p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const c = [i];
    for (let j = 1; j <= b.length; j++) {
      c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], p2[j - 2] + 1);  // swapped letters
    }
    p2 = p; p = c;
  }
  return p[b.length];
}
/* The words a typed word could mean: itself when it's found, else its singular, else the closest spellings. */
function meanings(tk) {
  if (tk.length > 3 && /[^s]s$/.test(tk) && VOCAB.has(tk.slice(0, -1))) return [tk.slice(0, -1)];
  if (tk.length < 4 || /\d/.test(tk) || INDEX.some((o) => matchScore(tk, o) >= 2.6)) return [tk];
  const max = tk.length > 6 ? 2 : 1; let best = [], bd = max + 1;
  for (const w of VOCAB) {  // against the word's start too, so half-typed words with a slip still work
    if (w.length < 4) continue;
    const d = Math.min(editDist(tk, w, max), w.length > tk.length && w[0] === tk[0] ? editDist(tk, w.slice(0, tk.length), max) + 0.5 : 9);
    if (d < bd) { bd = d; best = [w]; } else if (d === bd && d <= max) best.push(w);
  }
  return best.length ? best : [tk];
}
function spellFix(toks) {  // of several possible spellings, the one that goes with the other words
  const opts = toks.map(meanings);
  return opts.map((o, i) => o.length < 2 ? o[0] : o.map((w) => [w, INDEX.reduce((n, d) => Math.max(n, matchScore(w, d) * (opts.every((x, k) => k === i || x.some((y) => matchScore(y, d))) ? 2 : 1)), 0)]).sort((a, b) => b[1] - a[1])[0][0]);
}
const KINDW = { day: "day", route: "train route", plan: "plan", ticket: "ticket booking", hotel: "hotel", todo: "todo", sight: "monument sight attraction", food: "restaurant food", cafe: "cafe coffee", shop: "shop shopping store", phrase: "phrase", help: "help emergency" };
const DAYORD = ["day", "ticket", "plan", "route", "todo", "hotel"];
/* → { hits: good matches, more: loose ones, q: the words actually searched for (after spelling) } */
function runSearch(q) {
  if (!INDEX) buildIndex();
  let qn = norm(q), only = null;
  for (const [w, off] of Object.entries({ today: 0, tonight: 0, tomorrow: 1, yesterday: -1 })) {
    if (new RegExp(`(^| )${w}( |$)`).test(qn)) { const dd = dObj(todayIso()); dd.setDate(dd.getDate() + off); only = isoOf(dd); qn = qn.replace(w, " ").replace(/\s+/g, " ").trim(); }
  }
  qn = qn.replace(/\b(still )?to[ -]?(do|book|buy)s?\b/g, "todo");
  let toks = qn.split(" ").filter(Boolean); const real = toks.filter((t) => !FILLER.has(t)); if (real.length) toks = real;
  if (!toks.length && !only) return { hits: [], more: [], q: "" };
  toks = spellFix(toks);
  const phrase = toks.join(" "), t = todayIso(), out = [];
  for (const o of INDEX) {
    if (only && !(o.date === only || o.on === only || (o.type === "hotel" && o.date <= only && only < o.until))) continue;
    let score = 0, low = 9, inTitle = true, ok = true;
    for (const tk of toks) { const m = matchScore(tk, o); if (!m) { ok = false; break; } score += m; low = Math.min(low, m); if (m < 5) inTitle = false; }
    if (!ok) continue;
    if (toks.length) {
      score /= toks.length;
      if (o.nt === phrase) score += 5; else if (o.nt.startsWith(phrase)) score += 2.5; else if (toks.length > 1 && o.nt.includes(phrase)) score += 1.5;
      if (inTitle) score += 1;
    }
    if (toks.some((tk) => ` ${KINDW[o.type]} `.includes(` ${tk} `))) score += 4;  // "hotel" means the hotels first
    score += TYPEW[o.type] || 0;
    if (o.inplan) score += 1.2;
    const end = o.until || o.date || o.on;
    if (end) { if (end < t) score -= 2.5; else if ((o.date || o.on) <= t) score += 1; else score += Math.max(0, 0.8 - (dObj(o.date || o.on) - dObj(t)) / 864e5 / 12); }
    out.push({ o, score, strong: low >= 2.6 });
  }
  out.sort((a, b) => b.score - a.score || (a.o.date || a.o.on || "~").localeCompare(b.o.date || b.o.on || "~") || 0);
  if (only && !toks.length) {  // a whole day: the day, its tickets, its plan in order, then the rest
    const k = (o) => { const i = DAYORD.indexOf(o.type === "route" ? "plan" : o.type); return i < 0 ? 9 : i; };
    return { hits: INDEX.filter((o) => out.some((x) => x.o === o) && !(o.on && !o.date)).sort((a, b) => k(a) - k(b)), more: [], q: "" };
  }
  const good = out.filter((x) => x.strong), use = good.length > 2 ? good : out;
  return { hits: use.map((x) => x.o), more: good.length > 2 ? out.filter((x) => !x.strong).map((x) => x.o) : [], q: phrase };
}
function hl(text, q) {
  const chars = [...String(text || "")];
  const low = chars.map((c) => (c.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")[0] || " ")).join("");
  const on = new Array(chars.length).fill(false);
  for (const tk of norm(q).split(" ").filter((t) => t && !["today", "tonight", "tomorrow", "yesterday"].includes(t))) {
    const re = new RegExp(`(^|[^a-z0-9])(${escRe(tk)})`, "g"); let m;
    while ((m = re.exec(low))) { const st = m.index + m[1].length; for (let k = st; k < st + tk.length; k++) on[k] = true; re.lastIndex = st + 1; }
  }
  let html = "", open = false;
  chars.forEach((c, i) => { if (on[i] && !open) { html += "<mark>"; open = true; } if (!on[i] && open) { html += "</mark>"; open = false; } html += esc(c); });
  return html + (open ? "</mark>" : "");
}
const TYPE_IC = Object.fromEntries(STYPES.map((x) => [x[0], x[2]]));
function sRow(o, q, top) {
  const p = photo(o.photo), icon = o.type === "ticket" ? (o.icon || KIND_IC[o.kind] || "qr") : o.type === "route" ? "route" : TYPE_IC[o.type];
  const tt = hl(o.title, q), ext = /^https?:|^tel:/.test(o.href);
  return `<a class="row srow${top ? " stop" : ""}${o.leg ? " lg-" + o.leg : ""}" href="${esc(o.href)}"${o.focus ? ` data-focus="${o.focus}"` : ""}${ext ? "" : ' data-dir="push"'} style="--inset:${top ? 0 : 74}px${o.bg ? brand(o.bg) : ""}">
    <span class="qt${p ? " ph" : ""}"${p ? bg(o.photo, top ? "md" : "sm") : ""}>${p ? "" : ic(icon)}</span>
    <span class="tx">${SF.type && !o.inplan ? "" : `<small class="sk">${SF.type ? "" : esc(STYPE[o.type][3])}${o.inplan ? `<i>${ic("check")}In plan</i>` : ""}</small>`}<b>${tt}</b><span>${tt.includes("<mark") ? esc(o.sub) : hl(o.sub, q)}</span>${o.lines ? `<span class="jc-l">${lineChips(o.lines)}<em>${dur(o.lines.k)}</em></span>` : ""}</span>${ext ? ic("phone", "ic chev") : ic("right", "ic chev")}</a>`;
}
function recentQs() { try { return JSON.parse(localStorage.getItem("recentQ") || "[]"); } catch (_) { return []; } }
function rememberQ(q) { q = q.trim(); if (q.length < 2) return; try { localStorage.setItem("recentQ", JSON.stringify([q, ...recentQs().filter((x) => x.toLowerCase() !== q.toLowerCase())].slice(0, 5))); } catch (_) {} }
let SF = { type: "", city: "", plan: false, all: false };  // filters on screen
const sChip = (k, v, label, n, on, icon) => `<button type="button" class="sfc${on ? " on" : ""}" data-act="sf" data-k="${k}" data-v="${esc(v)}" aria-pressed="${on}">${icon ? ic(icon) : ""}${esc(label)}${n != null ? `<em class="tnum">${n}</em>` : ""}</button>`;
function browseType(type) {  // a category with nothing typed: what's coming up first, days gone last
  if (!INDEX) buildIndex();
  const t = todayIso(), past = (o) => ((o.until || o.date || t) < t ? 1 : 0);
  return INDEX.filter((o) => o.type === type).map((o, i) => [o, i]).sort(([a, i], [b, j]) => past(a) - past(b) || (b.inplan ? 1 : 0) - (a.inplan ? 1 : 0) || (a.date || a.on || "").localeCompare(b.date || b.on || "") || i - j).map((x) => x[0]);
}
function searchResults(q) {
  const typed = !!q.trim();
  if (!typed && !SF.type) {
    if (!INDEX) buildIndex();
    const rec = recentQs(), quick = tripState() === "during" ? ["Today", "Tomorrow"] : [];
    return (rec.length || quick.length ? `<section class="sec"><div class="sugg">${quick.map((x) => `<button data-act="q" data-v="${x}">${ic("cal")}${x}</button>`).join("")}${rec.map((x) => `<button data-act="q" data-v="${esc(x)}">${ic("clock")}${esc(x)}</button>`).join("")}</div></section>` : "")
      + `<section class="sec"><div class="sgrid">${STYPES.filter(([k]) => INDEX.some((o) => o.type === k)).map(([k, name, icon]) => `<button type="button" data-act="sf" data-k="type" data-v="${k}"><span>${ic(icon)}</span><b>${name}</b></button>`).join("")}</div></section>`;
  }
  const R = typed ? runSearch(q) : { hits: browseType(SF.type), more: [], q: "" }, all = R.hits;
  const pool = all.concat(SF.all || !all.length ? R.more : []);
  if (!pool.length) return `<div class="empty"><span class="big-ic">${ic("search")}</span><h2>No matches</h2></div>`;
  const n = (k) => pool.filter((o) => o.type === k).length;
  if (typed && SF.type && !n(SF.type)) SF.type = "";
  // filters: kinds in order of how well they match; then towns and "in plan" when they'd narrow the list
  const kinds = [...new Set(pool.map((o) => o.type))];
  let bar = `<div class="sfs">${typed ? sChip("type", "", "All", pool.length, !SF.type) : sChip("type", "", "All", null, false)}${(typed ? kinds : STYPES.map((x) => x[0]).filter((k) => INDEX.some((o) => o.type === k))).map((k) => sChip("type", k, STYPE[k][1], n(k) || null, SF.type === k, STYPE[k][2])).join("")}</div>`;
  let list = SF.type ? pool.filter((o) => o.type === SF.type) : pool;
  const towns = [...new Set(list.map((o) => o.city).filter(Boolean))].sort((a, b) => D.cities.findIndex((c) => c.name === a) - D.cities.findIndex((c) => c.name === b));
  if (!towns.includes(SF.city)) SF.city = "";
  const some = list.some((o) => o.inplan) && list.some((o) => o.city && !o.inplan); if (!some) SF.plan = false;
  if (SF.type && (towns.length > 1 || some)) bar += `<div class="sfs s2">${some ? sChip("plan", "1", "In plan", null, SF.plan, "check") : ""}${towns.length > 1 ? towns.map((c) => sChip("city", c, c, null, SF.city === c)).join("") : ""}</div>`;
  if (SF.city) list = list.filter((o) => o.city === SF.city);
  if (SF.plan) list = list.filter((o) => o.inplan);
  if (!list.length) { SF.city = ""; SF.plan = false; return searchResults(q); }
  let shown, top = "";
  if (SF.all) shown = list;
  else if (SF.type) shown = list.slice(0, 10);
  else {  // everything: the best hit on its own, then a short mix, at most three of a kind
    const c = {}; shown = list.filter((o) => (c[o.type] = (c[o.type] || 0) + 1) <= 3).slice(0, 8);
  }
  const left = list.length - shown.length + (SF.all || !all.length || SF.city || SF.plan ? 0 : R.more.filter((o) => !SF.type || o.type === SF.type).length);
  if (typed && !SF.type) { top = `<section class="sec stp"><div class="list">${sRow(shown[0], R.q, true)}</div></section>`; shown = shown.slice(1); }
  return `${bar}${top}${shown.length ? `<section class="sec slist"><div class="list">${shown.map((o) => sRow(o, R.q)).join("")}</div></section>` : ""}
    ${left > 0 ? `<button type="button" class="morebtn" data-act="sf" data-k="all" data-v="1">${left} more</button>` : ""}`;
}
function viewSearch() {
  return `<div class="sbar"><label class="sfield">${ic("search")}<input id="q" type="search" placeholder="Search" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Search the trip"><button type="button" class="sclear" data-act="clearq" aria-label="Clear" hidden>${ic("close")}</button></label>
    <button type="button" class="scancel" data-act="cancelsearch">Cancel</button></div><div class="sres" id="sres">${searchResults("")}</div>`;
}
function wireSearch(el) {
  const inp = el.querySelector("#q"), out = el.querySelector("#sres"), clr = el.querySelector(".sclear");
  let t = 0;
  let was = "";
  const draw = () => {
    if (inp.value !== was) { was = inp.value; SF.all = false; SF.city = ""; SF.plan = false; }
    const x = [...out.querySelectorAll(".sfs")].map((e) => e.scrollLeft);
    out.innerHTML = searchResults(inp.value); clr.hidden = !inp.value && !SF.type; hydrate(out);
    out.querySelectorAll(".sfs").forEach((e, i) => {
      e.scrollLeft = x[i] || 0; const on = e.querySelector(".on");
      if (on && (on.offsetLeft < e.scrollLeft || on.offsetLeft + on.offsetWidth > e.scrollLeft + e.clientWidth)) e.scrollLeft = on.offsetLeft - 20;
    });
  };
  inp.addEventListener("input", () => { clearTimeout(t); t = setTimeout(draw, 70); });
  inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { inp.blur(); rememberQ(inp.value); } });
  el._draw = draw;
}
function openSearch() {
  if (route().name !== "search" && !screens.has("#/search")) SF = { type: "", city: "", plan: false, all: false };  // runs inside the tap, so iOS lets the keyboard open
  if (route().name !== "search") searchBack = keyNow();
  navDir = "none";
  history.pushState(null, "", "#/search");
  render();
  const inp = cur && cur.el.querySelector("#q");
  if (inp) { inp.focus({ preventScroll: true }); inp.select(); }
}

/* ---------- router ----------
   Screens are kept alive once built (photos are blob URLs, so they stay decoded): going back is
   instant and lands where you were. A small LRU keeps memory in check. */
let navDir = "tab", lastRoute = null, cur = null, lastKey = "#/";
const backStack = [];  // screens you drilled in from, so Back returns to the one you came from
const screens = new Map();
const ROOTS = new Set([...$$("#tabs a")].map((a) => a.getAttribute("href")));
function route(hash = location.hash) {
  const parts = (hash.replace(/^#\/?/, "").split("?")[0] || "").split("/").filter(Boolean);
  const [name = "home", a, b] = parts;
  return { name, a, b };
}
const keyNow = () => (location.hash && location.hash !== "#" ? location.hash : "#/");
function tabOf(r) { return { home: "days", map: "cafes", day: "days", trip: "days", tickets: "tickets", ticket: "tickets", who: "tickets", bookings: "tickets", cafes: "cafes", cafe: "cafes", attractions: "cafes", place: "cafes", info: "info", hotel: "info", say: "info", search: "" }[r.name] ?? "days"; }
function viewFor(r) {
  return r.name === "day" ? viewDay(r.a) : r.name === "trip" ? viewTrip(r.a) : r.name === "ticket" ? viewTicket(r.a) : r.name === "who" ? viewWho() : r.name === "tickets" ? viewTickets()
    : r.name === "bookings" ? viewTickets() : r.name === "cafes" ? viewAttractions() : r.name === "attractions" ? (r.a ? viewPlaces(r.a) : viewAttractions()) : r.name === "place" ? viewPlace(r.a) : r.name === "info" ? viewInfo(r.a)
    : r.name === "cafe" ? viewCafe(r.a, r.b) : r.name === "hotel" ? viewHotel(r.a)
    : r.name === "map" ? viewMap(r.a, r.b) : r.name === "say" ? viewSay(r.a, r.b) : r.name === "search" ? viewSearch() : viewHome();
}
function invalidate() { screens.forEach((s) => s.el.remove()); screens.clear(); cur = null; setTimeout(prebuild, 700); }
// build each tab's screen ahead of time, between frames, so the first switch to it is as quick as every later one
function prebuild() {
  const todo = [...ROOTS].filter((k) => !screens.has(k));
  const step = () => {
    const k = todo.shift();
    if (!k || !D) return;
    if (!screens.has(k)) {
      const r = route(k), el = document.createElement("div");
      el.className = "scr"; el.hidden = true; el.innerHTML = viewFor(r);
      app.appendChild(el); screens.set(k, { el, scroll: 0 }); after(r, el); hydrate(el);
    }
    (window.requestIdleCallback || ((f) => setTimeout(f, 60)))(step, { timeout: 400 });
  };
  step();
}
// While a ticket's codes are on screen, stop the phone dimming or locking (Screen Wake Lock).
// Web apps can't change screen brightness itself, so this is the closest they can get.
let wake = null, wantAwake = false;
async function keepAwake(on) {
  wantAwake = on;
  try {
    if (on && !wake && "wakeLock" in navigator && document.visibilityState === "visible") {
      wake = await navigator.wakeLock.request("screen");
      wake.addEventListener("release", () => { wake = null; });
    } else if (!on && wake) { const w = wake; wake = null; await w.release(); }
  } catch (_) { wake = null; }
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && wantAwake) keepAwake(true); });
addEventListener("pointerdown", () => { if (wantAwake && !wake) keepAwake(true); }, { capture: true, passive: true });
// navigate, and still draw when the hash is already there (no hashchange would fire)
function go(hash) { if (keyNow() === hash) render(); else location.hash = hash; }
function render() {
  const r = route(), key = keyNow(), dir = navDir;
  keepAwake(r.name === "ticket" && !!(byTicket.get(r.a) || {}).codes?.length);
  const apply = () => {
    if (cur) { cur.scroll = window.scrollY; cur.el.hidden = true; }
    let s = screens.get(key);
    if (s && !s.el.isConnected) { screens.delete(key); s = null; }  // never show a screen that was removed
    const fresh = !s;
    if (fresh) {
      const el = document.createElement("div");
      el.className = "scr";
      el.innerHTML = viewFor(r);
      app.appendChild(el);
      s = { el, scroll: 0 };
      screens.set(key, s);
      after(r, el);
      for (const [k, v] of screens) {  // forget the oldest non-tab screens past ~14
        if (screens.size <= 14) break;
        if (v !== s && !ROOTS.has(k)) { v.el.remove(); screens.delete(k); }
      }
    } else { screens.delete(key); screens.set(key, s); }  // mark as recently used
    s.el.hidden = false;
    cur = s;
    hydrate(s.el);
    window.scrollTo(0, !fresh && (dir === "pop" || dir === "tab") ? s.scroll : 0);
    if (!fresh) refreshNow();
    $$("#tabs a").forEach((a) => a.classList.toggle("on", a.dataset.tab === tabOf(r)));
    $("#tabs").hidden = r.name === "say" || r.name === "search" || r.name === "map";
    if (r.name !== "say" && window.speechSynthesis && speechSynthesis.speaking) speechSynthesis.cancel();  // leaving a phrase stops it
    $("#sbtn").hidden = r.name === "say" || r.name === "search" || r.name === "map";
    if (focusItem && r.name === "day" && focusItem.split("|")[0] === r.a) {  // came from search: show that exact step
      const li = s.el.querySelectorAll(".sched li")[+focusItem.split("|")[1]];
      focusItem = null;
      if (li) setTimeout(() => {  // after the screen-change animation, or the scroll gets cancelled
        const target = () => { const r = li.getBoundingClientRect(); return Math.max(0, window.scrollY + r.top - (innerHeight - r.height) / 2); };
        window.scrollTo({ top: target(), behavior: reduce ? "auto" : "smooth" });
        setTimeout(() => {  // backstop: if smooth scrolling didn't run (screen not drawing), jump there
          const r = li.getBoundingClientRect();
          if (r.top < 0 || r.bottom > innerHeight) window.scrollTo(0, target());
        }, 650);
        li.classList.remove("flash"); void li.offsetWidth; li.classList.add("flash");
      }, dir === "none" ? 30 : 480);
    }
    const on = $("#tabs a.on");
    $("#tabs").style.setProperty("--i", on ? [...$$("#tabs a")].indexOf(on) : 0);
  };
  document.documentElement.dataset.nav = dir;
  // tab switches, segment switches and pager commits draw instantly (as in Apple's apps); only drilling in/out animates
  if (dir !== "none" && dir !== "tab" && document.startViewTransition && !reduce && lastRoute) {
    // the swap waits for the next frame; if frames are paused (app just resumed, pane hidden), don't wait
    let ran = false;
    const once = () => { if (!ran) { ran = true; apply(); } };
    const vt = document.startViewTransition(once);
    setTimeout(once, 450);
    // a quick second tap skips the running animation; that's expected, not an error
    vt.ready.catch(() => {}); vt.finished.catch(() => {}); vt.updateCallbackDone.catch(() => {});
  } else apply();
  if (dir === "push") backStack.push(lastKey); else if (dir === "pop") backStack.pop(); else if (dir === "tab") backStack.length = 0;
  lastRoute = r; lastKey = key; navDir = "tab";
}
function after(r, el) {
  if (r.name === "day") {
    markSchedule(el, byDay.get(r.a));
  }
  if (r.name === "search") wireSearch(el);
  mountMaps(el);
  const codes = el.querySelector(".codes"), dots = [...el.querySelectorAll(".dots i")];
  if (codes && dots.length) codes.addEventListener("scroll", () => {
    const step = codes.firstElementChild.offsetWidth + 12;
    const i = Math.min(dots.length - 1, Math.max(0, Math.round(codes.scrollLeft / step)));
    dots.forEach((d, k) => d.classList.toggle("on", k === i));
  }, { passive: true });
}
const PART = { morning: 480, midday: 720, afternoon: 840, evening: 1080, night: 1260, late: 1320 };  // steps timed only by the part of the day
function markSchedule(el, d) {  // a step greys out once the one after it has started (the last one, two hours after it began)
  if (!d) return;
  const now = tripNow(), day = dObj(d.date), n = Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - day) / 864e5) * 1440 + now.getHours() * 60 + now.getMinutes();
  const li = [...el.querySelectorAll(".sched > li")]; let last = 0, late = 0, marked = n < 0 || n >= 2880;
  const at = li.map((x) => { let m = mins(x.dataset.t) ?? PART[x.dataset.t.toLowerCase()]; if (m == null) return null; if (m + late < last - 600) late = 1440; return (last = m + late); });
  li.forEach((x, i) => {
    const next = at.slice(i + 1).find((m) => m != null && m > (at[i] ?? -1)), done = n >= (next ?? (at[i] ?? last) + 120), now1 = !done && !marked && at[i] != null && n >= 0 && d.date === todayIso();
    x.classList.toggle("is-done", done); x.classList.toggle("is-next", now1); if (now1) marked = true;
  });
}

/* ---------- interactions ---------- */
document.addEventListener("click", (e) => {
  if (e.target.closest("#sbtn")) { e.preventDefault(); openSearch(); return; }
  const sr = e.target.closest(".srow");
  if (sr) { const inp = cur && cur.el.querySelector("#q"); if (inp) rememberQ(inp.value); if (sr.dataset.focus) focusItem = sr.dataset.focus; }
  const a = e.target.closest("a[href^='#']");
  if (a && a.closest("#rem")) closeRem();
  const tab = a && a.closest("#tabs") ? a : null;
  if (tab) { e.preventDefault(); tabGo(tab); return; }
  // Back returns to the screen you drilled in from (even after paging through days), else to the section's top
  if (a && a.hasAttribute("data-back") && backStack.length) { e.preventDefault(); navDir = "pop"; go(backStack[backStack.length - 1]); return; }
  if (a) {
    const r = route(), to = a.getAttribute("href");
    navDir = a.dataset.dir || (to.startsWith("#/day/") && r.name !== "day" ? "push" : /^#\/(ticket|trip|cafe|hotel|place|attractions)\//.test(to) ? "push"
      : (r.name === "day" || r.name === "ticket" || r.name === "say") && !to.startsWith("#/day/") && !to.startsWith("#/ticket/") ? (a.closest(".tabs") ? "tab" : "pop") : "tab");
    if (to === "#/who" && r.name !== "who") whoBack = keyNow();
    if (to.startsWith("#/ticket/") && r.name === "day") { e.preventDefault(); location.hash = to + "?from=day"; }
    return;
  }
  const b = e.target.closest("[data-act]");
  if (!b) return;
  if (b.dataset.act === "jump") { const t = cur && cur.el.querySelector("#" + b.dataset.id); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 12, behavior: "smooth" }); }
  if (b.dataset.act === "more") toggleFold(b);
  if (b.dataset.act === "leg") {  // opens the stops and lights that part of the map
    const on = toggleFold(b), box = b.closest(".jv").querySelector(".mbox"), svg = box.querySelector(".jsvg");
    svg.classList.toggle("pick", on); if (box.map) box.map.leg(on ? +b.dataset.leg : null); svg.querySelectorAll("[data-leg]").forEach((x) => x.classList.toggle("sel", on && x.dataset.leg === b.dataset.leg));
  }
  if (b.dataset.act === "opt") {
    const v = b.closest(".jv"), id = v.dataset.trip, x = v.querySelector(".jos").scrollLeft, box = v.parentElement;
    optPick.set(id, +b.dataset.n); screens.delete("#/map/trip/" + id); box.innerHTML = viewTrip(id); mountMaps(box); const js = box.querySelector(".jos"); js.scrollLeft = x;
    const on = js.querySelector(".on"); on.focus({ preventScroll: true });
    if (on.offsetLeft + on.offsetWidth > js.scrollLeft + js.clientWidth || on.offsetLeft < js.scrollLeft) js.scrollTo({ left: on.offsetLeft - 16, behavior: "smooth" });
  }
  if (b.dataset.act === "mcity") {
    CITYF = CITYF === b.dataset.v ? "" : b.dataset.v;
    [...screens].forEach(([k, v]) => { if (v !== cur && /^#\/map(\/(plan|\w+))?$/.test(k)) { v.el.remove(); screens.delete(k); } });
    const x = b.parentElement.scrollLeft; cur.el.innerHTML = viewFor(route()); mountMaps(cur.el); cur.el.querySelectorAll(".mchips")[1].scrollLeft = x;
  }
  if (b.dataset.act === "remx") closeRem();
  if (b.dataset.act === "import") pickPack();
  if (b.dataset.act === "appupdate") applyUpdate(b);
  if (b.dataset.act === "speak") speak(b);
  if (b.dataset.act === "replacepack") confirmBox({
    title: "Replace ticket pack?", text: "The tickets on this phone will be removed. You can then import a new ticket pack.",
    ok: "Replace", destructive: true, onOk: clearTickets,
  });
  if (b.dataset.act === "sf") {
    const { k, v } = b.dataset;
    if (k === "type") SF = { type: SF.type === v ? "" : v, city: "", plan: false, all: false };
    else if (k === "all") SF.all = true; else if (k === "plan") SF.plan = !SF.plan; else SF.city = SF.city === v ? "" : v;
    cur.el._draw(); if (k === "type") window.scrollTo(0, 0);
  }
  if (b.dataset.act === "clearq") SF = { type: "", city: "", plan: false, all: false };
  if (b.dataset.act === "q" || b.dataset.act === "clearq") {
    const inp = cur && cur.el.querySelector("#q");
    if (inp) { inp.value = b.dataset.act === "q" ? b.dataset.v : ""; cur.el._draw(); if (b.dataset.act === "clearq") inp.focus(); }
  }
  if (b.dataset.act === "cancelsearch") { navDir = "pop"; go(searchBack || "#/"); }
  if (b.dataset.act === "setwho") {
    who = b.dataset.v; try { localStorage.setItem("who", who); } catch (_) {}
    invalidate(); navDir = "pop"; go(whoBack || "#/tickets");
  }
  if (b.dataset.act === "fullticket") { const tk = byTicket.get(b.dataset.t); if (tk) openPages(tk); }
  if (b.dataset.act === "copy") navigator.clipboard?.writeText(b.dataset.v).then(() => toast("Booking ref copied"), () => toast(b.dataset.v));
});
window.addEventListener("hashchange", render);

/* ---------- day pager: the page follows your finger, the neighbouring day peeks in, then snaps ---------- */
const pg = { on: false, decided: false, x0: 0, y0: 0, t0: 0, dx: 0, dir: 0, el: null, nb: null, nd: null, busy: false };
function neighbourEl(day) {
  const key = "#/day/" + day.id;
  let s = screens.get(key);
  if (!s) {
    const el = document.createElement("div");
    el.className = "scr"; el.hidden = true; el.innerHTML = viewDay(day.id);
    app.appendChild(el); s = { el, scroll: 0 }; screens.set(key, s);
    after({ name: "day", a: day.id }, el);
    hydrate(el);
  }
  return s.el;
}
function dropPeek() { if (pg.nb) { pg.nb.removeAttribute("style"); pg.nb.hidden = true; } pg.nb = null; pg.nd = null; }
document.addEventListener("touchstart", (e) => {
  if (pg.busy || route().name !== "day" || !cur || e.touches.length !== 1 || e.target.closest(".hs,.codes,.jos")) return;
  const t = e.touches[0];
  if (t.clientX < 18 || t.clientX > innerWidth - 18) return;  // leave the screen edges to iOS
  Object.assign(pg, { on: true, decided: false, x0: t.clientX, y0: t.clientY, t0: performance.now(), dx: 0, dir: 0, el: cur.el });
}, { passive: true });
document.addEventListener("touchmove", (e) => {
  if (!pg.on) return;
  const t = e.touches[0], dx = t.clientX - pg.x0, dy = t.clientY - pg.y0;
  if (!pg.decided) {
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
    if (Math.abs(dx) < Math.abs(dy) * 1.3) { pg.on = false; return; }  // it's a vertical scroll
    pg.decided = true; pg.t0 = performance.now(); pg.x0 = t.clientX; pg.el.style.transition = "none"; pg.el.style.willChange = "transform";
    return;
  }
  const dir = dx < 0 ? 1 : -1, W = innerWidth;
  if (dir !== pg.dir) {
    dropPeek(); pg.dir = dir;
    const i = D.days.findIndex((d) => d.id === route().a), nd = D.days[i + dir];
    if (nd) {
      pg.nd = nd; pg.nb = neighbourEl(nd);
      Object.assign(pg.nb.style, { position: "fixed", top: "0", left: "0", width: "100%", height: "100vh", overflow: "hidden", zIndex: "5", background: "var(--bg)", transition: "none", willChange: "transform" });
      pg.nb.hidden = false;
    }
  }
  const x = pg.nd ? dx : dx / (1 + Math.abs(dx) / 90);  // rubber band at the first/last day
  pg.dx = x;
  pg.el.style.transform = `translateX(${x}px)`;
  if (pg.nb) pg.nb.style.transform = `translateX(${x + (pg.dir > 0 ? W : -W)}px)`;
}, { passive: true });
function release(cancelled) {
  if (!pg.on) return;
  pg.on = false;
  if (!pg.decided) return;
  const W = innerWidth, v = pg.dx / Math.max(1, performance.now() - pg.t0);
  const commit = !cancelled && pg.nd && (Math.abs(pg.dx) > W * 0.25 || Math.abs(v) > 0.4) && Math.sign(-pg.dx) === pg.dir;
  const ms = reduce ? 0 : commit ? 300 : 360, ease = commit ? "cubic-bezier(.2,.85,.25,1)" : "cubic-bezier(.3,1.35,.5,1)";
  const end = commit ? -pg.dir * W : 0, el = pg.el, nb = pg.nb, nd = pg.nd, dir = pg.dir;
  el.style.transition = `transform ${ms}ms ${ease}`; el.style.transform = `translateX(${end}px)`;
  if (nb) { nb.style.transition = `transform ${ms}ms ${ease}`; nb.style.transform = `translateX(${end + (dir > 0 ? W : -W)}px)`; }
  pg.busy = true;
  setTimeout(() => {
    el.style.transition = el.style.transform = el.style.willChange = "";
    if (commit) {
      if (nb) nb.removeAttribute("style");  // render() swaps the screens in this same frame: no flash
      pg.nb = null; pg.nd = null;
      navDir = "none"; history.pushState(null, "", "#/day/" + nd.id); render();
    } else dropPeek();
    pg.busy = false;
  }, ms + 16);
}
document.addEventListener("touchend", () => release(false), { passive: true });
document.addEventListener("touchcancel", () => release(true), { passive: true });

/* ---------- live "next up": refresh the countdown in place each minute and on return to the app ---------- */
function refreshNow() {
  if (!D || !cur) return;
  const r = route(), t = todayIso(), today = byDay.get(t.replace(/-/g, ""));
  if (r.name === "day") markSchedule(cur.el, byDay.get(r.a));
  if (!today || (r.name !== "home" && !(r.name === "day" && r.a === today.id))) return;
  const el = cur.el, card = el.querySelector(".next"), nx = nextItem(today);
  if (card && nx) card.outerHTML = nextCard(today, nx, r.name === "day");
  else if (card && !nx) card.remove();
  else if (!card && nx) { screens.delete(keyNow()); el.remove(); cur = null; return render(); }  // first item came into range
}
setInterval(() => {  // advance the pre-trip slideshow on the visible home screen only
  if (reduce || document.hidden || !cur) return;
  const show = cur.el.querySelector(".hero.slideshow"); if (!show) return;
  const sl = [...show.querySelectorAll(".slide")]; if (sl.length < 2) return;
  const i = sl.findIndex((x) => x.classList.contains("on")), nx = sl[(i + 1) % sl.length];
  sl[i].classList.remove("on"); sl[i].classList.add("was");
  nx.classList.remove("nx"); sl[(i + 2) % sl.length].classList.add("nx");  // the one after starts decoding now
  setTimeout(() => sl[i].classList.remove("was"), 1800);
  nx.classList.add("on");
  for (const c of show.querySelectorAll(".cap")) {  // place on the left, how many days until it on the right
    c.style.opacity = 0; setTimeout(() => { c.innerHTML = c.classList.contains("when") ? nx.dataset.when : nx.dataset.cap; c.style.opacity = 1; }, 380);
  }
}, 4800);
let seenDay = todayIso();
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible" || !D) return;
  const t = todayIso(), today = byDay.get(t.replace(/-/g, ""));
  if (t !== seenDay) { seenDay = t; invalidate(); navDir = "tab"; go(today ? "#/day/" + today.id : keyNow()); return; }  // new day: rebuild, open today
  seenDay = t; refreshNow();
});

/* Switching tabs: the selection pill starts gliding first and the new screen is swapped in two
   frames later (~30 ms). On iPhone the glide then runs by itself while the new screen is drawn,
   instead of stuttering through it. Tapping the tab you're on scrolls back to the top, as in iOS. */
function tabGo(a) {
  const tabs = [...$$("#tabs a")], to = a.getAttribute("href"), bar = $("#tabs");
  const from = +bar.style.getPropertyValue("--i") || 0, i = tabs.indexOf(a);
  tabs.forEach((x) => x.classList.toggle("on", x === a));
  bar.style.setProperty("--i", i);
  if (i !== from && !reduce && bar.querySelector(".bubble").animate) {  // the pill stretches as it glides, then settles
    bar.querySelector(".bubble").animate([{ scale: "1 1" }, { scale: `${1 + Math.min(3, Math.abs(i - from)) * 0.07} .94`, offset: 0.35 }, { scale: "1 1" }],
      { duration: 420, easing: "cubic-bezier(.3,.7,.4,1)" });
    a.querySelector(".ic").animate([{ transform: "scale(1)" }, { transform: "scale(1.12)", offset: 0.4 }, { transform: "scale(1)" }], { duration: 360, easing: "ease-out" });
  }
  if (to === keyNow()) { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); return; }
  let done = false;
  const swap = () => { if (done) return; done = true; navDir = "tab"; history.pushState(null, "", to); render(); };
  requestAnimationFrame(() => requestAnimationFrame(swap));
  setTimeout(swap, 80);  // frames paused (app resuming): don't wait for them
}

/* ---------- tab bar: press and slide your finger along it, like iOS ---------- */
(() => {
  const bar = $("#tabs"), bubble = bar.querySelector(".bubble"), tabs = [...bar.querySelectorAll("a")];
  let sc = null, eatClick = 0;
  const P = 4, cell = () => (bar.clientWidth - 2 * P) / tabs.length;
  const idxAt = (x) => Math.max(0, Math.min(tabs.length - 1, Math.floor((x - bar.getBoundingClientRect().left - P) / cell())));
  function place(x) {
    const r = bar.getBoundingClientRect(), w = cell();
    const px = Math.max(0, Math.min(r.width - 2 * P - w, x - r.left - P - w / 2));
    bubble.style.transform = `translateX(${px}px) scale(1.14, 1.1)`;
    const i = idxAt(x); tabs.forEach((t, k) => t.classList.toggle("hover", k === i));
  }
  bar.addEventListener("touchstart", (e) => {
    const t = e.touches[0];
    sc = { x0: t.clientX, moved: false };
    bar.classList.add("press");
    bubble.style.transition = "transform .28s cubic-bezier(.2,.9,.25,1.15)";
    place(t.clientX);
  }, { passive: true });
  bar.addEventListener("touchmove", (e) => {
    if (!sc) return;
    const x = e.touches[0].clientX;
    if (Math.abs(x - sc.x0) > 6) { sc.moved = true; bubble.style.transition = "none"; }
    place(x);
  }, { passive: true });
  const end = (e, cancel) => {
    if (!sc) return;
    const x = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientX : sc.x0;
    sc = null;
    bar.classList.remove("press");
    tabs.forEach((t) => t.classList.remove("hover"));
    bubble.style.transition = ""; bubble.style.transform = "";  // spring back to the CSS position (--i)
    if (cancel) return;
    eatClick = Date.now();  // act on the finger lifting, not the click that follows it
    tabGo(tabs[idxAt(x)]);
  };
  bar.addEventListener("touchend", (e) => end(e, false), { passive: true });
  bar.addEventListener("touchcancel", (e) => end(e, true), { passive: true });
  bar.addEventListener("click", (e) => { if (Date.now() - eatClick < 500) { e.preventDefault(); e.stopPropagation(); } }, true);
})();

/* ---------- app version, top right of Info: everyone can see they're on the latest ----------
   The installed version is the one stamped into this page. When online, the chip asks the site which
   version is current (sw.js carries it) and says "Latest" or offers the update. */
const APP_V = (document.querySelector('meta[name="app-version"]') || {}).content || "";
const shortV = (v) => (v && !v.startsWith("__") ? v.slice(0, 5).toUpperCase() : "dev");
let liveV = null;  // version on the site; null until known
function versionChip() {
  const v = shortV(APP_V);
  if (liveV && liveV !== APP_V) return `<button type="button" class="vchip new" data-act="appupdate" aria-label="Version ${v}, update available">${ic("down")}<span>Update to ${shortV(liveV)}</span></button>`;
  if (liveV) return `<span class="vchip ok" role="status" aria-label="Version ${v}, latest">${ic("check")}<span>Latest · ${v}</span></span>`;
  return `<span class="vchip" role="status" aria-label="Version ${v}"><span>Version ${v}</span></span>`;
}
async function checkVersion() {
  if (!navigator.onLine) return;
  try {
    const t = await fetch("sw.js?v=" + Date.now(), { cache: "no-store" }).then((r) => (r.ok ? r.text() : ""));
    const m = t.match(/VERSION = "([^"]+)"/);
    if (m) liveV = m[1];
  } catch (_) { return; }
  $$(".vchip").forEach((el) => { el.outerHTML = versionChip(); });
}
async function applyUpdate(b) {
  b.disabled = true; b.lastChild.textContent = "Updating…";
  try {
    const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
    if (reg) {
      await reg.update();
      const w = reg.installing || reg.waiting;  // wait (briefly) for the new copy to finish installing
      if (w) await new Promise((ok) => { const t = setTimeout(ok, 8000); w.addEventListener("statechange", () => { if (w.state === "activated") { clearTimeout(t); ok(); } }); });
    }
  } catch (_) {}
  location.reload();
}

/* ---------- "Update ready" pill: the new version is downloaded and waiting ---------- */
function showUpdatePill() {
  if ($("#upd")) return;
  const el = document.createElement("button");
  el.id = "upd"; el.type = "button"; el.className = "upd glass";
  el.innerHTML = `${ic("down")}<span>Update ready</span><b>Reload</b>`;
  el.addEventListener("click", () => location.reload());
  document.body.appendChild(el);
}

/* ---------- iOS-style alert ---------- */
function confirmBox({ title, text, ok, destructive, onOk }) {
  const back = document.activeElement;
  const wrap = document.createElement("div");
  wrap.className = "alert-wrap";
  wrap.innerHTML = `<div class="alert glass" role="alertdialog" aria-modal="true" aria-labelledby="al-t" aria-describedby="al-d">
    <h2 id="al-t">${esc(title)}</h2><p id="al-d">${esc(text)}</p>
    <div class="alert-btns"><button type="button" class="ab" data-r="0">Cancel</button><button type="button" class="ab${destructive ? " danger" : " primary"}" data-r="1">${esc(ok)}</button></div></div>`;
  const close = (yes) => {
    wrap.classList.add("out");
    document.removeEventListener("keydown", onKey);
    setTimeout(() => wrap.remove(), reduce ? 0 : 180);
    if (back && back.focus) back.focus();
    if (yes) onOk();
  };
  const onKey = (e) => { if (e.key === "Escape") close(false); };
  wrap.addEventListener("click", (e) => { const btn = e.target.closest("[data-r]"); if (btn) close(btn.dataset.r === "1"); else if (e.target === wrap) close(false); });
  document.addEventListener("keydown", onKey);
  document.body.appendChild(wrap);
  wrap.querySelector('[data-r="0"]').focus();
}
async function clearTickets() {
  try { await kv("delete", "pack"); } catch (_) {}
  history.replaceState(null, "", "#/tickets"); location.reload();  // back to the plan without bookings
}

/* ---------- ticket pack import ---------- */
let packInput = null;  // stays in the page while the picker is open: iPhones discard a loose one, and the chosen file is then never reported
function pickPack() {
  if (packInput) packInput.remove();
  const inp = packInput = document.createElement("input");
  inp.type = "file"; inp.tabIndex = -1; inp.setAttribute("aria-hidden", "true");
  inp.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none";
  inp.addEventListener("change", () => { const f = inp.files && inp.files[0]; if (f) importPack(f).finally(() => { inp.remove(); if (packInput === inp) packInput = null; }); });
  document.body.append(inp);
  inp.click();
}
async function importPack(f) {
  toast("Adding tickets\u2026");
  let buf, pack;
  try { buf = await f.arrayBuffer(); } catch (_) { return toast("That file couldn't be opened"); }
  try { pack = await unseal(buf); if (!pack || !Array.isArray(pack.tickets)) throw new Error("not a pack"); }
  catch (_) { return toast("That file isn't this trip's ticket pack"); }
  let saved = true;
  try { await kv("put", "pack", buf); } catch (_) { saved = false; }
  try { await navigator.storage?.persist?.(); } catch (_) {}
  try {
    await setTickets(pack);
    invalidate(); render();
  } catch (_) { return toast("The tickets couldn't be opened"); }
  toast(saved ? `${pack.tickets.length} tickets saved on this phone` : "Tickets open now, but this phone has no room to keep them");
  if (who === null && people().length) { whoBack = keyNow(); navDir = "push"; go("#/who"); }
}
const blobUrl = async (dataUri) => URL.createObjectURL(await (await fetch(dataUri)).blob());
let ticketUrls = [];
/* Everything about a booking (tickets, hotels, seats, booked trains, exact entry times) is only in the pack, never in
   data.bin. Once a pack is on the phone it fills in the plan. */
function applyPack(pack) {
  const X = pack.trip, back = new Map();
  if (X) {
    D.tickets = X.tickets; D.hotels = X.hotels;
    D.bookings = D.bookings.filter((b) => !b.ok).concat(X.bookings);
    Object.assign(D.trips, X.trips);
    for (const d of D.days) { Object.assign(d, X.days[d.id] || {}); d.items = d.items.map((it) => X.items[it.x] || it); }
    X.times.forEach(([date, a, b]) => back.set(date + a, b));
    const exact = (o) => ["plan", "visits"].forEach((f) => (o[f] || []).forEach((v) => { v.t = back.get(v.date + v.t) || v.t; }));
    D.places.forEach(exact); D.legs.forEach((l) => l.cafes.forEach(exact));
  } else {  // a pack from before: its tickets still open, listed by their date
    D.tickets = pack.tickets.map((t) => {
      const end = /\u2192.*?(\d{1,2}) (Dec|Jan)/.exec(t.when), until = end ? `${end[2] === "Dec" ? "2026-12" : "2027-01"}-${pad(+end[1])}` : t.date, long = until > t.date, at = /\u2192.*\d\d:\d\d/.test(t.when);
      return { id: t.id, name: t.name, when: t.when, date: t.date, until, kind: /check-in|\bin \d\d:\d\d/.test(t.when) ? "hotel" : at ? (long ? "car" : "train") : "entry" };
    });
    D.days.forEach((d) => { d.tickets = D.tickets.filter((t) => t.date === d.date).map((t) => t.id); });
  }
  stubs.clear(); D.tickets.forEach((t) => stubs.set(t.id, t));
}
async function setTickets(pack) {
  ticketUrls.forEach((u) => URL.revokeObjectURL(u)); ticketUrls = [];
  for (const t of pack.tickets) {
    t.codes = await Promise.all(t.codes.map(async (c) => ({ ...c, img: await blobUrl(c.img) })));
    t.pages = await Promise.all(t.pages.map(blobUrl));
    t.codes.forEach((c) => ticketUrls.push(c.img)); ticketUrls.push(...t.pages);
  }
  applyPack(pack);
  T = pack; byTicket.clear(); pack.tickets.forEach((t) => byTicket.set(t.id, t)); INDEX = null;
}

/* ---------- boot ---------- */
function sprite() {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("width", "0"); s.setAttribute("height", "0"); s.style.position = "absolute"; s.setAttribute("aria-hidden", "true");
  s.innerHTML = Object.entries(ICONS).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join("");
  document.body.prepend(s);
}
function lock(title, msg) {
  app.innerHTML = `<div class="lock"><span class="boot-mark" style="animation:none"></span><h1>${esc(title)}</h1><p>${esc(msg)}</p></div>`;
}
/* ---------- reminders ----------
   Worked out on this phone from its own ticket pack: when to leave, and just before each ticketed stop.
   Shown while the app is open, or as soon as it's opened if the moment still matters. */
const TRIP_UTC = 3600e3;  // the whole trip is on winter time, UTC+1
function alerts() {
  const out = new Map(), add = (date, m, a, until) => { const [y, mo, d] = date.split("-").map(Number), base = Date.UTC(y, mo - 1, d) - TRIP_UTC, at = base + m * 6e4; if (!out.has(at + a.title)) out.set(at + a.title, { at, end: base + until * 6e4, ...a }); };
  D.days.forEach((d) => d.items.forEach((it, i) => {
    const t = it.trip && D.trips[it.trip], tk = it.tk || (t && t.tk), m = mins(it.t);
    if (!tk || m == null || it.t.startsWith("~")) return;
    const url = "#/ticket/" + tk, name = it.h.replace(/ (entrance|summit)$/, ""), go1 = (j) => { while (j >= 0 && !d.items[j].go) j--; while (j > 0 && d.items[j - 1].go) j--; return d.items[j]; }, k = go1(i - 1), g = k ? mins(k.t) : null;  // the start of the way there
    if (g != null && m - g <= 300) add(d.date, g - 10, { title: `Leave in 10 min: ${k.h}`, body: `${it.h} · ${it.t}`, url: k.trip ? "#/trip/" + k.trip : "#/day/" + d.id }, g + 15);
    add(d.date, m - 15, { title: it.go ? `${it.h} leaves in 15 min` : `${name} in 15 min`, body: it.s || (it.go ? "Ticket" : "Entry with ticket"), url }, m + 10);
  }));
  return [...out.values()].sort((a, b) => a.at - b.at);
}
const seenRem = () => { try { return +localStorage.getItem("rem") || 0; } catch (_) { return 0; } };  // the last one dismissed; anything before it is past
function remind() {
  if (!D || !T || document.visibilityState === "hidden") return;
  const now = Date.now(), gone = seenRem(), a = alerts().filter((x) => x.at <= now && x.end > now && x.at > gone).pop(), old = $("#rem");
  if (!a) { if (old) old.remove(); return; }
  if (old && +old.dataset.at === a.at) return;
  if (old) old.remove();
  const b = document.createElement("div"); b.id = "rem"; b.dataset.at = a.at; b.setAttribute("role", "status");
  b.innerHTML = `<a href="${a.url}" data-dir="push"><span class="tile">${ic("bell")}</span><span class="tx"><b>${esc(a.title.replace("in 10 min", `at ${tripClock(a.at + 6e5)}`).replace("in 15 min", `at ${tripClock(a.at + 9e5)}`))}</b><span>${esc(a.body)}</span></span></a><button type="button" data-act="remx" aria-label="Dismiss">${ic("close")}</button>`;
  document.body.append(b); if (navigator.vibrate) navigator.vibrate([120, 80, 120]);
}
const tripClock = (ms) => { const d = new Date(ms + TRIP_UTC); return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`; };
function closeRem() { const b = $("#rem"); if (!b) return; try { localStorage.setItem("rem", b.dataset.at); } catch (_) {} b.remove(); }
document.addEventListener("visibilitychange", remind);

async function boot() {
  sprite();
  const fromLink = new URL(location.href).searchParams.get("k");
  let saved = null;
  try { saved = localStorage.getItem("k"); } catch (_) {}
  const keys = [...new Set([fromLink, saved].filter(Boolean))];
  if (!keys.length) return lock("Locked", "Open this app from the link you were sent.");
  let buf;
  try { buf = await (await fetch("data.bin")).arrayBuffer(); }
  catch (e) { return lock("Not downloaded yet", "Open the link again on Wi-Fi to finish downloading."); }
  for (const k of keys) {  // only a key that actually opens the trip is remembered
    try { KEY = k; D = await unseal(buf); try { localStorage.setItem("k", k); } catch (_) {} break; } catch (_) { D = null; }
  }
  if (!D) return lock("Locked", "This link doesn't open anything. Use the link you were sent.");
  // only now that it's unlocked does the app say what it is (also the name offered by Add to Home Screen)
  document.title = D.trip.name;
  document.querySelector('meta[name="apple-mobile-web-app-title"]').setAttribute("content", D.trip.name);
  D.days.forEach((d) => byDay.set(d.id, d));
  try { await migrateStore(); } catch (_) {}
  try { const buf = await kv("get", "pack"); if (buf) await setTickets(await unseal(buf)); } catch (_) {}
  const bootMark = app.querySelector(".boot"); if (bootMark) bootMark.remove();
  $("#tabs").hidden = false;
  $("#sbtn").hidden = false;
  if (!location.hash && tripState() === "during") { const t = byDay.get(todayIso().replace(/-/g, "")); if (t) history.replaceState(null, "", "#/day/" + t.id); }
  render();
  setTimeout(preloadPhotos, 900);
  setTimeout(prebuild, 500);
  setTimeout(remind, 1200);
  checkVersion();
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") checkVersion(); });
  addEventListener("online", checkVersion);
  if ("serviceWorker" in navigator) {
    // Every build stamps its version into the page. iOS checks for a new version on a cold start; we also
    // check whenever the app comes back to the front. When the newest installed version isn't the one on
    // screen: while the app is just opening (nothing tapped yet) it reloads straight into it, otherwise the
    // "Update ready" pill appears. Comparing versions, rather than waiting for an event, means an update
    // that lands in the middle of start-up is never missed.
    const mine = (document.querySelector('meta[name="app-version"]') || {}).content || "";
    let reg = null, touched = false;
    addEventListener("pointerdown", () => { touched = true; }, { once: true, capture: true });
    const check = async () => {
      if (!mine || mine.startsWith("__") || !navigator.serviceWorker.controller) return;
      const keys = await caches.keys().catch(() => []);
      if (!keys.length || keys.includes(mine)) return;  // what's on screen is the newest
      let again = false;
      try { again = sessionStorage.getItem("upd") === mine; sessionStorage.setItem("upd", mine); } catch (_) {}
      if (!touched && performance.now() < 10000 && !again) location.reload(); else showUpdatePill();
    };
    const watch = (r) => r.addEventListener("updatefound", () => {
      const w = r.installing;
      if (w) w.addEventListener("statechange", () => { if (w.state === "activated") check(); });
    });
    navigator.serviceWorker.register("sw.js").then((r) => { reg = r; watch(r); r.update().catch(() => {}).finally(check); }).catch(() => {});
    navigator.serviceWorker.addEventListener("controllerchange", check);
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && reg) reg.update().catch(() => {}).finally(check); });
  }
}
boot();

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
const todayIso = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };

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
function hydrate(root) {
  root.querySelectorAll("[data-ph]").forEach((el) => {
    if (el.style.getPropertyValue("--img")) return;
    getPhoto(el.dataset.ph).then((u) => { if (u) el.style.setProperty("--img", `url('${u}')`); });
  });
}
async function preloadPhotos() {  // small ones first, then cards, then headers
  const all = SIZES.flatMap((z) => Object.keys(D.photos).map((s) => D.photoInfo[s].files && D.photoInfo[s].files[z]).filter(Boolean));
  const lanes = 3;
  await Promise.all(Array.from({ length: lanes }, async (_, k) => { for (let i = k; i < all.length; i += lanes) await getPhoto(all[i]); }));
}
const areaOf = (slug) => { const i = slug && D.photoInfo && D.photoInfo[slug]; return i && i.area ? i.what : null; };
const legName = (k) => (D.legs.find((l) => l.key === k) || {}).name || "";
function tripState() {
  const t = todayIso(), first = D.days[0].date, last = D.days[D.days.length - 1].date;
  return t < first ? "before" : t > last ? "after" : "during";
}
const mins = (t) => { const m = /(\d{1,2}):(\d{2})/.exec(t || ""); return m ? +m[1] * 60 + +m[2] : null; };
function nextItem(day) {
  const now = new Date(), n = now.getHours() * 60 + now.getMinutes();
  return day.items.find((i) => { const m = mins(i.t); return m != null && m + 20 >= n; }) || null;
}
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("on"), 2600); }
const plain = (html) => { const d = document.createElement("div"); d.innerHTML = html; return d.textContent; };  // tags out, &amp; → &

/* ---------- views ---------- */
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
      <div class="hero-bot"><span class="hero-title">${esc(today.title)}</span><span class="hero-sub">Tap for today's plan</span></div></a>`;
    const nx = nextItem(today);
    if (nx) hero += nextCard(today, nx);
  } else {
    const last = D.days[D.days.length - 1];
    hero = `<a class="hero lg-${last.leg}" href="#/day/${last.id}"${bg(D.legs[2].photo, "xl")}><div class="hero-head"><h1>${esc(D.trip.title)}</h1><p>${esc(D.trip.sub)}</p></div><div class="hero-top"><span class="chip-glass">Trip complete</span></div>
      <div class="hero-bot"><span class="hero-title">What a trip</span><span class="hero-sub">Every day is still here</span></div></a>`;
  }
  const nudge = !T ? `<div class="sec"><a class="list" href="#/tickets"><span class="row" style="--inset:61px"><span class="tile" style="background:var(--orange)">${ic("ticket")}</span>
    <span class="tx"><b>Add your tickets</b><span>Import the ticket pack once on this phone</span></span>${ic("right", "ic chev")}</span></a></div>` : "";
  const legs = D.legs.map((l) => {
    const ds = D.days.filter((d) => d.leg === l.key);
    if (!ds.length) return "";
    const hotel = ds[0].hotel;
    const stay = hotel ? `<p class="stay-line">${ic("bed")}${hotel.name ? esc(hotel.name) : esc(hotel.city) + " hotel · " + esc(hotel.note)}</p>` : "";
    return `<section class="sec lg-${l.key}"><div class="sec-h"><h2><i></i>${esc(l.name)}</h2><span>${fmt(ds[0].date).slice(4)} – ${fmt(ds[ds.length - 1].date).slice(4)}</span></div>
      <div class="hs">${ds.map(dayCard).join("")}</div>${stay}</section>`;
  }).join("");
  return `${hero}${nudge}${legs}`;
}

function nextCard(day, it, onDay) {
  const m = mins(it.t), now = new Date(), n = now.getHours() * 60 + now.getMinutes();
  const diff = m - n, when = diff <= 0 ? "now" : diff < 60 ? `in ${diff} min` : `in ${Math.floor(diff / 60)} h ${diff % 60} min`;
  const place = it.maps[0];
  const tk = day.tickets[0];
  return `<div class="next lg-${day.leg}"><div class="next-row"><span class="next-time tnum">${esc(it.t)}<small>${when}</small></span>
    <span class="next-what">${esc(plain(it.html))}</span></div><div class="btnrow">
    ${place ? `<a class="btn leg" href="${esc(place.url)}">${ic(place.drive ? "car" : "nav")}${place.drive ? "Drive" : "Directions"}</a>` : ""}
    ${tk ? `<a class="btn leg" href="#/ticket/${tk}">${ic("qr")}Ticket</a>` : ""}${onDay ? "" : `<a class="btn leg" href="#/day/${day.id}">Full day</a>`}</div></div>`;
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
      <a class="gbtn${prev ? "" : " off"}" href="${prev ? "#/day/" + prev.id : "#/"}" data-dir="prev" aria-label="Previous day">${ic("left")}</a>
      <a class="gbtn${next ? "" : " off"}" href="${next ? "#/day/" + next.id : "#/"}" data-dir="next" aria-label="Next day">${ic("right")}</a></div>
    <div class="dhero-tx"><span class="when">${WD[dd.getDay()]} ${dd.getDate()} ${MON[dd.getMonth()]} · ${esc(legName(d.leg))}${d.hol ? `<span class="hol">${esc(d.hol)}</span>` : ""}</span>
    <h1>${esc(d.title)}</h1></div></div>`;
  out += `<div class="lg-${d.leg}">`;
  if (d.rise) out += `<div class="sunrow"><span class="pill">${ic("rise", "ic r")}${esc(d.rise)}</span><span class="pill">${ic("set", "ic s")}${esc(d.set)}</span>${d.place ? `<span class="pill">${ic("pin")}${esc(d.place)}</span>` : ""}</div>`;
  if (d.note) out += `<p class="foot" style="margin:10px 22px 0">${esc(d.note)}</p>`;
  if (d.date === todayIso()) { const nx = nextItem(d); if (nx) out += nextCard(d, nx, true); }
  if (d.tickets.length) {
    const short = (w) => w.replace(/^[A-Z][a-z]{2} \d{1,2} [A-Z][a-z]{2}\s*(·\s*)?/, "");  // the date is this page's date
    out += `<section class="sec"><div class="sec-h"><h2>Tickets</h2>${T ? "" : '<a href="#/tickets">Import</a>'}</div><div class="list">${d.tickets.map((tid) => {
      const s = stubs.get(tid), full = byTicket.get(tid);
      const n = full ? full.codes.length : 0;
      const sub = full ? `${short(s ? s.when : "")}${n > 1 ? ` · ${n} codes` : ""}` : "Import the ticket pack to show it";
      return `<a class="row tkrow lg-${d.leg}${full ? "" : " locked"}" href="#/ticket/${tid}" style="--inset:68px${brand(s)}"><span class="qt">${ic((s && (s.icon || KIND_IC[s.kind])) || "qr")}</span>
        <span class="tx"><b>${esc(s ? s.name : tid)}</b><span>${esc(sub)}</span></span>${ic("right", "ic chev")}</a>`;
    }).join("")}</div></section>`;
  }
  out += `<section class="sec"><div class="sec-h"><h2>Plan</h2>${d.drive ? `<span>${ic("car", "ic")} Car day</span>` : ""}</div><ol class="sched">${d.items.map((it) => {
    const places = it.maps.map((m) => `<a class="place" href="${esc(m.url)}"><span class="ph"${bg(m.photo, "sm")}>${photo(m.photo) ? "" : ic("pin")}</span>
      <span class="tx"><b>${esc(m.label)}</b><span>${m.drive ? "Drive · works offline" : "Show in Google Maps"}</span></span><span class="go-ic">${ic(m.drive ? "car" : "nav")}</span></a>`).join("");
    return `<li class="${it.go ? "go" : ""}" data-t="${esc(it.t)}"><span class="t tnum">${esc(it.t)}</span><div class="w"><p class="txt">${it.html}</p>${places}</div></li>`;
  }).join("")}</ol></section>`;
  if (d.todos.length) {
    out += `<section class="sec"><div class="sec-h"><h2>Before you go</h2></div><div class="list">${d.todos.map((t) => {
      const tag = t.href && t.href.startsWith("http") ? "a" : "div";
      return `<${tag} class="row"${tag === "a" ? ` href="${esc(t.href)}"` : ""}><span class="tx"><b style="font-size:16px">${esc(t.text)}</b></span><span class="badge">${esc(t.status)}</span></${tag}>`;
    }).join("")}</div></section>`;
  }
  if (d.hotel) {
    const h = d.hotel;
    out += `<section class="sec"><div class="sec-h"><h2>Tonight</h2></div><div class="list">${h.name
      ? `<a class="row" href="#/hotel/${D.hotels.findIndex((x) => x.name === h.name)}" data-dir="push" style="--inset:61px"><span class="tile">${ic("bed")}</span><span class="tx"><b>${esc(h.name)}</b><span>${esc(h.address)}</span><span>${esc(h.note || "")}</span></span>${ic("right", "ic chev")}</a>
        ${h.phone ? `<a class="row" href="tel:${esc(h.phone.replace(/\s/g, ""))}" style="--inset:61px"><span class="tile" style="background:var(--green)">${ic("phone")}</span><span class="tx"><b>Call hotel</b><span>${esc(h.phone)}</span></span></a>` : ""}`
      : `<div class="row" style="--inset:61px"><span class="tile" style="background:var(--card-3)">${ic("bed")}</span><span class="tx"><b>${esc(h.city)} hotel</b><span>${esc(h.note)}</span></span></div>`}</div></section>`;
  }
  const cs = cafesFor(d);
  if (cs.length) out += `<section class="sec"><div class="sec-h"><h2>Suggested cafés</h2></div><div class="list">${cs.map(({ c, v, href }) =>
    `<a class="row" href="${href}" data-dir="push" style="--inset:85px"><span class="ph"${bg(c.photo, "sm")}></span><span class="tx"><b>${esc(c.name)}</b>
      <span>${v.fit === "plan" ? esc(v.why) : `${nearBy(v)} · ${esc(v.why)}`}</span></span>${ic("right", "ic chev")}</a>`).join("")}</div></section>`;
  out += `<nav class="daynav">${prev ? `<a href="#/day/${prev.id}" data-dir="prev"><small>‹ ${fmt(prev.date)}</small><b>${esc(prev.title)}</b></a>` : "<span></span>"}
    ${next ? `<a class="nx" href="#/day/${next.id}" data-dir="next"><small>${fmt(next.date)} ›</small><b>${esc(next.title)}</b></a>` : "<span></span>"}</nav></div>`;
  return out;
}

function importBlock(again) {
  return `<div class="empty"><span class="big-ic">${ic("ticket")}</span><h2>${again ? "Update tickets" : "Add your tickets"}</h2>
    <p>Tickets are kept only on this phone, never online. Import the ticket pack once and they work offline.</p>
    <ol class="steps"><li>Save “${esc(D.trip.pack)}” to Files (AirDrop from the Mac)</li><li>Tap Import below and pick that file</li></ol>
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
      <span class="tx"><b>${esc(x.name)}</b><span>${esc((x.when || "").replace(/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) \d{1,2}\s*(·\s*)?/, ""))} · booked, no ticket file</span></span></${tag}>`;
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
  let out = `<header class="lt"><div><h1>Tickets</h1><p>${live ? `${now.length} for today` : `${all.length} booked${todo.length ? ` · ${todo.length} still to book` : ""}`}</p></div>${T ? `<div class="lt-r">${people().length ? `<a class="whochip" href="#/who" data-dir="push" aria-label="Traveller: ${esc(who || "everyone")}">${ic("user")}${who ? esc(who) : "Everyone"}</a>` : ""}<button class="act" data-act="replacepack" aria-label="Replace ticket pack">${ic("swap")}</button></div>` : ""}</header>`;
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
  out += `<p class="foot" style="margin:16px 22px 0">${T ? `Tickets are on this phone only · pack from ${esc(T.built)}. ` : ""}Booking links need internet.</p>`;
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
const codesFor = (tk) => (mine(tk) ? tk.codes.filter((c) => c.for === who) : tk.codes);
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
    return !on.length || on.some((c) => c.for === who);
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
  const back = `<div class="topbar"><a class="gbtn" href="${day && location.hash.includes("from=day") ? "#/day/" + day.id : "#/tickets"}" data-dir="pop" aria-label="Back">${ic("left")}</a><span class="sp"></span>${day ? `<a class="btn" href="#/day/${day.id}" data-dir="push">${fmt(day.date)}</a>` : ""}</div>`;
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
  out += `<section class="sec">${L(D.hotels.map((h) => {
    const rng = `${fmt(h.from).slice(4)} – ${fmt(h.to).slice(4)}`;
    return h.name ? `<a class="row" href="#/hotel/${D.hotels.indexOf(h)}" data-dir="push" style="--inset:61px"><span class="tile">${ic("bed")}</span><span class="tx"><b>${esc(h.city)} · ${esc(h.name)}</b><span>${rng} · ${esc(h.address)}</span>${h.phone ? `<span>${esc(h.phone)}</span>` : ""}</span>${ic("right", "ic chev")}</a>`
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

function viewCafes() {
  let out = `<header class="lt"><div><h1>Cafés</h1><p>Cafés, treats and shops</p></div></header>`;
  for (const [li, l] of D.legs.entries()) {
    if (!l.cafes.length) continue;
    out += `<section class="sec lg-${l.key}"><div class="sec-h"><h2><i></i>${esc(l.name)}</h2><span>${l.cafes.length}</span></div><div class="grid2">${l.cafes.map((c, i) => {
      const p = photo(c.photo);
      return `<a class="ccard" href="#/cafe/${li}/${i}" data-dir="push"><span class="ph${p ? "" : " noimg"}"${bg(c.photo, "md")}>${p ? "" : `<b>${esc(c.name.replace(/^(Café|Confiserie|Konditorei) /, "")[0])}</b>`}</span>
        <span class="tx"><b>${esc(c.name)}</b><span>${esc(c.desc)}${c.when ? " · " + esc(c.when) : ""}</span></span></a>`;
    }).join("")}</div></section>`;
  }
  return out;
}

/* ---------- café and hotel pages: photo, what it is, what to try, when it fits the plan, how to get there ---------- */
const WDS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function hoursText(h) {  // ["", "08:00-18:00", …] Sun..Sat → "Mon–Sat 08:00–18:00 · Sun closed"
  const order = [1, 2, 3, 4, 5, 6, 0], runs = [];
  for (const d of order) { const v = h[d] || ""; const r = runs[runs.length - 1]; if (r && r.v === v) r.to = d; else runs.push({ from: d, to: d, v }); }
  return runs.map((r) => `${WDS[r.from]}${r.to !== r.from ? "–" + WDS[r.to] : ""} ${r.v ? r.v.replace("-", "–") : "closed"}`).join(" · ");
}
const nearBy = (v) => esc(v.m < 120 ? `At ${v.place}` : `${Math.max(2, Math.round(v.m / 80))} min walk from ${v.place}`);
const FIT = { plan: ["ok", "In plan"], open: ["ok", "Open then"], check: ["warn", "Check"], late: ["no", "Closed by then"], early: ["no", "Not open yet"], closed: ["no", "Closed"] };
const dayHref = (iso) => "#/day/" + iso.replace(/-/g, "");
function visitRow(v) {
  const [cls, tag] = FIT[v.fit] || FIT.closed, dd = dObj(v.date);
  const sub = v.fit === "plan" ? v.why : `${nearBy(v)} · ${esc(v.why)}`;
  return `<a class="row vrow" href="${dayHref(v.date)}" data-dir="push" style="--inset:68px"><span class="vday"><small>${WD[dd.getDay()]}</small><b>${dd.getDate()}</b></span>
    <span class="tx"><b>${fmt(v.date)} · ${esc(v.t)}</b><span>${sub}</span></span><span class="badge ${cls}">${tag}</span></a>`;
}
function backBtn(fallback) { return `<a class="gbtn" href="${fallback}" data-dir="pop" data-back aria-label="Back">${ic("left")}</a>`; }
function xHero(slug, leg, fallback) {
  const p = photo(slug);
  return `<div class="xhero lg-${leg}${p ? "" : " noimg"}"${bg(slug, "xl")}><div class="topbar">${backBtn(fallback)}</div></div>`;
}
function viewCafe(li, i) {
  const l = D.legs[+li], c = l && l.cafes[+i];
  if (!c) return viewCafes();
  const good = (c.visits || []).filter((v) => v.fit !== "late" && v.fit !== "early" && v.fit !== "closed");
  let out = `${xHero(c.photo, l.key, "#/cafes")}<div class="lg-${l.key}"><div class="xhead"><h1>${esc(c.name)}</h1><p>${esc(c.kind || c.desc)}</p>
    <span class="pill">${ic("pin")}${esc(l.name)}</span></div>
    <div class="btnrow xacts"><a class="btn solid" href="${esc(c.url)}">${ic("nav")}Directions</a>${c.web ? `<a class="btn" href="${esc(c.web)}">${ic("ext")}Menu & website</a>` : ""}${c.phone ? `<a class="btn" href="tel:${esc(c.phone.replace(/\s/g, ""))}">${ic("phone")}Call</a>` : ""}</div>`;
  if (c.about) out += `<p class="xabout">${esc(c.about)}</p>`;
  if (c.try && c.try.length) out += `<section class="sec"><div class="sec-h"><h2>Popular to try</h2></div><div class="list">${c.try.map((t) => `<div class="row trow"><i class="dot"></i><span class="tx"><b>${esc(t)}</b></span></div>`).join("")}</div></section>`;
  if (c.visits && c.visits.length) {
    out += `<section class="sec"><div class="sec-h"><h2>Visit when</h2></div><div class="list">${c.visits.map(visitRow).join("")}</div>
      ${good.length ? "" : `<p class="foot">It's near your plan on this day but not open while you're there. It only fits if you find a free slot.</p>`}</section>`;
  }
  const info = [];
  if (c.hours) info.push(`<div class="row" style="--inset:61px"><span class="tile">${ic("clock")}</span><span class="tx"><b>Usual hours</b><span>${esc(hoursText(c.hours))}</span></span></div>`);
  if (c.near) info.push(`<div class="row" style="--inset:61px"><span class="tile">${ic("train")}</span><span class="tx"><b>Nearest stop</b><span>${esc(c.near)}</span></span></div>`);
  info.push(`<a class="row" href="${esc(c.url)}" style="--inset:61px"><span class="tile">${ic("pin")}</span><span class="tx"><b>Address</b><span>${esc(c.addr || c.desc)}</span></span>${ic("right", "ic chev")}</a>`);
  out += `<section class="sec"><div class="sec-h"><h2>Getting there</h2></div><div class="list">${info.join("")}</div>${c.hours ? `<p class="foot">Hours change over the holidays, so check before you go.</p>` : ""}</section></div>`;
  return out;
}
function viewHotel(i) {
  const h = D.hotels[+i];
  if (!h) return viewInfo("hotels");
  const nights = Math.round((dObj(h.to) - dObj(h.from)) / 864e5), leg = (D.days.find((d) => d.date === h.from) || D.days[0]).leg;
  let out = `${xHero(h.photo, leg, "#/info/hotels")}<div class="lg-${leg}"><div class="xhead"><h1>${esc(h.name || h.city + " hotel")}</h1>
    <p>${esc(h.city)} · ${fmt(h.from)} – ${fmt(h.to)} · ${nights} night${nights > 1 ? "s" : ""}</p></div>
    <div class="btnrow xacts">${h.url ? `<a class="btn solid" href="${esc(h.url)}">${ic("nav")}Directions</a>` : ""}${h.phone ? `<a class="btn" href="tel:${esc(h.phone.replace(/\s/g, ""))}">${ic("phone")}Call</a>` : ""}</div>`;
  const rows = [];
  if (h.address) rows.push(`<a class="row" href="${esc(h.url)}" style="--inset:61px"><span class="tile">${ic("pin")}</span><span class="tx"><b>Address</b><span>${esc(h.address)}</span></span>${ic("right", "ic chev")}</a>`);
  if (h.phone) rows.push(`<a class="row" href="tel:${esc(h.phone.replace(/\s/g, ""))}" style="--inset:61px"><span class="tile" style="background:var(--green)">${ic("phone")}</span><span class="tx"><b>Phone</b><span>${esc(h.phone)}</span></span></a>`);
  if (rows.length) out += `<section class="sec"><div class="sec-h"><h2>Contact</h2></div><div class="list">${rows.join("")}</div></section>`;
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

/* ---------- search: one box for days, plan steps, tickets, hotels, cafés, phrases, help ----------
   Accent- and case-insensitive word-prefix matching; every word you type must match somewhere.
   Dates work as you'd say them: "26", "26 dec", "christmas", "friday", "today", "tomorrow". */
const norm = (x) => String(x || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss")
  .replace(/[^a-z0-9:./€+ ]+/g, " ").replace(/\s+/g, " ").trim();
const escRe = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const WDF = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const MONF = { 12: ["dec", "december"], 1: ["jan", "january"] };
const isoOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
let INDEX = null, focusItem = null, searchBack = "#/";
function dateWords(d) {  // just the ways you'd name the date, for steps and to-dos
  const dd = dObj(d.date), n = dd.getDate(), m = dd.getMonth() + 1, mo = MONF[m] || ["", ""];
  const extra = /christmas|xmas/i.test(d.hol || "") ? "christmas xmas" : /new year/i.test(d.hol || "") ? "new year nye" : "";
  return [fmt(d.date), `${n} ${mo[0]}`, `${n} ${mo[1]}`, `${mo[0]} ${n}`, `${n}/${m}`, `${n}.${m}`, WDF[dd.getDay()], d.hol || "", extra].join(" | ");
}
function dayAliases(d) {
  const dd = dObj(d.date), n = dd.getDate(), m = dd.getMonth() + 1, mo = MONF[m] || ["", ""];
  const extra = /christmas|xmas/i.test(d.hol || "") ? "christmas xmas" : /new year/i.test(d.hol || "") ? "new year nye" : "";
  return [fmt(d.date), `${n} ${mo[0]}`, `${n} ${mo[1]}`, `${mo[0]} ${n}`, `${n}/${m}`, `${n}.${m}`, WDF[dd.getDay()], d.hol || "", extra, legName(d.leg), d.place || ""].join(" | ");
}
function buildIndex() {
  const docs = [];
  // kw = what the thing IS (day names/dates, "train", "hotel"…): matched as strongly as the title
  const add = (o) => { o.nt = norm(o.title); o.nk = norm(o.kw || ""); o.nb = norm(o.body || ""); docs.push(o); };
  const legOf = (date) => (D.days.find((d) => d.date === date) || D.days[0]).leg;
  for (const d of D.days) {
    add({ type: "day", title: d.title, sub: `${fmt(d.date)} · ${legName(d.leg)}`, kw: dayAliases(d), body: d.note || "", href: `#/day/${d.id}`, date: d.date, photo: d.photo, leg: d.leg });
    d.items.forEach((it, i) => add({ type: "plan", title: plain(it.html), sub: `${fmt(d.date)}${it.t ? " · " + it.t : ""}`,
      body: `${it.t} ${it.maps.map((m) => m.label).join(" ")} ${dateWords(d)}`, href: `#/day/${d.id}`, focus: `${d.id}|${i}`, date: d.date, leg: d.leg, go: it.go, photo: (it.maps[0] || {}).photo }));
    d.todos.forEach((t) => add({ type: "todo", title: t.text.split(" · ")[0], sub: `${fmt(d.date)} · ${t.status}`, body: `${t.text} ${t.status} to do to book ${dateWords(d)}`, href: `#/day/${d.id}`, date: d.date, leg: d.leg }));
  }
  for (const t of D.tickets) {
    const full = byTicket.get(t.id);
    add({ type: "ticket", title: t.name, sub: `${t.date ? fmt(t.date) : ""}${t.until && t.until !== t.date ? " → " + fmt(t.until) : ""}`,
      kw: t.kind === "train" ? "train rail tgv ticket" : t.kind === "hotel" ? "hotel booking stay" : t.kind === "car" ? "car rental sixt" : "ticket entry",
      body: `${t.when} ${full ? full.ref + " " + full.info : ""}`,
      href: `#/ticket/${t.id}`, date: t.date, leg: legOf(t.date), kind: t.kind, icon: t.icon });
  }
  for (const [hi, h] of D.hotels.entries()) add({ type: "hotel", title: h.name || `${h.city} hotel`, sub: `${h.city} · ${fmt(h.from).slice(4)} – ${fmt(h.to).slice(4)}`,
    kw: `hotel ${h.city}`, body: `stay sleep ${h.address || ""} ${h.phone || ""} ${h.note || ""}`, href: `#/hotel/${hi}`, date: h.from, leg: legOf(h.from) });
  D.legs.forEach((l, li) => l.cafes.forEach((c, ci) => add({ type: "cafe", title: c.name, sub: `${l.name}${c.when ? " · " + c.when : c.kind ? " · " + c.kind : ""}`,
    body: `cafe coffee shop ${c.desc} ${c.when} ${l.name} ${c.kind || ""} ${(c.try || []).join(" ")} ${c.addr || ""}`, href: `#/cafe/${li}/${ci}`, photo: c.photo, leg: l.key })));
  Object.entries(D.phrases).forEach(([lang, items], li) => items.forEach(([en, fx], i) => add({ type: "phrase", title: fx, sub: en, body: `${en} ${lang} phrase say`, href: `#/say/${li}/${i}` })));
  for (const e of D.emergency) add({ type: "help", title: e.label, sub: e.number, body: `emergency help call ${e.number} ${e.note || ""}`, href: `tel:${e.number}` });
  INDEX = docs;
}
function matchScore(tk, o) {
  // a 1–2 digit number is a day of the month: match it whole ("26" ≠ booking no. 2610…)
  const re = /^\d{1,2}$/.test(tk) ? new RegExp(`(^|[^a-z0-9:])${tk}($|[^0-9:])`) : new RegExp(`(^|[^a-z0-9])${escRe(tk)}`);
  if (re.test(o.nt) || re.test(o.nk)) return 3;
  if (re.test(o.nb)) return 1.5;
  if (tk.length >= 4 && (o.nt.includes(tk) || o.nk.includes(tk))) return 2;
  if (tk.length >= 4 && o.nb.includes(tk)) return 1;
  return 0;
}
const TYPEW = { day: 2, ticket: 1.6, hotel: 1.4, plan: 1, cafe: 1, todo: 0.8, phrase: 0.6, help: 0.6 };
function runSearch(q) {
  if (!INDEX) buildIndex();
  let qn = norm(q), only = null;
  const rel = { today: 0, tonight: 0, tomorrow: 1, yesterday: -1 };
  for (const [w, off] of Object.entries(rel)) {
    if (new RegExp(`(^| )${w}( |$)`).test(qn)) { const dd = dObj(todayIso()); dd.setDate(dd.getDate() + off); only = isoOf(dd); qn = qn.replace(w, " ").trim(); }
  }
  const toks = qn.split(" ").filter(Boolean);
  if (!toks.length && !only) return [];
  const out = [];
  for (const o of INDEX) {
    if (only && o.date !== only) continue;
    let score = 0, ok = true;
    for (const tk of toks) { const m = matchScore(tk, o); if (!m) { ok = false; break; } score += m; }
    if (ok) out.push([score + (TYPEW[o.type] || 0), o]);
  }
  return out.sort((a, b) => b[0] - a[0] || (a[1].date || "~").localeCompare(b[1].date || "~")).map((x) => x[1]);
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
const GROUPS = [["day", "Days"], ["plan", "Plan"], ["ticket", "Tickets & bookings"], ["hotel", "Hotels"], ["todo", "To do"], ["cafe", "Cafés & shops"], ["phrase", "Phrases"], ["help", "Help"]];
const TYPE_IC = { day: "cal", plan: "pin", hotel: "bed", todo: "list", cafe: "cup", phrase: "chat", help: "phone" };
function sRow(o, q) {
  const p = photo(o.photo);
  const icon = o.type === "ticket" ? (o.icon || KIND_IC[o.kind] || "qr") : o.type === "plan" && o.go ? "route" : TYPE_IC[o.type];
  const ext = /^https?:|^tel:/.test(o.href);
  return `<a class="row srow${o.leg ? " lg-" + o.leg : ""}" href="${esc(o.href)}"${o.focus ? ` data-focus="${o.focus}"` : ""}${ext ? "" : ' data-dir="push"'} style="--inset:68px">
    <span class="qt${p ? " ph" : ""}"${p ? bg(o.photo, "sm") : ""}>${p ? "" : ic(icon)}</span>
    <span class="tx"><b>${hl(o.title, q)}</b><span>${hl(o.sub, q)}</span></span>${ext ? ic("ext", "ic chev") : ic("right", "ic chev")}</a>`;
}
function recentQs() { try { return JSON.parse(localStorage.getItem("recentQ") || "[]"); } catch (_) { return []; } }
function rememberQ(q) { q = q.trim(); if (!q) return; try { localStorage.setItem("recentQ", JSON.stringify([q, ...recentQs().filter((x) => x !== q)].slice(0, 6))); } catch (_) {} }
function searchResults(q) {
  if (!q.trim()) {
    const rec = recentQs();
    // generic words + a few places from the (encrypted) trip itself, so the public code names nothing
    const places = [...new Set(D.days.map((d) => (d.place || "").split(" / ")[0]).filter(Boolean))].slice(1, 4);
    const sug = tripState() === "during" ? ["Today", "Tomorrow", "Train", "Hotel", "To book"] : ["Train", "Hotel", "To book", ...places];
    return (rec.length ? `<section class="sec"><div class="sec-h"><h2>Recent</h2></div><div class="sugg">${rec.map((x) => `<button data-act="q" data-v="${esc(x)}">${ic("search")}${esc(x)}</button>`).join("")}</div></section>` : "")
      + `<section class="sec"><div class="sec-h"><h2>Try</h2></div><div class="sugg">${sug.map((x) => `<button data-act="q" data-v="${esc(x)}">${esc(x)}</button>`).join("")}</div>
      <p class="foot" style="margin:14px 2px 0">Search any place, day, ticket, hotel, café or phrase. Dates work too: “26 dec”, “friday”, “tomorrow”.</p></section>`;
  }
  const hits = runSearch(q);
  if (!hits.length) return `<div class="empty"><span class="big-ic">${ic("search")}</span><h2>No matches</h2><p>Nothing for “${esc(q.trim())}”. Try a place, a date like “26 dec”, or a word like “train”.</p></div>`;
  return `<p class="foot" style="margin:2px 22px 0">${hits.length} result${hits.length === 1 ? "" : "s"}</p>` + GROUPS.map(([type, name]) => {
    const g = hits.filter((o) => o.type === type);
    if (!g.length) return "";
    const shown = g.slice(0, 8);
    return `<section class="sec"><div class="sec-h"><h2>${name}</h2><span>${g.length}</span></div><div class="list">${shown.map((o) => sRow(o, q)).join("")}</div>
      ${g.length > shown.length ? `<p class="foot">+${g.length - shown.length} more · add a word to narrow it down</p>` : ""}</section>`;
  }).join("");
}
function viewSearch() {
  return `<div class="sbar"><label class="sfield">${ic("search")}<input id="q" type="search" placeholder="Search" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Search the trip"><button type="button" class="sclear" data-act="clearq" aria-label="Clear" hidden>${ic("close")}</button></label>
    <button type="button" class="scancel" data-act="cancelsearch">Cancel</button></div><div class="sres" id="sres">${searchResults("")}</div>`;
}
function wireSearch(el) {
  const inp = el.querySelector("#q"), out = el.querySelector("#sres"), clr = el.querySelector(".sclear");
  let t = 0;
  const draw = () => { out.innerHTML = searchResults(inp.value); clr.hidden = !inp.value; hydrate(out); };
  inp.addEventListener("input", () => { clearTimeout(t); t = setTimeout(draw, 70); });
  inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { inp.blur(); rememberQ(inp.value); } });
  el._draw = draw;
}
function openSearch() {  // runs inside the tap, so iOS lets the keyboard open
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
function tabOf(r) { return { home: "days", day: "days", tickets: "tickets", ticket: "tickets", who: "tickets", bookings: "tickets", cafes: "cafes", cafe: "cafes", info: "info", hotel: "info", say: "info", search: "" }[r.name] ?? "days"; }
function viewFor(r) {
  return r.name === "day" ? viewDay(r.a) : r.name === "ticket" ? viewTicket(r.a) : r.name === "who" ? viewWho() : r.name === "tickets" ? viewTickets()
    : r.name === "bookings" ? viewTickets() : r.name === "cafes" ? viewCafes() : r.name === "info" ? viewInfo(r.a)
    : r.name === "cafe" ? viewCafe(r.a, r.b) : r.name === "hotel" ? viewHotel(r.a)
    : r.name === "say" ? viewSay(r.a, r.b) : r.name === "search" ? viewSearch() : viewHome();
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
    $("#tabs").hidden = r.name === "say" || r.name === "search";
    if (r.name !== "say" && window.speechSynthesis && speechSynthesis.speaking) speechSynthesis.cancel();  // leaving a phrase stops it
    $("#sbtn").hidden = r.name === "say" || r.name === "search";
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
  const codes = el.querySelector(".codes"), dots = [...el.querySelectorAll(".dots i")];
  if (codes && dots.length) codes.addEventListener("scroll", () => {
    const step = codes.firstElementChild.offsetWidth + 12;
    const i = Math.min(dots.length - 1, Math.max(0, Math.round(codes.scrollLeft / step)));
    dots.forEach((d, k) => d.classList.toggle("on", k === i));
  }, { passive: true });
}
function markSchedule(el, d) {
  if (!d || d.date !== todayIso()) return;
  const now = new Date(), n = now.getHours() * 60 + now.getMinutes(); let marked = false;
  el.querySelectorAll(".sched li").forEach((li) => {
    li.classList.remove("is-next", "is-done");
    const m = mins(li.dataset.t); if (m == null) return;
    if (m + 20 < n) li.classList.add("is-done"); else if (!marked) { li.classList.add("is-next"); marked = true; }
  });
}

/* ---------- interactions ---------- */
document.addEventListener("click", (e) => {
  if (e.target.closest("#sbtn")) { e.preventDefault(); openSearch(); return; }
  const sr = e.target.closest(".srow");
  if (sr) { const inp = cur && cur.el.querySelector("#q"); if (inp) rememberQ(inp.value); if (sr.dataset.focus) focusItem = sr.dataset.focus; }
  const a = e.target.closest("a[href^='#']");
  const tab = a && a.closest("#tabs") ? a : null;
  if (tab) { e.preventDefault(); tabGo(tab); return; }
  // Back returns to the screen you drilled in from (even after paging through days), else to the section's top
  if (a && a.hasAttribute("data-back") && backStack.length) { e.preventDefault(); navDir = "pop"; go(backStack[backStack.length - 1]); return; }
  if (a) {
    const r = route(), to = a.getAttribute("href");
    navDir = a.dataset.dir || (to.startsWith("#/day/") && r.name !== "day" ? "push" : /^#\/(ticket|cafe|hotel)\//.test(to) ? "push"
      : (r.name === "day" || r.name === "ticket" || r.name === "say") && !to.startsWith("#/day/") && !to.startsWith("#/ticket/") ? (a.closest(".tabs") ? "tab" : "pop") : "tab");
    if (to === "#/who" && r.name !== "who") whoBack = keyNow();
    if (to.startsWith("#/ticket/") && r.name === "day") { e.preventDefault(); location.hash = to + "?from=day"; }
    return;
  }
  const b = e.target.closest("[data-act]");
  if (!b) return;
  if (b.dataset.act === "import") pickPack();
  if (b.dataset.act === "appupdate") applyUpdate(b);
  if (b.dataset.act === "speak") speak(b);
  if (b.dataset.act === "replacepack") confirmBox({
    title: "Replace ticket pack?", text: "The tickets on this phone will be removed. You can then import a new ticket pack.",
    ok: "Replace", destructive: true, onOk: clearTickets,
  });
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
  if (pg.busy || route().name !== "day" || !cur || e.touches.length !== 1 || e.target.closest(".hs,.codes")) return;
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
  if (!today || (r.name !== "home" && !(r.name === "day" && r.a === today.id))) return;
  const el = cur.el, card = el.querySelector(".next"), nx = nextItem(today);
  if (card && nx) card.outerHTML = nextCard(today, nx, r.name === "day");
  else if (card && !nx) card.remove();
  else if (!card && nx) { screens.delete(keyNow()); el.remove(); cur = null; return render(); }  // first item came into range
  if (r.name === "day") markSchedule(el, today);
}
setInterval(refreshNow, 60000);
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
  ticketUrls.forEach((u) => URL.revokeObjectURL(u)); ticketUrls = [];
  T = null; byTicket.clear(); INDEX = null;
  invalidate(); navDir = "none"; go("#/tickets");
  toast("Ticket pack removed from this phone");
}

/* ---------- ticket pack import ---------- */
function pickPack() {
  const inp = document.createElement("input");
  inp.type = "file";
  inp.onchange = async () => {
    const f = inp.files && inp.files[0];
    if (!f) return;
    try {
      const buf = await f.arrayBuffer();
      const pack = await unseal(buf);
      if (!pack || !Array.isArray(pack.tickets)) throw new Error("not a pack");
      await kv("put", "pack", buf);
      try { await navigator.storage?.persist?.(); } catch (_) {}
      await setTickets(pack);
      toast(`${pack.tickets.length} tickets saved on this phone`);
      invalidate(); render();
      if (who === null && people().length) { whoBack = keyNow(); navDir = "push"; go("#/who"); }
    } catch (err) {
      toast("That file isn't this trip's ticket pack");
    }
  };
  inp.click();
}
const blobUrl = async (dataUri) => URL.createObjectURL(await (await fetch(dataUri)).blob());
let ticketUrls = [];
async function setTickets(pack) {
  ticketUrls.forEach((u) => URL.revokeObjectURL(u)); ticketUrls = [];
  for (const t of pack.tickets) {
    t.codes = await Promise.all(t.codes.map(async (c) => ({ ...c, img: await blobUrl(c.img) })));
    t.pages = await Promise.all(t.pages.map(blobUrl));
    t.codes.forEach((c) => ticketUrls.push(c.img)); ticketUrls.push(...t.pages);
  }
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
  D.tickets.forEach((t) => stubs.set(t.id, t));
  try { await migrateStore(); } catch (_) {}
  try { const buf = await kv("get", "pack"); if (buf) await setTickets(await unseal(buf)); } catch (_) {}
  const bootMark = app.querySelector(".boot"); if (bootMark) bootMark.remove();
  $("#tabs").hidden = false;
  $("#sbtn").hidden = false;
  if (!location.hash && tripState() === "during") { const t = byDay.get(todayIso().replace(/-/g, "")); if (t) history.replaceState(null, "", "#/day/" + t.id); }
  render();
  setTimeout(preloadPhotos, 900);
  setTimeout(prebuild, 500);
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

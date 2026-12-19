/* ============================================================
   Anusheh Mahmood, portfolio
   Images come from her Wix media library and her Behance projects.
   ============================================================ */

const WIX = "https://static.wixstatic.com/media/";
const img = (id, w = 700, h = w) => `${WIX}${id}/v1/fill/w_${w},h_${h},al_c,q_85/${id}`;
const full = (id) => `${WIX}${id}/v1/fit/w_1600,h_1600,q_90/${id}`;
const BE = (size, f) => `https://mir-s3-cdn-cf.behance.net/project_modules/${size}/${f}`;

/* a Wix piece: one image */
const wix = (id, t, c, tag, size) => ({ t, c, tag, size, thumb: (w, h) => img(id, w, h), imgs: [full(id)] });
/* a Behance project: several images, a cover, and a link back */
const be = (t, c, tag, size, link, files) => {
  const imgs = files.map(([s, f]) => BE(s, f));
  return { t, c, tag, size, link, thumb: () => imgs[0], imgs };
};

/* a project whose images live in this site's assets folder */
const local = (t, c, tag, size, files, cover, link) => ({ t, c, tag, size, link, imgs: files, thumb: () => cover || files[0] });
const VIE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 18, 19, 21, 22].map((n) => `assets/vie/p${String(n).padStart(2, "0")}.jpg`);

/* ---------- the work ---------- */
// covers that differ from a project's first page
const COVER = { "Mushaira": BE("max_1200_webp", "014d4e173919553.6498ed79298b3.jpg") };
const WORK = [
  be("Mushaira & Sukhan, NCA Literary Society", "design", "Event identity", "wide",
    "https://www.behance.net/gallery/173919553/Mushaira-Event-and-Literary-Society",
    [["1400_webp", "51fa42173919553.6498ed79280a8.jpg"], ["1400_webp", "f5c6c9173919553.6498ed792cf69.png"], ["1400_webp", "ad22c7173919553.6498ed7928d74.png"], ["1400_webp", "384a87173919553.6498ed792dbae.png"], ["1400_webp", "957691173919553.6498ed792a71a.png"], ["1400_webp", "d5475c173919553.6498ed792f661.png"], ["1400_webp", "057a49173919553.6498ed792c07e.png"], ["1400_webp", "52cdcf173919553.6498ed792e9e9.png"], ["max_1200_webp", "014d4e173919553.6498ed79298b3.jpg"], ["1400_webp", "2f0df0173919553.6498ed792b381.png"], ["1400_webp", "7c6ac2173919553.6498ed79cca3a.jpg"], ["1400_webp", "101ed9173919553.6498ed79cda6d.jpg"], ["1400_webp", "44363f173919553.665c5982ba36d.jpg"], ["1400_webp", "423121173919553.665c5982b9ab7.jpg"], ["1400_webp", "35f64f173919553.665c59839413f.jpg"], ["1400_webp", "cc0f41173919553.665c59840c268.jpg"], ["1400_webp", "fe6991173919553.665c59847a6d7.jpg"]]),
  be("Beyond Where It Blooms", "photo", "Photoshoot", "wide",
    "https://www.behance.net/gallery/200060229/Beyond-Where-It-Blooms",
    [["max_1200_webp", "7a3e70200060229.6665db770622d.png"], ["1400_webp", "0540c3200060229.665c5c13eb140.jpg"], ["1400_webp", "ae1cc2200060229.665c5c13ea6ad.jpg"]]),
  local("VIE: A Life in Motion", "design", "Brand identity", "wide", VIE, "assets/vie/p07.jpg"),
  local("Dastak: NCA LitFest 2024", "design", "Festival campaign", null, ["assets/dastak/map.jpg", "assets/dastak/prologue.jpg", "assets/dastak/card.jpg"], "assets/dastak/map.jpg"),
  be("Urdu Poetry by Fahmida Riaz", "type", "Typography", "wide",
    "https://www.behance.net/gallery/204628711/Urdu-Poetry-By-Fehmida-Riaz",
    [["1400_webp", "fca508204628711.66abf4491fd7f.jpg"], ["1400_webp", "4910be204628711.66abf44920a3b.jpg"], ["1400_webp", "6d184e204628711.66abf44920554.jpg"]]),
  wix("04b090_5ddab92d9776459799d850a32051dd4c~mv2.jpg", "Literary Society Posters", "design", "Poster series"),
  { ...be("Sehat Kahani Poster Campaign", "design", "Campaign", "tall",
    "https://www.behance.net/gallery/200063005/Sehat-Kahani",
    [["1400_webp", "6a3bcc200063005.665c697f64278.jpg"], ["1400_webp", "ec3d7b200063005.665c697f62b42.jpg"], ["1400_webp", "5f7f03200063005.665c697f64f58.jpg"], ["1400_webp", "532117200063005.665c697f63876.jpg"], ["1400_webp", "370bc2200063005.665c697f64a15.jpg"], ["1400_webp", "9609a5200063005.665c697f63da3.jpg"], ["1400_webp", "580aef200063005.665c697f63092.jpg"], ["1400_webp", "0704a0200063005.665c698051b99.png"], ["1400_webp", "61e1e7200063005.665c6980d16b3.png"], ["1400_webp", "4facd9200063005.665c6980d1f5f.png"]]),
    bg: "#ffffff", cover: full("04b090_c77f67422e734d11a30776870fd84cfd~mv2.png") },
  local("Pixel Art: ChaiTones", "design", "NFT series", null, [1, 2, 3, 4, 5].map((n) => `assets/chaitones/${n}.jpg`), null,
    "https://www.behance.net/gallery/200062351/Pixel-Art-ChaiTones"),
  be("Relics of the Past", "photo", "Photo series", "tall",
    "https://www.behance.net/gallery/200060679/Relics-Of-The-Past",
    [["1400_webp", "94d9a5200060679.665c5e30689ec.jpg"], ["1400_webp", "c35b8e200060679.665c5e2f389e6.jpg"], ["1400_webp", "332a66200060679.665c5e3069229.jpg"], ["1400_webp", "3a90ff200060679.665c5e2fad560.jpg"]]),
  { ...wix("04b090_c23ff8c9f8c14da19092f931d6b88c4d~mv2.jpg", "Figments of Reality", "design", "Book design"),
    link: "https://www.behance.net/gallery/173707671/Figments-of-Reality-(Book-Design)",
    cover: full("04b090_c23ff8c9f8c14da19092f931d6b88c4d~mv2.jpg"),
    imgs: [BE("1400", "944a68173707671.6494811a4ef31.jpg"), full("04b090_c23ff8c9f8c14da19092f931d6b88c4d~mv2.jpg")] },
  { ...be("Typeface: Spaces", "type", "Typeface", null,
    "https://www.behance.net/gallery/200608065/Typeface-Spaces", [["fs", "a8acd1200608065.6665a295509ae.jpg"]]),
    bg: "#ffffff", cover: BE("disp", "a8acd1200608065.6665a295509ae.jpg") },
  wix("04b090_e461b100d2f3440c82804590702dbd62~mv2.jpg", "Anti-Corruption Poster for NAB", "design", "Poster"),
  be("Wilde Ghalib: Urdu & English Poetry Mural", "type", "Mural", "wide",
    "https://www.behance.net/gallery/200603571/Urdu-and-English-Poetry-Mural-Wilde-Ghalib",
    [["disp_webp", "7ac238200603571.6665d7ce38ab5.png"], ["disp_webp", "c36f18200603571.6665d7ce38679.png"], ["1400_webp", "6f622b200603571.6665d7ced9f43.jpg"], ["1400_webp", "ef3faa200603571.6665d7ced9044.jpg"], ["1400_webp", "d8597f200603571.6665d7ced9810.jpg"]]),
  wix("04b090_f272144ec5274ffeb58b4d9b1d0c4ee8~mv2.jpg", "Self Portrait", "photo", "Photography"),
  local("Festival Design: Qissa Khwani", "design", "Identity", "tall", [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `assets/qissa/${n}.jpg`), null,
    "https://www.behance.net/gallery/173698665/Storytelling-Festival-(Qissa-Khwani-Festival)"),
  be("Between the Blacks and Whites", "photo", "Photo series", "tall",
    "https://www.behance.net/gallery/200058837/Between-The-Blacks-And-Whites",
    [["1400_webp", "a02242200058837.665c5513d69f0.jpeg"], ["1400_webp", "1a6131200058837.665c5513d6eac.jpeg"], ["1400_webp", "155788200058837.665c5513d6496.jpeg"], ["1400_webp", "a98fa9200058837.665c5513d7b39.jpeg"], ["max_1200_webp", "51cf9c200058837.665c5513d7491.jpeg"], ["1400_webp", "b31dc2200058837.665c551557baa.jpg"], ["1400_webp", "a926b8200058837.665c55155732e.jpeg"], ["1400_webp", "60d3c9200058837.665c551558375.jpeg"], ["1400_webp", "046cf5200058837.665c5515588e1.jpeg"]]),
  wix("04b090_1ad20cfa531b43869e7ecbd5a90c93c8~mv2.jpg", "Charles Simic: The Evening, Reimagined", "type", "Book design", "wide"),
  wix("04b090_27e4728f1c2f432f875bee4f7c24c2c6~mv2.jpg", "The Light That Lingers", "photo", "Photography"),
  wix("04b090_099aa1ac52ae4cbbb9717b6933006494~mv2.png", "Album Art", "design", "Cover art"),
  wix("04b090_1c2cc0d06a5044158fa2c56569797eb7~mv2.jpg", "Blown Out Too Soon", "type", "Visual poetry"),
  wix("04b090_b4e95443782143359786d5199fdfec5c~mv2.jpg", "Product Photography", "photo", "Studio"),
  wix("04b090_648740da09c341c7ba22b9a6316f25ab~mv2.jpg", "Relighting of a Painting", "photo", "Photography"),
  wix("04b090_dbe93d0d08554c1293c23bba4df54116~mv2.jpg", "The Shy Shadow", "photo", "Photography"),
];
const AR = {
  "Beyond Where": 1027 / 635, "Urdu Poetry": 1400 / 1041, "Relics": 2 / 3, "Wilde": 525 / 292, "Between": 1400 / 2488,
  "Sehat": 1131 / 1600, "Typeface": 3 / 4, "Pixel": 1, "Charles": 1600 / 1113, "Blown": 1066 / 1600, "Figments": 1, "Product": 646 / 869,
  "The Light": 1317 / 878, "Festival": 1131 / 1600, "Relighting": 1600 / 1067, "Anti-Corruption": 3 / 4,
  "The Shy": 1204 / 1600, "Self": 1600 / 1120, "Literary": 1573 / 1600, "Album": 2,
};
const ratio = (w) => +(AR[Object.keys(AR).find((k) => w.t.startsWith(k))] || 1).toFixed(4);
// the whole picture, uncropped, at a size that suits a small box
const whole = (w) => (w.cover || w.imgs[0]).replace("/v1/fit/w_1600,h_1600,q_90/", "/v1/fit/w_800,h_800,q_88/");
const TAGHUE = { design: "t-saffron", photo: "t-lilac", type: "t-rose" };
const images = WORK;

/* ---------- the board (hero) ---------- */
const W = (k) => images.find((w) => w.t.startsWith(k));
const imgTile = (w, ix) =>
  `<button class="tile img" data-ix="${images.indexOf(w)}" style="--ar:${ratio(w)}${w.bg ? `;background:${w.bg}` : ""}" aria-label="Open ${w.t}">
     <img src="${whole(w)}" alt="${w.t}" loading="${ix < 3 ? "eager" : "lazy"}">
     <span class="cap"><span class="tag ${TAGHUE[w.c]}">${w.tag}</span><b>${w.t}</b></span>
   </button>`;
const wordTile = (word, hue, sub) =>
  `<a href="#work" class="tile word ${hue}"><span class="big">${word}</span><span class="sub">${sub}</span></a>`;

const ROWS = [
  [
    imgTile(W("Literary"), 0),
    wordTile("WRITER", "c-lilac", "Scripts · Poems · Copy"),
    `<a href="#work" class="tile badge c-brick"><span class="stamp"><img src="${W("Self").thumb(300, 300)}" alt=""></span><span class="cap"><b>Self Portrait</b></span></a>`,
    imgTile(W("Relics"), 1),
    `<a href="#thesis" class="tile urdu c-saffron"><span class="sub">Thesis · 2025</span><span class="nastaliq" lang="ur" dir="rtl">شہر و شاعری</span></a>`,
    imgTile(W("Urdu Poetry")),
  ],
  [
    `<a href="#contact" class="tile stack c-saffron"><span class="big">Write.<br>Design.<br><em>Frame.</em></span><span class="sub">Writer, designer, photographer · Lahore</span></a>`,
    imgTile(W("Sehat")),
    wordTile("DESIGNER", "c-rose", "Posters · Identity · Type"),
    imgTile(W("Wilde")),
    `<a href="#timeline" class="tile stack c-indigo"><span class="big">Science, <em>on stage.</em></span><span class="sub">New · Science Fuse · 2026</span></a>`,
    imgTile(W("Festival")),
    imgTile(W("Figments")),
  ],
  [
    imgTile(W("Charles")),
    `<a href="#verses" class="tile verse c-ink"><q>Witness these streets walking on waves</q><span class="sub">Roads I Roam · Wandering Verses</span></a>`,
    wordTile("PHOTOGRAPHER", "c-green", "Portraits · Light · Shadow"),
    imgTile(W("Between")),
    `<a href="#films" class="tile badge c-lilac"><span class="stamp"><img src="https://i.ytimg.com/vi/8lgjaHKrFN0/hqdefault.jpg" alt=""></span><span class="cap"><b>Arey Wah</b></span></a>`,
    imgTile(W("The Light")),
    imgTile(W("Blown")),
  ],
];

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const rows = [...document.querySelectorAll(".board .row")];

rows.forEach((row, r) => {
  const track = row.querySelector(".track");
  track.innerHTML = ROWS[r].join("") + ROWS[r].join(""); // doubled for a seamless loop
  [...track.children].slice(ROWS[r].length).forEach((el) => el.setAttribute("aria-hidden", "true"));
  [...track.children].slice(ROWS[r].length).forEach((el) => el.setAttribute("tabindex", "-1"));
  row._x = r === 1 ? -200 : 0;
  row._speed = +row.dataset.speed; // px per second
  row._dir = row.classList.contains("reverse") ? 1 : -1;
  row._hover = 0;
  row.addEventListener("mouseenter", () => (row._hover = 1));
  row.addEventListener("mouseleave", () => (row._hover = 0));
});

// Scrolling nudges the board, like a hand pushing paper across a desk.
let boost = 0, lastY = scrollY;
addEventListener("scroll", () => {
  boost += Math.abs(scrollY - lastY) * 0.9;
  lastY = scrollY;
}, { passive: true });

let last = performance.now();
function tick(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  boost *= 0.92;
  for (const row of rows) {
    const track = row.firstElementChild;
    const half = track.scrollWidth / 2;
    const slow = row._hover ? 0.15 : 1;
    row._x += row._dir * (row._speed * slow + boost) * dt;
    if (row._x <= -half) row._x += half;
    if (row._x > 0) row._x -= half;
    track.style.transform = `translate3d(${row._x}px,0,0)`;
  }
  requestAnimationFrame(tick);
}
if (!reduce) requestAnimationFrame(tick);

/* ---------- work: featured projects + archive folders ---------- */
// The Behance projects lead; everything else lives in folders by kind.
const FEATURED = ["Urdu Poetry", "Wilde Ghalib", "Dastak", "Mushaira", "Relics", "Between", "VIE"];
for (const w of WORK) for (const k in COVER) if (w.t.startsWith(k)) w.thumb = () => COVER[k];
const featured = FEATURED.map((k) => images.findIndex((w) => w.t.startsWith(k)));
// Pictures shown on each card, uncropped: [image number, width / height]. Phones show only the first.
const FEAT_SET = {
  "Urdu Poetry": [[0, 1.345]], "Wilde Ghalib": [[0, 1.798]], "Dastak": [[0, 1]],
  "Mushaira": [[8, 0.667], [1, 1]], "Relics": [[0, 0.667], [1, 0.667]], "Between": [[4, 0.875], [1, 0.563]], "VIE": [[6, 1.776]],
};
const FEAT_HUE = ["c-saffron", "c-rose", "c-brick", "c-green", "c-lilac", "c-rose", "c-indigo"];
document.getElementById("featured").innerHTML = featured.map((ix, k) => {
  const w = images[ix], set = FEAT_SET[FEATURED[k]];
  const sum = set.reduce((n, [, r]) => n + r, 0);
  return `<button class="feat reveal ${k % 3 === 0 ? "big" : ""} ${k === 3 ? "rev" : ""}" data-ix="${ix}" style="--fr:${sum.toFixed(3)};--first:${set[0][1]}" aria-label="Open ${w.t}">
      <span class="feat-img"><span class="feat-set">${set.map(([n, r], x) => `<span style="flex-grow:${r * 10}"><img src="${w.imgs[n]}" alt="${x ? "" : w.t}" loading="lazy"></span>`).join("")}</span></span>
      <span class="feat-info ${FEAT_HUE[k]}">
        <span class="feat-num">${String(k + 1).padStart(2, "0")} / ${String(FEATURED.length).padStart(2, "0")}</span>
        <span class="feat-title">${w.t}</span>
        <span class="feat-meta">${w.tag} · ${w.imgs.length} ${w.imgs.length > 1 ? "images" : "image"}${w.link ? " · Behance" : ""}</span>
      </span>
    </button>`;
}).join("");

const FOLDERS = [
  { c: "design", name: "Design", hue: "c-saffron", note: "Posters, campaigns, identity" },
  { c: "photo", name: "Photography", hue: "c-lilac", note: "Portraits, light, still life" },
  { c: "type", name: "Lettering", hue: "c-rose", note: "Typefaces, books & visual poetry" },
];
const inFolder = (c) => images.map((w, i) => i).filter((i) => images[i].c === c && !featured.includes(i) && !images[i].hidden);
document.getElementById("folders").innerHTML = FOLDERS.map((f) => {
  const items = inFolder(f.c);
  const peek = items.slice(0, 3).map((i, k) => `<img class="peek p${k}" src="${whole(images[i])}"${images[i].bg ? ` style="background:${images[i].bg}"` : ""} alt="" loading="lazy">`).join("");
  return `<button class="folder ${f.hue} reveal" data-folder="${f.c}" aria-expanded="false">
      <span class="folder-tab"></span>
      <span class="folder-peeks">${peek}</span>
      <span class="folder-name">${f.name}</span>
      <span class="folder-meta">${items.length} pieces · ${f.note}</span>
    </button>`;
}).join("");

const grid = document.getElementById("grid");
const drawer = document.getElementById("drawer");
let openFolder = null;
function showFolder(c) {
  const btns = document.querySelectorAll(".folder");
  if (openFolder === c) { closeFolder(); return; }
  openFolder = c;
  btns.forEach((b) => { const on = b.dataset.folder === c; b.classList.toggle("is-open", on); b.setAttribute("aria-expanded", on); });
  const f = FOLDERS.find((x) => x.c === c);
  document.getElementById("drawer-title").textContent = f.name;
  grid.innerHTML = inFolder(c).map((i, n) => {
    const w = images[i];
    return `<button class="card" data-ix="${i}" style="--ar:${ratio(w)}${w.bg ? `;background:${w.bg}` : ""}" aria-label="Open ${w.t}">
        <img src="${whole(w)}" alt="${w.t}" loading="lazy">
        <span class="num">${String(n + 1).padStart(2, "0")}</span>
        <span class="cap"><span class="tag ${TAGHUE[w.c]}">${w.tag}</span><b>${w.t}</b></span>
      </button>`;
  }).join("");
  drawer.hidden = false;
  drawer.className = "drawer " + f.hue.replace("c-", "d-");
  grid.querySelectorAll(".card").forEach((card, i) => {
    card.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 400, delay: i * 35, easing: "ease-out", fill: "backwards",
    });
  });
  drawer.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
function closeFolder() {
  openFolder = null;
  drawer.hidden = true;
  document.querySelectorAll(".folder").forEach((b) => { b.classList.remove("is-open"); b.setAttribute("aria-expanded", "false"); });
}
document.getElementById("folders").addEventListener("click", (e) => {
  const b = e.target.closest(".folder");
  if (b) showFolder(b.dataset.folder);
});
document.getElementById("drawer-close").addEventListener("click", closeFolder);

/* ---------- lightbox ---------- */
// Steps through every image of a project, then on to the next piece.
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbFig = lb.querySelector("figure");
const lbStage = lb.querySelector(".lb-stage");
const lbStrip = document.getElementById("lb-strip");
lbStrip.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (b) { e.stopPropagation(); show(cur, +b.dataset.k); } });
let cur = 0, sub = 0, token = 0;
const loaded = new Set();
function preload(src) {
  if (loaded.has(src)) return;
  const im = new Image();
  im.onload = () => loaded.add(src);
  im.src = src;
}
let shown = null; // the project on screen
// small strip pictures; falls back to the full file if Behance has no small one
const mini = (u) => u.replace("/v1/fit/w_1600,h_1600,q_90/", "/v1/fit/w_200,h_200,q_80/").replace(/project_modules\/[a-z0-9_]+\//, "project_modules/disp/");
async function show(i, j) {
  cur = (i + images.length) % images.length;
  const w = images[cur];
  sub = j < 0 ? w.imgs.length - 1 : j;
  const src = w.imgs[sub];
  const mine = ++token;
  const same = shown === w && lb.open;
  shown = w;

  if (!same) {
    // a different piece: clear the old picture at once so it never lingers
    lbStage.querySelectorAll(".lb-ghost").forEach((g) => g.remove());
    lbImg.removeAttribute("src");
    lbFig.classList.remove("tall");
    lbFig.classList.add("blank");
    lbStrip.innerHTML = w.imgs.length > 1 ? w.imgs.map((u, k) => `<button data-k="${k}" aria-label="Image ${k + 1}"><img src="${mini(u)}"${w.bg ? ` style="background:${w.bg}"` : ""} onerror="this.onerror=null;this.src='${u}'" alt="" loading="lazy" decoding="async"></button>`).join("") : "";
    lbStrip.scrollLeft = 0;
  }
  lbStrip.querySelectorAll("button").forEach((b, k) => b.classList.toggle("on", k === sub));
  document.getElementById("lb-title").textContent = w.t;
  document.getElementById("lb-count").textContent = w.imgs.length > 1 ? `${sub + 1} / ${w.imgs.length}` : "";
  const tag = document.getElementById("lb-tag");
  tag.className = "tag " + TAGHUE[w.c];
  tag.textContent = w.tag;
  const link = document.getElementById("lb-link");
  link.hidden = !w.link;
  if (w.link) link.href = w.link;
  if (!lb.open) { lb.showModal(); dispatchEvent(new Event("viewer-open")); }
  const on = lbStrip.querySelector(".on");
  if (on) lbStrip.scrollTo({ left: on.offsetLeft - (lbStrip.clientWidth - on.offsetWidth) / 2, behavior: same && !reduce ? "smooth" : "auto" });

  // warm up the neighbours
  const nx = sub + 1 < w.imgs.length ? w.imgs[sub + 1] : images[(cur + 1) % images.length].imgs[0];
  preload(nx);

  // swap only once the next picture is fully decoded
  const slow = setTimeout(() => mine === token && lbFig.classList.add("loading"), 180);
  const im = new Image();
  im.src = src;
  try { await im.decode(); } catch { /* show whatever the browser can */ }
  clearTimeout(slow);
  if (mine !== token || !lb.open) return; // a newer click won
  loaded.add(src);
  if (same && lbImg.getAttribute("src")) {
    const ghost = lbImg.cloneNode();
    ghost.removeAttribute("id");
    ghost.className = "lb-ghost";
    if (!lbFig.classList.contains("tall")) {
      lbStage.append(ghost);
      const fade = ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: reduce ? 1 : 320, easing: "ease-out", fill: "forwards" });
      fade.onfinish = () => ghost.remove();
    }
  }
  lbFig.classList.toggle("tall", im.naturalHeight / im.naturalWidth > 1.9);
  lbStage.scrollTop = 0;
  lbImg.alt = w.t;
  lbImg.style.background = w.bg || "";
  lbImg.src = src;
  lbFig.classList.remove("loading", "blank");
  lbImg.animate([{ opacity: 0 }, { opacity: 1 }], { duration: reduce ? 1 : 320, easing: "ease-out" });
}
const next = () => (sub + 1 < images[cur].imgs.length ? show(cur, sub + 1) : show(cur + 1, 0));
const prev = () => (sub > 0 ? show(cur, sub - 1) : show(cur - 1, -1));
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-ix]");
  if (t) show(+t.dataset.ix, +(t.dataset.sub || 0));
});
// start fetching a piece's first image as soon as the pointer is over it
document.addEventListener("pointerover", (e) => {
  const t = e.target.closest("[data-ix]");
  if (t) preload(images[+t.dataset.ix].imgs[0]);
});
document.getElementById("lb-close").onclick = () => lb.close();
document.getElementById("lb-prev").onclick = prev;
document.getElementById("lb-next").onclick = next;
lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
lb.addEventListener("close", () => { if (lb.open) return; token++; shown = null; lbImg.removeAttribute("src"); });
addEventListener("keydown", (e) => {
  if (!lb.open) return;
  if (e.key === "ArrowRight") next();
  if (e.key === "ArrowLeft") prev();
});

/* ---------- thesis boards ---------- */
// The four presentation boards, shown whole. Tall images scroll inside the lightbox.
const BOARDS = [1, 2, 3, 4];
const panels = BOARDS.map((b) => `assets/thesis/board-${b}.jpg`);
const thesisItem = {
  t: "Shehr O Shayari: From Nasir Bagh to Pak Tea House", c: "design", tag: "Thesis", hidden: true,
  link: "https://www.behance.net/gallery/225937369/Shehr-O-Shayari-From-Nasir-Bagh-to-Pak-Tea-House",
  imgs: panels, thumb: () => panels[0],
};
images.push(thesisItem); // reachable from the lightbox, not shown in the archive
const tIx = images.length - 1;
document.getElementById("thesis-boards").innerHTML = panels.map((src, b) => `<button class="board-card" data-ix="${tIx}" data-sub="${b}" aria-label="Open thesis board ${b + 1}">
      <img src="${src}" alt="Shehr O Shayari, board ${b + 1}" loading="lazy">
      <span class="board-count">Board ${b + 1} of 4</span>
    </button>`).join("");

/* ---------- films: slideshow ---------- */
const FILMS = [
  {
    id: "8lgjaHKrFN0", title: "Arey Wah! <br>S1 · E1, Naya Chooza", short: "Arey Wah! S1 · E1", tag: "Comedy series", hue: "c-saffron",
    role: "Writing assistant &amp; designer",
    p: "Samar’s first day at Arey Wah should have been simple: show up, take notes, survive. A comedy drama set inside an ad agency.",
    links: [["Watch on YouTube", "https://www.youtube.com/watch?v=8lgjaHKrFN0&list=PLDSZQkkX2Bjo&index=8"], ["The whole season", "https://www.youtube.com/playlist?list=PLDSZQkkX2Bjo"]],
  },
  {
    id: "h1ZPGRcj5ks", title: "HONOR X8d, Pakistan launch", short: "HONOR X8d", tag: "Commercial", hue: "c-brick",
    role: "Designer",
    p: "The words and the visuals for HONOR’s X8d launch campaign in Pakistan.",
    links: [["Watch on YouTube", "https://www.youtube.com/watch?v=h1ZPGRcj5ks"]],
  },
  {
    id: "YxxTY5o4h7Q", title: "Art of Reinvention: Malcolm X", short: "Art of Reinvention", tag: "Short film · 2018", hue: "c-lilac",
    role: "Short film",
    p: "A short on Malcolm X and the art of reinventing yourself.",
    links: [["Watch on YouTube", "https://www.youtube.com/watch?v=YxxTY5o4h7Q"]],
  },
  {
    id: "sV1zMjGORFw", title: "Backup Your Thoughts", short: "Backup Your Thoughts", tag: "Short film · 2018", hue: "c-rose",
    role: "Short film",
    p: "An early short from her YouTube channel.",
    links: [["Watch on YouTube", "https://www.youtube.com/watch?v=sV1zMjGORFw"]],
  },
  {
    id: "M8YJldnbA34", title: "Imprisoned Relics", short: "Imprisoned Relics", tag: "Short film · 2024", hue: "c-green",
    role: "Short film",
    p: "A short film from 2024.",
    links: [["Watch on YouTube", "https://www.youtube.com/watch?v=M8YJldnbA34"]],
  },
];
const PLAY = `<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>`;
// maxres isn't made for every upload; fall back to hq when YouTube returns its 120px placeholder
const ytThumb = (img) => { if (img.naturalWidth <= 120 && !img.dataset.fb) { img.dataset.fb = 1; img.src = img.src.replace("maxresdefault", "hqdefault"); } };
window.ytThumb = ytThumb;

const reelTrack = document.getElementById("reel-track");
reelTrack.innerHTML = FILMS.map((f, i) => `
  <div class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${FILMS.length}" ${i ? 'aria-hidden="true"' : ""}>
    <button class="player" data-film="${i}" aria-label="Play ${f.short}">
      <img src="https://i.ytimg.com/vi/${f.id}/maxresdefault.jpg" alt="Still from ${f.short}" loading="${i ? "lazy" : "eager"}" onload="ytThumb(this)">
      <span class="play" aria-hidden="true">${PLAY}</span>
    </button>
    <div class="film-info">
      <span class="tag ${f.hue.replace("c-", "t-")}">${f.tag}</span>
      <h3>${f.title}</h3>
      <p class="role">${f.role}</p>
      <p>${f.p}</p>
      <div class="film-links">${f.links.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t} ↗</a>`).join("")}</div>
    </div>
  </div>`).join("");
document.getElementById("reel-dots").innerHTML = FILMS.map((f, i) => `<button class="reel-dot" data-go="${i}" aria-label="Show ${f.short}"></button>`).join("");
document.getElementById("film-list").innerHTML = FILMS.map((f, i) => `
  <button class="film-card ${f.hue}" data-go="${i}" aria-label="Show ${f.short}">
    <span class="fc-thumb"><img src="https://i.ytimg.com/vi/${f.id}/hqdefault.jpg" alt="" loading="lazy"><span class="fc-play" aria-hidden="true">${PLAY}</span></span>
    <span class="fc-num">${String(i + 1).padStart(2, "0")}</span><span class="fc-title">${f.short}</span><span class="fc-meta">${f.tag}</span>
  </button>`).join("");

const reel = document.getElementById("reel");
const bar = document.getElementById("reel-bar");
const SLIDE_MS = 7000;
let slide = 0, playing = false, hovering = false, elapsed = 0, lastT = performance.now(), inView = false;
new IntersectionObserver(([e]) => (inView = e.isIntersecting), { threshold: 0.4 }).observe(document.getElementById("reel"));
function goSlide(i) {
  // leaving a slide stops its video
  reelTrack.querySelectorAll(".slide")[slide].querySelector("iframe")?.remove();
  reelTrack.querySelectorAll(".slide")[slide].querySelector(".player")?.classList.remove("is-playing");
  slide = (i + FILMS.length) % FILMS.length;
  playing = false;
  elapsed = 0;
  reelTrack.style.transform = `translateX(${-100 * slide}%)`;
  reelTrack.querySelectorAll(".slide").forEach((el, k) => el.setAttribute("aria-hidden", k !== slide));
  document.querySelectorAll(".reel-dot").forEach((d, k) => d.classList.toggle("is-on", k === slide));
  document.querySelectorAll("#film-list .film-card").forEach((c, k) => c.classList.toggle("is-on", k === slide));
}
function reelTick(t) {
  const dt = t - lastT;
  lastT = t;
  if (!playing && !hovering && inView && !document.hidden && !reduce) {
    elapsed += dt;
    if (elapsed >= SLIDE_MS) goSlide(slide + 1);
  }
  bar.style.transform = `scaleX(${playing ? 1 : Math.min(1, elapsed / SLIDE_MS)})`;
  requestAnimationFrame(reelTick);
}
requestAnimationFrame(reelTick);
reel.addEventListener("mouseenter", () => (hovering = true));
reel.addEventListener("mouseleave", () => (hovering = false));
document.getElementById("reel-prev").onclick = () => goSlide(slide - 1);
document.getElementById("reel-next").onclick = () => goSlide(slide + 1);
document.addEventListener("click", (e) => {
  const go = e.target.closest("[data-go]");
  if (go && (go.closest("#reel") || go.closest("#film-list"))) {
    goSlide(+go.dataset.go);
    if (go.closest("#film-list")) reel.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  const p = e.target.closest(".player[data-film]");
  if (p && !p.querySelector("iframe")) {
    const f = FILMS[+p.dataset.film];
    playing = true;
    p.classList.add("is-playing");
    p.insertAdjacentHTML("beforeend", `<iframe src="https://www.youtube-nocookie.com/embed/${f.id}?autoplay=1&rel=0" title="${f.short}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`);
  }
});
// swipe on touch screens
let sx0 = null;
reel.addEventListener("touchstart", (e) => (sx0 = e.touches[0].clientX), { passive: true });
reel.addEventListener("touchend", (e) => {
  if (sx0 === null) return;
  const dx = e.changedTouches[0].clientX - sx0;
  if (Math.abs(dx) > 50) goSlide(slide + (dx < 0 ? 1 : -1));
  sx0 = null;
});
goSlide(0);

/* ---------- verses: a reader ---------- */
const SUB = "https://anusheh.substack.com/p/";
const HUES = ["var(--saffron)", "var(--lilac)", "var(--rose)", "var(--green)", "var(--brick)", "var(--indigo)"];
const fmtDate = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
const list = document.getElementById("poem-list");
const page = document.getElementById("poem-page");
list.innerHTML = POEMS.map((p, i) => `
  <li><button class="pl-item" data-i="${i}" style="--dot:${HUES[i % HUES.length]}">
    <span class="pl-num">${String(i + 1).padStart(2, "0")}</span>
    <span class="pl-title">${p.title}</span>
    <span class="pl-date">${p.date.slice(0, 4)}</span>
  </button></li>`).join("");

function openPoem(i, scroll) {
  const p = POEMS[i];
  list.querySelectorAll(".pl-item").forEach((b) => b.classList.toggle("is-on", +b.dataset.i === i));
  // letters and prose-poems get paragraph styling, verse keeps its line breaks
  const prose = p.blocks.some((b) => !b.x.includes("<br>") && b.x.length > 160);
  page.style.setProperty("--dot", HUES[i % HUES.length]);
  page.innerHTML = `
    <header class="pp-head">
      <span class="kicker">No. ${String(i + 1).padStart(2, "0")} · ${fmtDate(p.date)}</span>
      <h3>${p.title}</h3>
      ${p.sub ? `<p class="pp-sub">${p.sub}</p>` : ""}
    </header>
    <div class="pp-body ${prose ? "is-prose" : ""}">
      ${p.blocks.map((b) => (b.t === "blockquote" ? `<blockquote>${b.x}</blockquote>` : `<p>${b.x}</p>`)).join("")}
    </div>
    <footer class="pp-foot">
      <a class="pill-link" href="${SUB}${p.slug}" target="_blank" rel="noopener">Read it on Substack ↗</a>
      <span class="pp-nav">
        <button class="pp-btn" data-go="${i - 1}" ${i === 0 ? "disabled" : ""} aria-label="Previous poem">←</button>
        <button class="pp-btn" data-go="${i + 1}" ${i === POEMS.length - 1 ? "disabled" : ""} aria-label="Next poem">→</button>
      </span>
    </footer>`;
  page.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 450, easing: "cubic-bezier(.2,.8,.2,1)" });
  if (scroll) page.scrollIntoView({ behavior: "smooth", block: "start" });
}
list.addEventListener("click", (e) => {
  const b = e.target.closest(".pl-item");
  if (b) openPoem(+b.dataset.i, matchMedia("(max-width: 860px)").matches);
});
page.addEventListener("click", (e) => {
  const b = e.target.closest("[data-go]");
  if (b) openPoem(+b.dataset.go, page.getBoundingClientRect().top < 0);
});
// Open on the poem that shares the thesis's spirit.
openPoem(Math.max(0, POEMS.findIndex((p) => p.title.startsWith("The City Speaks"))), false);

/* ---------- path ---------- */
const JOBS = [
  {
    y: "2026", role: "Science Communicator", org: "Science Fuse", place: "Pakistan", hue: "var(--indigo)", on: "var(--paper)", isNew: true,
    p: "What started as an experiment to learn about the workings of the world led me to witness the sparkle appear in the eyes of children as they saw science come to life, from the stage of Byte Festival 2026 and Kitabi Pulao Mela, to the monthly workshops for patients of Indus Hospital, to the science booth of the 99th Learning Festival. All to teach children the joys of curiosity, one experiment at a time.",
  },
  {
    y: "2025 to now", role: "Writing Assistant & Designer", org: "iDcreations (Arey Wah)", place: "Lahore", hue: "var(--saffron)",
    p: "An agency known for creative ads like the Kenwood series and Kingtox ads, thought-provoking films and children's series. When we're not discussing old Urdu classics in the name of research, we're brainstorming ideas and putting them together to make content that matters.",
  },
  {
    y: "2024", role: "Design Intern", org: "CutShut Studio", place: "Lahore", hue: "var(--rose)",
    p: "Worked on Runway and Midjourney to visualise ideas from script to execution, which put her writing to the test with curated prompts and out-of-the-box ideas.",
  },
  {
    y: "2023 to 25", role: "Co-Director", org: "Sukhan, NCA's Literary Society", place: "NCA, Lahore", hue: "var(--brick)", on: "var(--paper)",
    p: "Put together literary sittings on a range of writers and topics, and ran the society's initiatives from its visual branding to annual events like the Mushaira, building a community for poets and literary enthusiasts.",
  },
  {
    y: "2023", role: "Video Production Intern", org: "Incision Films", place: "Islamabad", hue: "var(--green)", on: "var(--paper)",
    p: "Research, script writing and shoots for videos on social causes: climate change, harassment of women in workplaces, and road kill.",
  },
  {
    y: "2021 to now", role: "Freelance", org: "Design, video, copy & courses", place: "Remote", hue: "var(--paper)",
    p: "Short projects across branding, posters, video editing and copywriting, plus several international e-learning courses built in Articulate Storyline 360.",
  },
];
document.getElementById("jobs").innerHTML = JOBS.map((j, i) => `
  <li class="job reveal" style="--hue:${j.hue};--on:${j.on || "var(--ink)"}">
    <button class="job-head" aria-expanded="false" aria-controls="job-${i}">
      <span class="job-year">${j.y}</span>
      <span class="job-role">${j.role}${j.isNew ? '<span class="job-new">NEW</span>' : ""}<small>${j.org}</small></span>
      <span class="job-place">${j.place}</span>
      <span class="job-plus" aria-hidden="true">+</span>
    </button>
    <div class="job-body" id="job-${i}"><div><p>${j.p}</p></div></div>
  </li>`).join("");

document.querySelectorAll(".job-head").forEach((h) =>
  h.addEventListener("click", () => {
    const li = h.parentElement;
    const open = !li.classList.contains("open");
    li.classList.toggle("open", open);
    h.setAttribute("aria-expanded", open);
  })
);
// open the newest one by default
document.querySelector(".job").classList.add("open");
document.querySelector(".job-head").setAttribute("aria-expanded", "true");

/* ---------- copy email ---------- */
const mail = document.getElementById("mail");
mail.addEventListener("click", async () => {
  const hint = mail.querySelector(".mail-hint");
  try {
    await navigator.clipboard.writeText(mail.dataset.mail);
    hint.textContent = "Copied. Talk soon!";
  } catch {
    location.href = "mailto:" + mail.dataset.mail;
  }
  setTimeout(() => (hint.textContent = "Click to copy"), 2400);
});

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  });
}, { rootMargin: "0px 0px -18% 0px" });
// anything too close to the very end of the page to cross that line
addEventListener("scroll", () => {
  if (innerHeight + scrollY > document.documentElement.scrollHeight - 40) document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
}, { passive: true });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

document.getElementById("yr").textContent = new Date().getFullYear();

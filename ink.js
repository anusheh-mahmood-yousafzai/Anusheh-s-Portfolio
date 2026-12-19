/* ============================================================
   Ink: the nuqta cursor and the motion that ties the page together.
   Everything here is decoration. Without it the page still reads.
   ============================================================ */
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  /* ---------- headings, opening line, pictures ---------- */
  // Runs once the element is well inside the screen and has stayed a moment,
  // so nothing plays below the fold or while the menu is scrolling past.
  const arrive = (el, run) => {
    let timer;
    // Browsers skip lazy pictures that are still covered, so fetch them a screen ahead.
    const pics = [...el.querySelectorAll("img")];
    if (pics.length) {
      const near = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        pics.forEach((m) => m.offsetParent && (m.loading = "eager"));
      }, { rootMargin: "100% 0px" });
      near.observe(el);
    }
    const eye = new IntersectionObserver(([e]) => {
      clearTimeout(timer);
      if (!e.isIntersecting) return;
      timer = setTimeout(async () => {
        eye.disconnect();
        const ready = Promise.all(pics.filter((m) => m.offsetParent).map((m) => m.decode().catch(() => {})));
        await Promise.race([ready, new Promise((r) => setTimeout(r, 4000))]); // never leave a card blank
        run();
      }, 200);
    }, { rootMargin: "-8% 0px -28% 0px" });
    eye.observe(el);
  };
  const ink = (el) => arrive(el, () => el.classList.add("inked"));

  /* Every title arrives in its own way, acting out its word. Each plays once. */
  const OUT = "cubic-bezier(.2,.8,.2,1)";
  const rnd = (n) => (Math.random() - 0.5) * 2 * n;
  const ACTS = {
    // the city: letters rise from the street like buildings
    thesis: (l, i) => l.animate([
      { transform: "scaleY(0)", opacity: 1 }, { transform: "scaleY(1.14)", offset: 0.65 }, { transform: "none" },
    ], { duration: 800, delay: i * 65, easing: OUT, fill: "backwards" }),

    // the clock: each letter swings round like a hand and stops on its mark
    timeline: (l, i) => l.animate([
      { transform: "rotate(-360deg)", opacity: 0 }, { opacity: 1, offset: 0.25 },
      { transform: "rotate(12deg)", offset: 0.8 }, { transform: "none" },
    ], { duration: 1200, delay: i * 90, easing: "cubic-bezier(.3,.7,.3,1)", fill: "backwards" }),

    // the desk: letters drop in a heap, bounce, then get straightened up
    work: (l, i) => {
      const r = [-24, 17, -13, 28][i % 4], x = [10, -8, 12, -6][i % 4];
      l.animate([
        { transform: `translate(${x}px,-130%) rotate(${r * 2}deg)`, opacity: 0, easing: "cubic-bezier(.5,0,.9,.6)" },
        { opacity: 1, offset: 0.12, easing: "cubic-bezier(.5,0,.9,.6)" },
        { transform: `translate(${x}px,9%) rotate(${r}deg)`, offset: 0.36, easing: "ease-out" },
        { transform: `translate(${x}px,-12%) rotate(${r * 0.8}deg)`, offset: 0.46, easing: "ease-in" },
        { transform: `translate(${x}px,9%) rotate(${r}deg)`, offset: 0.56 },
        { transform: `translate(${x}px,9%) rotate(${r}deg)`, offset: 0.74, easing: OUT },
        { transform: "none" },
      ], { duration: 1900, delay: i * 120, fill: "backwards" });
    },

    // the book: letters turn over like pages
    education: (l, i) => l.animate([
      { transform: "perspective(700px) rotateY(-110deg)", opacity: 0 }, { opacity: 1, offset: 0.3 },
      { transform: "perspective(700px) rotateY(14deg)", offset: 0.75 }, { transform: "none" },
    ], { duration: 950, delay: i * 80, easing: OUT, fill: "backwards" }),

    // the projector: frames jump through the gate until the picture locks
    films: (l, i) => l.animate([
      { transform: "translateY(-70%)", opacity: 0 }, { transform: "translateY(45%)", opacity: 0.5 },
      { transform: "translateY(-30%)", opacity: 0.15 }, { transform: "translateY(18%)", opacity: 0.8 },
      { transform: "translateY(-8%)", opacity: 0.35 }, { transform: "translateY(4%)", opacity: 1 },
      { transform: "none", opacity: 0.6 }, { transform: "none", opacity: 1 },
    ].map((f) => ({ ...f, easing: "steps(1, end)" })), { duration: 900, delay: i * 45, fill: "backwards" }),

    // the loose pages: letters drift down like paper and settle into a line
    verses: (l, i) => l.animate([
      { transform: `translate(${60 + i * 12}px,-80%) rotate(${rnd(50)}deg)`, opacity: 0 },
      { transform: "translate(-18px,-42%) rotate(-16deg)", opacity: 0.7, offset: 0.4 },
      { transform: "translate(10px,-14%) rotate(9deg)", opacity: 1, offset: 0.7 },
      { transform: "none", opacity: 1 },
    ], { duration: 1700, delay: i * 110, easing: "ease-in-out", fill: "backwards" }),

    // the letter: typed out one key at a time
    contact: (l, i) => l.animate([
      { transform: "translateY(10%) scale(1.12)", opacity: 0 }, { transform: "translateY(3%) scale(1.04)", opacity: 1, offset: 0.2 },
      { transform: "none", opacity: 1 },
    ], { duration: 190, delay: i * 130, easing: "ease-out", fill: "backwards" }),
  };

  // Split a title into letters, keeping words whole and any styling inside it.
  const split = (title) => {
    const letters = [];
    const walk = (node) => {
      for (const n of [...node.childNodes]) {
        if (n.nodeType === 1) { walk(n); continue; }
        if (n.nodeType !== 3) continue;
        n.replaceWith(...n.textContent.split(/(\s+)/).filter(Boolean).map((t) => {
          if (!t.trim()) return t;
          const word = document.createElement("ink-word");
          for (const ch of t) {
            const l = document.createElement("ink-letter");
            l.textContent = ch;
            word.append(l);
            letters.push(l);
          }
          return word;
        }));
      }
    };
    title.setAttribute("aria-label", title.textContent.trim());
    walk(title);
    return letters;
  };

  // A small working clock beside "Timeline": it winds forward, then keeps Lahore time.
  const addClock = (title) => {
    title.insertAdjacentHTML("beforeend", `<svg class="ink-clock" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45"/>${
      [0, 90, 180, 270].map((d) => `<rect x="47" y="11" width="6" height="6" transform="rotate(${d} 50 50) rotate(45 50 14)"/>`).join("")
    }<line class="hr" x1="50" y1="50" x2="50" y2="29"/><line class="mn" x1="50" y1="50" x2="50" y2="20"/></svg>`);
    const [hr, mn] = title.querySelectorAll("line");
    const set = (wind) => {
      const lahore = new Date(Date.now() + 5 * 3600e3); // UTC+5 all year
      const m = lahore.getUTCHours() * 60 + lahore.getUTCMinutes();
      hr.style.transform = `rotate(${m / 2 - (wind ? 360 : 0)}deg)`;
      mn.style.transform = `rotate(${m * 6 - (wind ? 1440 : 0)}deg)`;
    };
    set(!still);
    setInterval(() => title.classList.contains("inked") && set(false), 20000);
    return () => set(false);
  };

  document.querySelectorAll("h2.display, h2.contact-big").forEach((title) => {
    const name = title.closest("section")?.id;
    const act = ACTS[name];
    if (!act) return;
    title.classList.remove("reveal");
    title.classList.add("ink-title", "act-" + name);
    const letters = split(title);
    const wind = name === "timeline" ? addClock(title) : null;
    arrive(title, () => {
      title.classList.add("inked");
      wind?.();
      if (!still) letters.forEach(act);
    });
  });

  const line = document.querySelector(".intro-line");
  if (line) {
    let i = 0;
    const walk = (node) => {
      for (const n of [...node.childNodes]) {
        if (n.nodeType === 1) { walk(n); continue; }
        if (n.nodeType !== 3) continue;
        const bits = n.textContent.split(/(\s+)/).filter(Boolean).map((t) => {
          if (!t.trim()) return t;
          const s = document.createElement("span");
          s.className = "w";
          s.style.setProperty("--i", i++);
          s.textContent = t;
          return s;
        });
        n.replaceWith(...bits);
      }
    };
    walk(line);
    line.classList.add("ink-line");
    ink(line);
  }

  // Each piece comes in quietly, in a way that suits it (see styles.css).
  const WAYS = [["Urdu", "settle"], ["Wilde", "write"], ["Dastak", "unroll"], ["Mushaira", "turns"], ["Relics", "focus"], ["Between", "light"], ["VIE", "turns"]];
  document.querySelectorAll(".feat-img, .board-card").forEach((p) => {
    const w = images[+p.closest("[data-ix]")?.dataset.ix];
    p.classList.add("ink-pic", "ink-drift", "in-" + (p.matches(".board-card") ? "fade" : WAYS.find(([t]) => w?.t.startsWith(t))?.[1] || "fade"));
    ink(p);
  });

  /* ---------- reading progress ---------- */
  const bar = document.createElement("div");
  bar.className = "ink-progress";
  bar.setAttribute("aria-hidden", "true");
  bar.innerHTML = "<b></b><i></i>";
  document.body.append(bar);
  const progress = () => bar.style.setProperty("--p", Math.min(1, scrollY / Math.max(1, root.scrollHeight - innerHeight)).toFixed(4));
  addEventListener("scroll", progress, { passive: true });
  addEventListener("resize", progress);
  progress();

  // the rest needs a mouse
  if (still || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  /* ---------- nuqta cursor ---------- */
  const layer = document.createElement("div");
  layer.className = "ink-layer";
  layer.setAttribute("aria-hidden", "true");
  layer.innerHTML = `<canvas></canvas><div class="nuqta-anchor"></div>`;
  document.body.append(layer);

  // The viewer is a modal in the browser's top layer, so the pen has to join it there.
  if (layer.showPopover) {
    layer.popover = "manual";
    layer.showPopover();
    addEventListener("viewer-open", () => { layer.hidePopover(); layer.showPopover(); });
  }

  // The pointer is a real mouse cursor, so the system moves it and it never trails the hand.
  const HOT = "a, button, [role=button], [data-ix], .copy, label";
  const DOT = "M1 -11 Q5 -5 11 -1 Q5.5 4.5 -1 11 Q-5 5 -11 1 Q-5.5 -4.5 1 -11Z";
  const UP = "M0 -15 L5 -8.500 Q0 -11 -5 -8.500Z", DOWN = "M0 15 L5 8.500 Q0 11 -5 8.500Z";
  const art = (fill, size, extra, d2) => {
    const c = document.createElement("canvas"), g = c.getContext("2d");
    c.width = c.height = 32 * d2;
    g.scale(d2, d2); g.translate(16, 16); g.lineJoin = "round";
    const shapes = extra.map((d) => new Path2D(d)), dot = new Path2D();
    dot.addPath(new Path2D(DOT), new DOMMatrix().scale(size));
    shapes.push(dot);
    // cream outside, ink inside, so it reads on any background
    for (const [w, s] of [[4.4, "#fff6e4"], [2.4, "#100e0c"]]) { g.lineWidth = w; g.strokeStyle = s; shapes.forEach((p) => g.stroke(p)); }
    g.fillStyle = fill; shapes.forEach((p) => g.fill(p));
    return c.toDataURL();
  };
  const cursor = (fill, size, extra, fallback) => {
    const one = art(fill, size, extra, 1), two = art(fill, size, extra, 2);
    return `cursor: url(${one}) 16 16, ${fallback} !important; cursor: image-set(url(${one}) 1x, url(${two}) 2x) 16 16, ${fallback} !important;`;
  };
  const SAFFRON = "#f3a51c", ROSE = "#e9577e";
  const css = document.createElement("style");
  css.textContent = `
    html, html * { ${cursor(SAFFRON, 1, [], "auto")} }
    html :is(${HOT}), html :is(${HOT}) * { ${cursor(ROSE, 1.12, [], "pointer")} }
    html.rolling, html.rolling * { ${cursor(SAFFRON, 0.5, [UP, DOWN], "all-scroll")} }
    html.go-up, html.go-up * { ${cursor(SAFFRON, 0.5, [UP], "n-resize")} }
    html.go-down, html.go-down * { ${cursor(SAFFRON, 0.5, [DOWN], "s-resize")} }`;
  document.head.append(css);

  const cv = layer.querySelector("canvas");
  const cx = cv.getContext("2d");
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 1.5);
    cv.width = innerWidth * d; cv.height = innerHeight * d;
    cx.setTransform(d, 0, 0, d, 0, 0);
  };
  size();
  addEventListener("resize", size);

  // dark ink on light panels, saffron ink on dark ones
  const inkFor = (el) => {
    for (; el && el !== root; el = el.parentElement) {
      const c = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
      if (!c || (c.length > 3 && +c[3] < 0.5)) continue;
      return 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2] > 110 ? "#4a1410" : "#f3a51c";
    }
    return "#f3a51c";
  };

  const LIFE = 1500, NIB = 10;                       // ms a stroke lasts, nib width in px
  const nx = Math.cos(-0.7), ny = Math.sin(-0.7);  // the nib is held at a fixed slant
  let pts = [], running = false, colour = "#f3a51c", over = null;

  const wake = () => { if (!running) { running = true; requestAnimationFrame(draw); } };
  function draw(now) {
    cx.clearRect(0, 0, innerWidth, innerHeight);
    pts = pts.filter((p) => now - p.t < LIFE);
    cx.lineWidth = 0.8; cx.lineJoin = "round";
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      if (b.lift) continue;
      const wa = NIB * Math.max(0, 1 - (now - a.t) / LIFE) / 2, wb = NIB * Math.max(0, 1 - (now - b.t) / LIFE) / 2;
      cx.fillStyle = cx.strokeStyle = b.c;
      cx.beginPath();
      cx.moveTo(a.x - nx * wa, a.y - ny * wa); cx.lineTo(a.x + nx * wa, a.y + ny * wa);
      cx.lineTo(b.x + nx * wb, b.y + ny * wb); cx.lineTo(b.x - nx * wb, b.y - ny * wb);
      cx.closePath(); cx.fill(); cx.stroke();
    }
    if (pts.length) requestAnimationFrame(draw);
    else running = false;
  }

  /* ---------- wheel click: scroll by moving away from the anchor ---------- */
  // Replaces the browser's own scroll icon, which would sit on top of the nuqta.
  const anchor = layer.querySelector(".nuqta-anchor");
  const roll = { on: false, box: null, x: 0, y: 0, my: 0, t: 0, dragged: false, spill: 0 };
  const DEAD = 14; // px around the anchor where nothing moves
  const boxFor = (el) => {
    for (; el && el !== root && el !== document.body; el = el.parentElement)
      if (el.scrollHeight > el.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(el).overflowY)) return el;
    return document.querySelector("dialog[open]") ? null : document.scrollingElement;
  };
  const rollStop = () => {
    if (!roll.on) return;
    roll.on = false;
    root.classList.remove("rolling");
    root.classList.remove("go-up", "go-down");
    anchor.classList.remove("on");
  };
  function rollStep(now) {
    if (!roll.on) return;
    const d = roll.my - roll.y, far = Math.max(0, Math.abs(d) - DEAD);
    const dt = Math.min(0.05, (now - roll.t) / 1000);
    roll.t = now;
    root.classList.toggle("go-up", far > 0 && d < 0);
    root.classList.toggle("go-down", far > 0 && d > 0);
    if (far) {
      roll.spill += Math.sign(d) * Math.min(3200, far * 7) * dt;
      const px = Math.trunc(roll.spill);
      roll.spill -= px;
      if (px) roll.box.scrollBy({ top: px, behavior: "instant" });
    }
    requestAnimationFrame(rollStep);
  }
  addEventListener("mousedown", (e) => {
    if (roll.on) { // any press ends it, and does nothing else
      rollStop();
      e.preventDefault(); e.stopPropagation();
      roll.ended = performance.now();
      return;
    }
    if (e.button !== 1) return;
    if (e.target.closest?.("a[href]")) return; // wheel click on a link still opens a new tab
    e.preventDefault();
    const box = boxFor(e.target);
    if (!box) return;
    Object.assign(roll, { on: true, box, x: e.clientX, y: e.clientY, my: e.clientY, t: performance.now(), dragged: false, spill: 0 });
    anchor.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
    anchor.classList.toggle("dark", inkFor(e.target) !== "#f3a51c");
    anchor.classList.add("on");
    root.classList.add("rolling");
    requestAnimationFrame(rollStep);
  }, true);
  addEventListener("mousemove", (e) => {
    if (!roll.on) return;
    roll.my = e.clientY;
    if (e.buttons & 4 && Math.abs(e.clientY - roll.y) > DEAD) roll.dragged = true;
  }, { passive: true });
  addEventListener("mouseup", (e) => { if (e.button === 1 && roll.dragged) rollStop(); }); // held and dragged: let go to stop
  addEventListener("click", (e) => {
    if (performance.now() - (roll.ended || -1e9) < 400) { roll.ended = 0; e.preventDefault(); e.stopPropagation(); }
  }, true);
  addEventListener("wheel", rollStop, { passive: true });
  addEventListener("keydown", (e) => {
    if (!roll.on) return;
    if (e.key === "Escape") e.preventDefault();
    rollStop();
  }, true);
  addEventListener("blur", rollStop);

  let writing = false, lift = true, drawn = 0, lx = 0, ly = 0;
  addEventListener("pointermove", (e) => {
    if (!writing) return;
    if (!(e.buttons & 1)) { writing = false; return; }
    if (e.target !== over) { over = e.target; colour = inkFor(over); }
    const now = performance.now(), steps = e.getCoalescedEvents?.() || [];
    for (const p of steps.length ? steps : [e]) { pts.push({ x: p.clientX, y: p.clientY, t: now, c: colour, lift }); lift = false; }
    drawn += Math.hypot(e.clientX - lx, e.clientY - ly);
    lx = e.clientX; ly = e.clientY;
    wake();
  }, { passive: true });
  // Hold the left button to write. Paragraphs can still be selected and copied.
  const TEXT = "p, li, blockquote, input, textarea, #poem-page";
  let picking = false;
  addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || roll.on) return;
    writing = true; lift = true; drawn = 0;
    lx = e.clientX; ly = e.clientY;
    picking = !!e.target.closest?.(TEXT);
  });
  const stop = () => { writing = false; };
  addEventListener("pointerup", stop);
  addEventListener("pointercancel", stop);
  document.addEventListener("selectstart", (e) => { if (writing && !picking) e.preventDefault(); });
  document.addEventListener("dragstart", (e) => e.preventDefault());
  // finishing a stroke on top of a picture or link should not open it
  addEventListener("click", (e) => { if (drawn > 12 && e.detail) { e.preventDefault(); e.stopPropagation(); } drawn = 0; }, true);
  addEventListener("blur", stop);
})();

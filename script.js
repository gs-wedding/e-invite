(function () {
  "use strict";
  const C = window.INVITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ================= ALWAYS START AT THE TOP ================= */
  // Browsers remember the scroll position on reload; the invite should always start from the beginning
  try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (e) {}
  const toTop = () => window.scrollTo(0, 0);
  toTop();
  addEventListener("load", toTop);
  addEventListener("pageshow", (e) => { if (e.persisted) location.reload(); });

  /* ================= FILL CONTENT ================= */
  document.title = C.tabTitle || "Wedding Invitation";
  $("#monoA").textContent = C.monogram[0];
  $("#monoB").textContent = C.monogram[1];
  $("#blessing").innerHTML = C.blessing;
  $("#brideName").textContent = C.bride.name;
  $("#brideParents").textContent = C.bride.parents;
  $("#groomName").textContent = C.groom.name;
  $("#groomParents").textContent = C.groom.parents;
  $("#noteSign").textContent = `— ${C.bride.name} & ${C.groom.name}`;
  $("#footNames").textContent = `${C.bride.name} & ${C.groom.name}`;
  $("#pollQ").textContent = C.pollQuestion;
  if (C.countdownLine) $("#cdLine").textContent = C.countdownLine;

  // Hero icon: images/hero-icon.png if present, else a drawn kalasam
  const KALASH = `<svg viewBox="0 0 80 80" fill="none" stroke="#4a1822" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
    <path d="M40 8c-4 4-5 9-3 14M40 8c4 4 5 9 3 14"/>
    <path d="M40 22c-7-2-15 0-21 6 6 1 13 0 21-6zM40 22c7-2 15 0 21 6-6 1-13 0-21-6z"/>
    <path d="M40 22c-5-3-12-3-17-1 4 3 10 4 17 1zM40 22c5-3 12-3 17-1-4 3-10 4-17 1z" opacity=".7"/>
    <ellipse cx="40" cy="18" rx="7" ry="8"/>
    <path d="M28 30h24M30 30c0 3 2 5 4 6h12c2-1 4-3 4-6"/>
    <path d="M34 36c-12 4-16 14-13 24 3 9 11 13 19 13s16-4 19-13c3-10-1-20-13-24"/>
    <path d="M24 50h32M23 56h34" stroke-dasharray="1.5 2.5"/>
    <circle cx="40" cy="53" r="3.2"/><path d="M33 73h14l-2 4H35z"/>
  </svg>`;
  const iconSrc = C.heroIcon || "images/ganesha.svg";
  const isVideo = /\.(mp4|webm|mov)$/i.test(iconSrc);
  // Videos (e.g. an animated GIF saved as MP4) play silently on loop
  const icon = isVideo ? document.createElement("video") : new Image();
  if (isVideo) {
    Object.assign(icon, { muted: true, loop: true, autoplay: true, playsInline: true });
    icon.setAttribute("muted", ""); icon.setAttribute("playsinline", "");
    icon.addEventListener("loadeddata", () => { $("#heroIcon").innerHTML = ""; $("#heroIcon").appendChild(icon); icon.play().catch(() => {}); }, { once: true });
  } else {
    icon.alt = "";
    icon.onload = () => { $("#heroIcon").innerHTML = ""; $("#heroIcon").appendChild(icon); };
  }
  icon.onerror = () => {
    // fall back to the line-art Ganesha, then to the drawn kalasam
    const fb = new Image(); fb.alt = "";
    fb.onload = () => { $("#heroIcon").innerHTML = ""; $("#heroIcon").appendChild(fb); };
    fb.onerror = () => { $("#heroIcon").innerHTML = KALASH; };
    fb.src = "images/ganesha.svg";
  };
  icon.src = iconSrc;
  if (C.heroIconSize) $("#heroIcon").style.height = C.heroIconSize + "px";

  // Date
  const wd = new Date(C.weddingDateTime);
  const part = (o) => new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", ...o }).format(wd);
  $("#dDay").textContent = part({ day: "2-digit" });
  $("#dMonth").textContent = part({ month: "long" });
  $("#dYear").textContent = part({ year: "numeric" });

  // Venues
  $("#venueList").innerHTML = C.venues.map((v, i) => `
    <div class="card venue-card reveal">
      <span class="bracket b-tl"></span><span class="bracket b-tr"></span>
      <span class="bracket b-bl"></span><span class="bracket b-br"></span>
      <div class="venue-photo"><img data-i="${i}" alt="${esc(v.name)}" /></div>
      ${v.label ? `<p class="venue-label">${esc(v.label)}</p>` : ""}
      <h3 class="venue-name">${esc(v.name)}</h3>
      <p class="venue-addr">${v.address}</p>
      ${v.mapsUrl ? `<a class="btn" href="${esc(v.mapsUrl)}" target="_blank" rel="noopener">View on Maps</a>` : ""}
    </div>`).join("");
  $$("#venueList img").forEach((im) => {
    im.onerror = () => im.parentElement.classList.add("empty");
    im.src = C.venues[im.dataset.i].photo;
  });

  // Timeline
  $("#tlDays").innerHTML = C.days.map((d) => `
    <div class="tl-day reveal">
      <p class="eyebrow">${esc(d.label)}</p>
      <p class="tl-weekday">${esc(d.weekday)}</p>
      <p class="tl-date">${esc(d.date)}</p>
      ${d.place ? `<p class="tl-place">📍 ${esc(d.place)}</p>` : ""}
    </div>
    ${d.events.map((e) => `
      <div class="tl-ev reveal">
        <div class="tl-time">${esc(e.time)}<small>${esc(e.ampm)}</small></div>
        <span class="tl-dot"></span>
        <div><h4>${esc(e.title)}</h4><p>${esc(e.sub)}</p></div>
      </div>`).join("")}
  `).join("");

  // Rituals
  $("#ritualList").innerHTML = C.rituals.map((r, i) => `
    <article class="ritual">
      <div class="ritual-img" data-n="${i}"><span class="ritual-ph">${esc(r.title[0])}</span></div>
      <h3>${esc(r.title)}</h3>
      <p>${esc(r.text)}</p>
    </article>`).join("");
  $$(".ritual-img").forEach((box) => {
    const im = new Image();
    im.alt = "";
    im.onload = () => { box.innerHTML = ""; box.appendChild(im); };
    im.src = C.rituals[box.dataset.n].image || "";
  });

  // Carousel controls
  const track = $("#ritualList");
  const slides = $$(".ritual", track);
  const dotsBox = $("#carDots");
  dotsBox.innerHTML = slides.map((_, i) => `<button type="button" aria-label="Ritual ${i + 1}"></button>`).join("");
  const dots = $$("button", dotsBox);
  let cur = -1;
  const goTo = (i) => {
    i = Math.max(0, Math.min(slides.length - 1, i));
    const sl = slides[i];
    track.scrollTo({ left: sl.offsetLeft - (track.clientWidth - sl.offsetWidth) / 2, behavior: "smooth" });
  };
  const setCur = (i) => {
    if (i === cur) return;
    cur = i;
    slides.forEach((sl, k) => sl.classList.toggle("cur", k === i));
    dots.forEach((d, k) => d.classList.toggle("on", k === i));
    $("#carPrev").disabled = i === 0;
    $("#carNext").disabled = i === slides.length - 1;
    $("#carCount").textContent = `${i + 1} / ${slides.length} · swipe to explore`;
  };
  const nearest = () => {
    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0, bd = Infinity;
    slides.forEach((sl, k) => { const d = Math.abs(sl.offsetLeft + sl.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = k; } });
    return best;
  };
  let raf = 0;
  track.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setCur(nearest())); }, { passive: true });
  $("#carPrev").addEventListener("click", () => goTo(cur - 1));
  $("#carNext").addEventListener("click", () => goTo(cur + 1));
  dots.forEach((d, k) => d.addEventListener("click", () => goTo(k)));
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(cur + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(cur - 1); }
  });
  slides.forEach((sl, k) => sl.addEventListener("click", () => { if (k !== cur) goTo(k); }));
  setCur(0);

  // Families
  const fam = (list) => list.map((n) => (n ? `<p class="m">${esc(n)}</p>` : `<div class="gap"></div>`)).join("");
  $("#brideFam").innerHTML = fam(C.brideFamily);
  $("#groomFam").innerHTML = fam(C.groomFamily);
  // keep each family name and the parents' lines on the landing page on one line: shrink only a line that doesn't fit
  function fitFam() {
    $$(".fam-card p.m, .hero .parents").forEach((p) => {
      p.style.fontSize = ""; p.style.lineHeight = "";
      const cs = getComputedStyle(p);
      let fs = parseFloat(cs.fontSize);
      const lh = cs.lineHeight;
      // keep the line's height the same even if the text shrinks, so spacing stays even
      if (p.scrollWidth > p.clientWidth + 0.5 && lh !== "normal") p.style.lineHeight = lh;
      while (p.scrollWidth > p.clientWidth + 0.5 && fs > 11) { fs -= 0.5; p.style.fontSize = fs + "px"; }
    });
  }
  fitFam();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitFam);
  addEventListener("resize", fitFam);

  // Footer contacts (tap to call)
  (function () {
    const box = $("#footContacts");
    if (!box || !C.contacts || !C.contacts.length) { if (box) box.remove(); return; }
    // numbers are stored scrambled in config.js (reversed, then base64); unscramble here
    const unscramble = (c) => { try { return atob(c).split("").reverse().join(""); } catch (e) { return ""; } };
    const numOf = (p) => (p.code ? unscramble(p.code) : p.number || "");
    const digits = (n) => String(n).replace(/\D/g, "");
    const pretty = (n) => { const d = digits(n); return d.length === 10 ? d.slice(0, 5) + " " + d.slice(5) : n; };
    const tel = (n) => { const d = digits(n); return d.length === 10 ? "+91" + d : "+" + d; };
    box.innerHTML =
      `<div class="fc-rule"></div><p class="fc-head">${esc(C.contactsTitle || "Contact us")}</p>` +
      `<div class="fc-grid">` +
      C.contacts.map((g) =>
        `<div class="fc-side"><h6>${esc(g.side)}</h6>` +
        g.people.map((p) => { const n = numOf(p); return n ? `<a href="tel:${tel(n)}">${esc(p.name)}<span>${esc(pretty(n))}</span></a>` : ""; }).join("") +
        `</div>`).join("") +
      `</div>`;
  })();

  // Note
  $("#noteText").innerHTML = C.note.map((p) => `<p class="nt">${esc(p)}</p>`).join("");

  /* ================= MUSIC ================= */
  const audio = $("#bgm");
  const mBtn = $("#musicBtn");
  audio.src = C.music;
  audio.volume = 0.6;
  let hasMusic = true;
  audio.addEventListener("error", () => { hasMusic = false; mBtn.hidden = true; });
  mBtn.addEventListener("click", () => {
    if (audio.paused) { audio.play().catch(() => {}); mBtn.classList.remove("muted"); }
    else { audio.pause(); mBtn.classList.add("muted"); }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) audio.pause();
    else if (!mBtn.classList.contains("muted") && hasMusic && opened) audio.play().catch(() => {});
  });

  /* ================= ENVELOPE ================= */
  const env = $("#envelope");
  let opened = false;

  // Opening screen decoration: gold frame + strings of gold beads ending in lotus buds.
  // Drawn to fit the screen; portrait (phones) and landscape (laptops) use different proportions.
  const BUD = `<path d="M0 5.5 C-3.5 6.0 -9.5 11.0 -9.20 18.0 C-8.8 25.0 -4.5 31.0 0 36.0 C4.5 31.0 8.8 25.0 9.20 18.0 C9.5 11.0 3.5 6.0 0 5.5Z" fill="#c9566c"/><path d="M0 5.5 C-3.5 6.0 -9.5 11.0 -9.20 18.0 C-8.8 25.0 -4.5 31.0 0 36.0 C0.5 28.5 2.80 17.5 1.80 7.5 Z" fill="url(#ebp)" stroke="url(#gd)" stroke-width="0.60"/><path d="M0 5.5 C3.5 6.0 9.5 11.0 9.20 18.0 C8.8 25.0 4.5 31.0 0 36.0 C0.2 29.5 0.5 19.5 4.2 8.0 Z" fill="url(#ebp)" stroke="url(#gd)" stroke-width="0.60"/><path d="M-6.2 9.0 Q-7.13 20.5 -1.55 33.0" fill="none" stroke="#fff" stroke-width="0.5" opacity=".45"/><path d="M-3.2 9.0 Q-3.68 20.5 -0.8 33.0" fill="none" stroke="#fff" stroke-width="0.5" opacity=".45"/><path d="M3.60 9.0 Q4.14 20.5 0.90 33.0" fill="none" stroke="#fff" stroke-width="0.5" opacity=".45"/><path d="M6.60 9.0 Q7.59 20.5 1.65 33.0" fill="none" stroke="#fff" stroke-width="0.5" opacity=".45"/><path d="M0 0 L0 6.5" stroke="#2f7d73" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="0" cy="6.0" rx="3.2" ry="1.3" fill="url(#etl)"/>`;   // one lotus bud, about 36 units long, hanging from (0,0)
  function drawEnvDeco() {
    const svg = document.getElementById("envDeco");
    if (!svg) return;
    const w = innerWidth, h = innerHeight, portrait = h > w * 1.1;
    env.classList.toggle("env-portrait", portrait);
    const m = w < 600 ? 22 : 26, g = 9;
    const pk = Math.min(1.35, Math.sqrt(Math.max(1, w / 390)));   // portrait: grow a little on tablets
    const k = Math.min(1, Math.max(0.68, w / 1200));     // size of beads and buds
    const parts = [];
    // double gold border
    parts.push(`<rect x="${m}" y="${m}" width="${w - 2 * m}" height="${h - 2 * m}" fill="none" stroke="url(#egd)" stroke-width="2.4"/>`,
               `<rect x="${m + g}" y="${m + g}" width="${w - 2 * m - 2 * g}" height="${h - 2 * m - 2 * g}" fill="none" stroke="url(#egd)" stroke-width="1"/>`);
    // curled corners at the bottom
    const corner = (x, y, sx, sy) => `<g transform="translate(${x} ${y}) scale(${sx} ${sy})" fill="none" stroke="url(#egd)" stroke-width="1.6">` +
      `<path d="M0 46 C0 20 20 0 46 0"/><path d="M8 40 C10 22 22 10 40 8"/>` +
      `<path d="M14 14 C24 4 34 6 30 16 C26 26 12 26 14 14Z" fill="url(#egd)" stroke="none"/>` +
      `<circle cx="52" cy="4" r="2.4" fill="url(#egd)" stroke="none"/><circle cx="4" cy="52" r="2.4" fill="url(#egd)" stroke="none"/></g>`;
    const cs = w < 600 ? 1.05 : 1.5;   // smaller corner curls on phones, to leave room for "Tap to open"
    parts.push(corner(m + g + 6, h - m - g - 6, cs, -cs), corner(w - m - g - 6, h - m - g - 6, -cs, -cs));
    // strings: longest at the edges, shorter towards the middle, like a curtain drawn open
    const inset = m + g + 10;
    const zone = portrait ? w * 0.31 : Math.min(w * 0.275, 420);
    const gap = portrait ? 25 * pk : Math.max(32, Math.min(46, w * 0.037));
    const first = inset + (portrait ? 10 : 16);
    const span = h * (portrait ? 0.34 : 0.68);
    const rb = portrait ? 0.85 * pk : 1.25 * k;               // bud scale
    let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const xs = [];
    for (let x = first; x <= zone * (portrait ? 0.95 : 1) + 0.01; x += gap) xs.push(x);
    xs.slice().forEach((x) => xs.push(w - x));
    const y0 = inset - 10;
    const big = portrait ? 2.4 * pk : 3.2 * k, small = portrait ? 1.4 * pk : 1.8 * k, step = portrait ? 30 * pk : 42 * k;
    xs.forEach((x) => {
      const edge = Math.min(x, w - x) - inset;
      const L = Math.max(40, span * (1 - edge / (zone * 1.05 - inset)) * (0.8 + 0.2 * rnd()));
      parts.push(`<line x1="${x}" y1="${y0}" x2="${x}" y2="${y0 + L}" stroke="#a8741f" stroke-width=".9" opacity=".8"/>`);
      for (let y = y0 + 10; y < y0 + L - step * 0.6; ) {
        parts.push(`<circle cx="${x}" cy="${y}" r="${big}" fill="url(#egd)"/>`); y += step / 2;
        parts.push(`<circle cx="${x}" cy="${y}" r="${small}" fill="url(#egd)"/>`); y += step / 2;
      }
      parts.push(`<use href="#ebud" transform="translate(${x} ${y0 + L}) scale(${rb})"/>`);
    });
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svg.innerHTML =
      `<defs><linearGradient id="egd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9a84a"/><stop offset=".4" stop-color="#a8741f"/>` +
      `<stop offset=".65" stop-color="#7a520f"/><stop offset=".85" stop-color="#b8862e"/><stop offset="1" stop-color="#8a5f14"/></linearGradient>` +
      `<linearGradient id="ebp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe1da"/><stop offset=".55" stop-color="#f0aaa3"/><stop offset="1" stop-color="#d8687a"/></linearGradient>` +
      `<linearGradient id="etl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3f9a8c"/><stop offset="1" stop-color="#1f5f5a"/></linearGradient>` +
      `<g id="ebud">${BUD.replace(/url\(#gd\)/g, "url(#egd)")}</g></defs>` + parts.join("");
  }
  drawEnvDeco();
  let decoT;
  addEventListener("resize", () => { clearTimeout(decoT); decoT = setTimeout(() => { if (!opened) drawEnvDeco(); }, 150); });
  // Opening transition: the feather on the envelope lifts off, sways, and flies toward the viewer.
  // Returns when (ms) the envelope should fade, or 0 if the animation is skipped.
  function featherFx() {
    const seal = document.getElementById("envSeal");
    if (!seal || !seal.complete || !seal.naturalWidth || !Element.prototype.animate ||
        matchMedia("(prefers-reduced-motion: reduce)").matches) return 0;
    const r = seal.getBoundingClientRect();
    const f = document.createElement("img");
    f.src = seal.src; f.alt = ""; f.className = "fx-feather";
    const S = (y, sc, rot) => `translate(-50%,-50%) translate(0,${y}) scale(${sc}) rotate(${rot}deg)`;
    Object.assign(f.style, {
      left: (r.left + r.width / 2) + "px", top: (r.top + r.height / 2) + "px",
      height: seal.offsetHeight + "px", transform: S("0", 1, -14),
      filter: "drop-shadow(0 10px 12px rgba(0,0,0,.45))",
    });
    document.body.appendChild(f);
    // lifts gently, then zooms toward the viewer (no blur) and disappears
    const frames = [
      { transform: S("0", 1, -14), opacity: 1 },
      { transform: S("-7vh", 1.12, -4), opacity: 1, offset: .25 },
      { transform: S("-5vh", 2.6, 4), opacity: 1, offset: .6 },
      { transform: S("-3vh", 4.4, 8), opacity: 1, offset: .82 },
      { transform: S("-2vh", 5.4, 10), opacity: 0 },
    ];
    setTimeout(() => {
      f.animate(frames, { duration: 3800, easing: "cubic-bezier(.4,0,.6,1)", fill: "forwards" }).onfinish = () => f.remove();
    }, 700);
    return 2950;   // keep the envelope until the feather has zoomed in close
  }
  function openInvite() {
    if (opened) return;
    opened = true;
    if (hasMusic) {
      // only show the music button if the song actually exists (avoids a dead button if tapped before the file check finishes)
      audio.play().then(() => { mBtn.hidden = false; }).catch(() => { if (hasMusic && !audio.error) { mBtn.hidden = false; mBtn.classList.add("muted"); } });
    }
    const fadeAt = featherFx();
    if (fadeAt) {
      env.classList.add("fxmode", "open");
      setTimeout(() => {
        env.classList.add("fade");
        document.body.classList.remove("locked");
        startPetals();
        observeReveals();
      }, fadeAt);
      setTimeout(() => env.remove(), fadeAt + 1100);
    } else {
      // simple fallback (reduced motion / very old browsers)
      env.classList.add("open");
      setTimeout(() => {
        document.body.classList.remove("locked");
        startPetals();
        observeReveals();
      }, 1300);
      setTimeout(() => env.remove(), 2400);
    }
  }
  env.addEventListener("click", openInvite);
  env.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") openInvite(); });

  /* ================= REVEAL ON SCROLL ================= */
  function observeReveals() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach((el) => io.observe(el));
  }

  /* ================= PETALS ================= */
  const cv = $("#petals");
  const ctx = cv.getContext("2d");
  const COLORS = ["#b85940", "#c9963e", "#e8c07a", "#d9877a", "#f3d9cf", "#a8473a"];
  let petals = [], W = 0, H = 0, dpr = 1, running = false;
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function mkPetal(top) {
    return {
      x: Math.random() * W, y: top ? -20 - Math.random() * H * 0.3 : Math.random() * H,
      r: 3 + Math.random() * 5, vy: 0.35 + Math.random() * 0.8, sway: Math.random() * Math.PI * 2,
      sw: 0.4 + Math.random() * 0.8, rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.03,
      c: COLORS[(Math.random() * COLORS.length) | 0], a: 0.45 + Math.random() * 0.5,
    };
  }
  function burst(n) { for (let i = 0; i < n; i++) petals.push(mkPetal(true)); }
  function startPetals() {
    if (running || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    running = true;
    size();
    const count = W < 600 ? 28 : 50;
    for (let i = 0; i < count; i++) petals.push(mkPetal(false));
    (function tick() {
      ctx.clearRect(0, 0, W, H);
      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.sway += 0.015; p.y += p.vy; p.x += Math.sin(p.sway) * p.sw; p.rot += p.vr;
        if (p.y > H + 20) {
          if (petals.length > (W < 600 ? 28 : 50)) { petals.splice(i, 1); continue; }
          Object.assign(p, mkPetal(true));
        }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.globalAlpha = p.a; ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.ellipse(0, 0, p.r * 0.55, p.r, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      requestAnimationFrame(tick);
    })();
  }
  addEventListener("resize", () => running && size());

  /* ================= SCRATCH HEARTS ================= */
  let revealed = 0;
  $$(".scratch").forEach((c) => {
    const g = c.getContext("2d");
    let ready = false, drawing = false, moves = 0, done = false;
    function paint() {
      const r = c.getBoundingClientRect();
      if (!r.width) return;
      const s = Math.min(devicePixelRatio || 1, 2);
      c.width = r.width * s; c.height = r.height * s;
      g.setTransform(s, 0, 0, s, 0, 0);
      const grd = g.createLinearGradient(0, 0, r.width, r.height);
      grd.addColorStop(0, "#c4654a"); grd.addColorStop(0.5, "#b85940"); grd.addColorStop(1, "#9c4630");
      g.fillStyle = grd; g.fillRect(0, 0, r.width, r.height);
      g.fillStyle = "rgba(255,255,255,.08)";
      for (let i = 0; i < 60; i++) g.fillRect(Math.random() * r.width, Math.random() * r.height, 1.2, 1.2);
      g.fillStyle = "#fff8f3";
      g.font = `400 ${Math.max(10, r.width * 0.1)}px "Tenor Sans", sans-serif`;
      g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText("SCRATCH", r.width / 2, r.height * 0.44);
      g.globalCompositeOperation = "destination-out";
      ready = true;
    }
    const pos = (e) => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top, r.width]; };
    let last = null;
    function scratch(e) {
      if (!ready || done) return;
      const [x, y, w] = pos(e);
      g.lineWidth = w * 0.26; g.lineCap = "round";
      g.beginPath();
      if (last) { g.moveTo(last[0], last[1]); g.lineTo(x, y); g.stroke(); }
      else { g.arc(x, y, w * 0.13, 0, Math.PI * 2); g.fill(); }
      last = [x, y];
      if (++moves % 6 === 0) check();
    }
    function check() {
      const d = g.getImageData(0, 0, c.width, c.height).data;
      let clear = 0, tot = 0;
      for (let i = 3; i < d.length; i += 64) { tot++; if (d[i] < 20) clear++; }
      // heart mask hides ~30% of the rectangle, so a lower threshold feels right
      if (clear / tot > 0.42) {
        done = true; c.classList.add("done");
        if (++revealed === 3) {
          popper();
          setTimeout(() => { const w = $("#cdWrap"); w.classList.add("show"); w.setAttribute("aria-hidden", "false"); }, 500);
        }
      }
    }
    c.addEventListener("pointerdown", (e) => { drawing = true; last = null; c.setPointerCapture(e.pointerId); scratch(e); });
    c.addEventListener("pointermove", (e) => drawing && scratch(e));
    const stop = () => { drawing = false; last = null; if (ready && !done) check(); };
    c.addEventListener("pointerup", stop);
    c.addEventListener("pointercancel", stop);
    document.fonts.ready.then(paint);
    addEventListener("resize", () => { if (!done) { g.globalCompositeOperation = "source-over"; paint(); } });
  });

  /* ================= POPPER (canvas-confetti) ================= */
  // A burst of confetti from the hearts once all three are scratched
  function popper() {
    const colors = ["#b85940", "#c9963e", "#e8c07a", "#f5e4c0", "#1d8b8c", "#d9877a"];
    if (!window.confetti || matchMedia("(prefers-reduced-motion: reduce)").matches) { burst(60); return; }
    const r = document.querySelector(".hearts").getBoundingClientRect();
    const origin = { x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height / 2) / innerHeight };
    confetti({ particleCount: 140, spread: 100, startVelocity: 42, origin, colors, ticks: 240, scalar: 1.05, zIndex: 60 });
    setTimeout(() => confetti({ particleCount: 60, spread: 140, startVelocity: 28, origin, colors, shapes: ["circle"], ticks: 200, zIndex: 60 }), 180);
    burst(30);
  }

  /* ================= COUNTDOWN ================= */
  const pad = (n) => String(Math.max(0, n)).padStart(2, "0");
  function tickCountdown() {
    let ms = wd - Date.now();
    if (ms < 0) ms = 0;
    const s = Math.floor(ms / 1000);
    $("#cdD").textContent = pad(Math.floor(s / 86400));
    $("#cdH").textContent = pad(Math.floor((s % 86400) / 3600));
    $("#cdM").textContent = pad(Math.floor((s % 3600) / 60));
    $("#cdS").textContent = pad(s % 60);
  }
  tickCountdown();
  setInterval(tickCountdown, 1000);

  /* ================= TIMELINE FLOWER ================= */
  const tl = $("#tl"), fl = $("#tlFlower");
  function moveFlower() {
    const r = tl.getBoundingClientRect();
    const y = innerHeight * 0.5 - r.top;
    fl.style.top = Math.max(0, Math.min(r.height - 38, y)) + "px";
  }
  addEventListener("scroll", moveFlower, { passive: true });
  moveFlower();

  /* ================= RSVP ================= */
  const form = $("#rsvpForm");
  const answers = {};
  const days = C.rsvpDays || [];
  const dayBtn = (d, withPlace) => `
    <button type="button" class="day-opt" data-key="${esc(d.key)}" aria-pressed="false">
      <span class="bx">✓</span>
      <span><b>${esc(d.date)}</b><span class="tt">${esc(d.title)}</span>${withPlace ? `<small>${esc(d.place)}</small>` : ""}</span>
    </button>`;
  // travel questions, one group per venue, shown when one of its days is picked
  const travel = C.travel || [];
  // "Short | Full name": the box shows the short label, the sheet gets the full name
  const opts = (list, ph) => `<option value="">${ph}</option>` + list.map((o) => {
    const [short, full] = String(o).split("|").map((x) => x.trim());
    return `<option value="${esc(full || short)}">${esc(short)}</option>`;
  }).join("");
  // date choices between from..to, shown as "Tue, 2 Mar 2027", sent as "02/03/2027"
  const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MO = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const dateOpts = (from, to) => {
    let o = `<option value="">Date</option>`;
    const a = new Date((from || "").slice(0, 10) + "T12:00:00"), b = new Date((to || "").slice(0, 10) + "T12:00:00");
    for (let d = a; d <= b; d = new Date(d.getTime() + 864e5)) {
      const dd = String(d.getDate()).padStart(2, "0"), mm = String(d.getMonth() + 1).padStart(2, "0");
      o += `<option value="${dd}/${mm}/${d.getFullYear()}">${WD[d.getDay()]}, ${d.getDate()} ${MO[d.getMonth()]}</option>`;
    }
    return o;
  };
  // a leg whose from/to fall on the same day only asks for a time
  const oneDay = (L) => {
    const a = (L.from || "").slice(0, 10), b = (L.to || "").slice(0, 10);
    if (!a || a !== b) return null;
    const d = new Date(a + "T12:00:00");
    return { label: `${d.getDate()} ${MO[d.getMonth()]}`, value: `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}` };
  };
  const leg = (g, kind, label) => {
    const L = g[kind], id = `${g.key}_${kind === "arrival" ? "arr" : "dep"}`;
    return `<div class="tleg" data-leg="${id}"><h5>${label}</h5>
      ${L.note ? `<p class="note">${esc(L.note)}</p>` : ""}
      <div class="trow">
        <div class="tcol"><label for="${id}_mode">Mode</label>
          <div class="select wsel"><span class="sv">Select</span><select id="${id}_mode">${opts(g.modes, "Select")}</select></div></div>
        <div class="tcol"><label for="${id}_place">Place</label>
          <div class="select wsel"><span class="sv">Select</span><select id="${id}_place">${opts(L.places, "Select")}</select></div></div>
        ${oneDay(L) ? `<div class="tcol"><label for="${id}_time">Time · ${esc(oneDay(L).label)}</label>
          <input id="${id}_date" type="hidden" value="${oneDay(L).value}" />
          <input id="${id}_time" type="time" aria-label="${label} time on ${esc(oneDay(L).label)}" /></div>`
        : `<div class="tcol"><label for="${id}_date">Date &amp; time</label>
          <div class="select wsel"><span class="sv">Date</span><select id="${id}_date">${dateOpts(L.from, L.to)}</select></div>
          <input id="${id}_time" type="time" aria-label="${label} time" /></div>`}
      </div>
      ${id === "tvl_arr" ? `<p class="auto-note">From Township · we'll bring you from the Township to the Reception</p>` : ""}
    </div>`;
  };
  // one block per venue: its events to tick, then its travel rows (shown once an event is ticked)
  const loose = days.filter((d) => !travel.some((g) => g.key === d.travel));
  $("#dayList").innerHTML = loose.map((d) => dayBtn(d, true)).join("") + travel.map((g) => {
    const gd = days.filter((d) => d.travel === g.key);
    if (!gd.length) return "";
    return `<div class="vgroup">
      <p class="vg-title">${esc(g.place || g.title)}</p>
      <div class="day-list">${gd.map((d) => dayBtn(d, false)).join("")}</div>
      <div class="tg hide" data-group="${esc(g.key)}">
        ${g.sub ? `<p class="tg-sub">${esc(g.sub)}</p>` : ""}
        ${leg(g, "arrival", "Arrival")}${leg(g, "departure", "Departure")}
      </div>
    </div>`;
  }).join("");
  // travel boxes show the chosen option in a label that can wrap onto two lines
  const syncWsel = () => $$(".wsel").forEach((w) => {
    const sel = w.querySelector("select"), o = sel.options[sel.selectedIndex];
    const sv = w.querySelector(".sv"); sv.textContent = o ? o.textContent : ""; sv.classList.toggle("ph", !sel.value);
  });
  // picking "Township to Tirunelveli Reception" as the drop ticks the 6 March Reception for the guest;
  // if they change the drop again, it's unticked only if we ticked it for them
  let autoTicked = false;
  const tvlDay = () => $$(".day-opt").find((b) => (days.find((d) => d.key === b.dataset.key) || {}).travel === "tvl");
  const setDay = (b, on) => { b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); };
  $("#dayList").addEventListener("change", (e) => {
    if (e.target.closest(".wsel")) syncWsel();
    if (e.target.id === "kdk_dep_place") {
      const t = tvlDay();
      if (t && e.target.value === RIDE_TO_TVL && !t.classList.contains("on")) { setDay(t, true); autoTicked = true; }
      else if (t && e.target.value !== RIDE_TO_TVL && autoTicked) { setDay(t, false); autoTicked = false; }
      updateTravel();
    }
  });
  syncWsel();
  const pickedGroups = () => new Set($$(".day-opt.on").map((b) => (days.find((d) => d.key === b.dataset.key) || {}).travel).filter(Boolean));
  // a guest dropped at the Tirunelveli Reception by us doesn't need to tell us how they'll arrive there
  const RIDE_TO_TVL = "Township to Tirunelveli Reception";
  const ridesWithUs = () => { const el = document.getElementById("kdk_dep_place"); return !!el && el.value === RIDE_TO_TVL && pickedGroups().has("kdk"); };
  function updateTravel() {
    const want = answers.attending === "Joyfully Accept" ? pickedGroups() : new Set();
    $$(".tg").forEach((el) => el.classList.toggle("hide", !want.has(el.dataset.group)));
    const auto = $('.tleg[data-leg="tvl_arr"]');
    if (auto) auto.classList.toggle("auto", ridesWithUs());
  }

  $$(".day-opt").forEach((b) => b.addEventListener("click", () => {
    const on = b.classList.toggle("on");
    b.setAttribute("aria-pressed", on);
    if (b === tvlDay()) autoTicked = false;
    updateTravel();
  }));
  if (!days.length) $("#qDays").remove();
  const showAcceptQs = (show) => {
    ["#qDays", "#qGuests"].forEach((id) => { const el = $(id); if (el) { el.classList.toggle("hide", !show); el.classList.add("in"); } });
    updateTravel();
  };
  $$("[data-field]").forEach((grp) => {
    grp.addEventListener("click", (e) => {
      const b = e.target.closest("[data-value]");
      if (!b) return;
      $$("[data-value]", grp).forEach((x) => x.classList.toggle("on", x === b));
      answers[grp.dataset.field] = b.dataset.value;
      if (grp.dataset.field === "attending") showAcceptQs(b.dataset.value === "Joyfully Accept");
    });
  });

  // any number, including international: digits with optional + ( ) - spaces, 7–15 digits
  const phoneOk = (v) => /^\+?[\d\s()\-.]+$/.test(v) && (v.match(/\d/g) || []).length >= 7 && (v.match(/\d/g) || []).length <= 15;

  // Checks the required answers; returns { done, total, missing: {msg, el} | null }
  function checkRsvp() {
    const name = $("#gName").value.trim();
    const phone = $("#gPhone").value.trim();
    const accepting = answers.attending === "Joyfully Accept";
    const picked = $$(".day-opt.on").length;
    const req = [
      [!!name, "Please tell us your name.", $("#gName")],
      [!!phone, "Please share your contact number.", $("#gPhone")],
      [!phone || phoneOk(phone), "Please check your contact number.", $("#gPhone")],
      [!!answers.attending, "Please let us know if you can join us.", $('[data-field="attending"]')],
    ];
    if (accepting && days.length) req.push([picked > 0, "Please pick the day(s) you'll join us.", $("#qDays")]);
    if (accepting) req.push([!!$("#gCount").value, "Please select the number of guests.", $("#qGuests")]);
    const miss = req.find((r) => !r[0]);
    return { done: req.filter((r) => r[0]).length, total: req.length, missing: miss ? { msg: miss[1], el: miss[2] } : null };
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const err = $("#formErr");
    const name = $("#gName").value.trim();
    const guests = $("#gCount").value;
    err.textContent = "";
    const chk = checkRsvp();
    if (chk.missing) {
      err.textContent = chk.missing.msg;
      if (chk.missing.el.tagName === "INPUT") chk.missing.el.focus();
      return;
    }
    const accepting = answers.attending === "Joyfully Accept";
    const picked = $$(".day-opt.on").map((b) => b.dataset.key);

    const data = {
      name,
      phone: $("#gPhone").value.trim(),
      attending: answers.attending,
      guests: accepting ? guests : "0",
      guess: answers.guess || "",
      mood: answers.mood || "",
      message: $("#gMsg").value.trim(),
      submittedAt: new Date().toISOString(),
    };
    days.forEach((d) => { data[d.key] = accepting && picked.includes(d.key) ? "Yes" : "No"; });
    // travel answers (only for venues the guest is attending)
    const groups = accepting ? pickedGroups() : new Set();
    travel.forEach((g) => ["arr", "dep"].forEach((k) => {
      const val = (f) => { const el = document.getElementById(`${g.key}_${k}_${f}`); return groups.has(g.key) && el ? el.value : ""; };
      data[`${g.key}_${k}_mode`] = val("mode");
      data[`${g.key}_${k}_place`] = val("place");
      const dateEl = document.getElementById(`${g.key}_${k}_date`);
      const date = dateEl && dateEl.type === "hidden" ? (val("time") ? val("date") : "") : val("date");
      data[`${g.key}_${k}_time`] = [date, val("time")].filter(Boolean).join(" ");   // "dd/mm/yyyy hh:mm"
    }));
    if (groups.has("tvl") && ridesWithUs()) {
      data.tvl_arr_mode = "Our transport"; data.tvl_arr_place = "From Township"; data.tvl_arr_time = "";
    }
    data.website = $("#gWeb").value;   // spam trap: real guests never see or fill this

    const btn = $("#sendBtn");
    btn.disabled = true; btn.textContent = "Sending…";
    try {
      if (data.website) {
        // filled by a bot: pretend it worked, send nothing
      } else if (C.rsvpEndpoint) {
        await fetch(C.rsvpEndpoint, { method: "POST", mode: "no-cors", body: new URLSearchParams(data) });
      } else {
        console.log("RSVP (no endpoint configured yet):", data);
      }
      $("#modalMsg").textContent = data.attending === "Joyfully Accept"
        ? "We can't wait to celebrate with you!"
        : "We'll miss you, and we're grateful for your love and blessings.";
      $("#modal").hidden = false;
      form.reset(); syncWsel();
      $$(".on", form).forEach((x) => x.classList.remove("on"));
      for (const k in answers) delete answers[k];
      $$(".day-opt").forEach((b) => { b.classList.remove("on"); b.setAttribute("aria-pressed", "false"); }); autoTicked = false;
      showAcceptQs(false);
      burst(40);
    } catch (x) {
      err.textContent = "Something went wrong. Please check your connection and try again.";
    } finally {
      btn.disabled = false; btn.textContent = "♥ Send Love";
    }
  });
  $("#modalClose").addEventListener("click", () => { $("#modal").hidden = true; });

})();

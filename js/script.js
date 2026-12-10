/* ==========================================================================
   DOOH.ph — Site behavior
   1. Header turns solid once the page is scrolled
   2. Mobile nav toggle
   3. Products dropdown (hover/focus on desktop, tap on touch)
   4. Highlight the current section in the nav (home page only)
   5. Footer year
   6. Loading screen (home entry only)
   7. Booking: hub, plus the Static and LED site pickers
      (data lives in js/sites-static.js and js/sites-led.js)
   ========================================================================== */

initLoader();

document.addEventListener("DOMContentLoaded", () => {
  initHeaderState();
  initNavToggle();
  initDropdown();
  initScrollSpy();
  initBooking();
  setFooterYear();
  initMotion();
});

/* ---------- 1. Header state ---------- */
function initHeaderState() {
  const header = document.getElementById("siteHeader");
  if (!header) return;

  const update = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

/* ---------- 2. Mobile nav toggle ---------- */
function initNavToggle() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("is-locked", open);
  };

  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));

  // Close after choosing a link (the Products button only opens its menu)
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}

/* ---------- 3. Products dropdown ---------- */
function initDropdown() {
  const dropdown = document.querySelector(".nav-dropdown");
  const trigger = dropdown?.querySelector(".nav-dropdown__trigger");
  if (!dropdown || !trigger) return;

  const setOpen = (open) => {
    dropdown.classList.toggle("is-open", open);
    trigger.setAttribute("aria-expanded", String(open));
  };

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    setOpen(!dropdown.classList.contains("is-open"));
  });

  document.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target)) setOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
}

/* ---------- 4. Current section in the nav (home page) ---------- */
function initScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const spyLinks = document.querySelectorAll("[data-spy]");
  if (!sections.length || !spyLinks.length || !document.getElementById("top")) return;

  const setActive = (id) => {
    spyLinks.forEach((link) => {
      const on = link.dataset.spy === id;
      link.classList.toggle("is-active", on);
      if (link.tagName === "A") {
        if (on) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---------- 5. Footer year ---------- */
function setFooterYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ---------- 6. Loading screen ---------- */
// Runs the coded home-page intro on every home-page load, then fades away
// when the animation and page are ready. Other pages do not include a loader.
function initLoader() {
  const loader = document.getElementById("loader");
  if (!loader) return;

  const ANIMATION_MS = 2800;
  const MAX_MS = 5000; // safety net if the page is very slow

  if (document.documentElement.classList.contains("skip-loader")) {
    loader.remove();
    return;
  }
  let animationDone = false;
  let pageDone = document.readyState === "complete";
  let hidden = false;

  const hide = () => {
    if (hidden) return;
    hidden = true;
    loader.classList.add("is-hidden");
    document.documentElement.classList.remove("is-loading");
    loader.addEventListener("transitionend", () => loader.remove(), { once: true });
    setTimeout(() => loader.remove(), 1500);
  };
  const check = () => { if (animationDone && pageDone) hide(); };

  loader.classList.add("is-playing");
  setTimeout(() => {
    animationDone = true;
    check();
  }, ANIMATION_MS);

  if (!pageDone) window.addEventListener("load", () => { pageDone = true; check(); });
  check();
  setTimeout(hide, MAX_MS);

  // Back/forward cache: never show a stale overlay
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) {
      loader.remove();
      document.documentElement.classList.remove("is-loading");
    }
  });
}

/* ---------- 7. Booking ---------- */
const BOOKING_EMAIL = "outdoorman@mac.com";

// Deep links from the old single booking page keep working
const LEGACY_CODES = { BMND5B: "BMND5S", BPAS1C: "BPAS1S" };

function initBooking() {
  initBookingHub();

  const select = document.getElementById("siteSelect");
  const root = document.querySelector("[data-booking]");
  if (!select || !root) return;

  const mode = root.dataset.booking; // "static" | "led" | "lamppost" | "lightbox"
  const SITES = {
    static: typeof STATIC_SITES !== "undefined" ? STATIC_SITES : null,
    led: typeof LED_SITES !== "undefined" ? LED_SITES : null,
    lamppost: typeof LAMPPOST_SITES !== "undefined" ? LAMPPOST_SITES : null,
    lightbox: typeof LIGHTBOX_SITES !== "undefined" ? LIGHTBOX_SITES : null,
  }[mode];
  if (!SITES) return;
  const KIND = { static: "Static billboard", led: "LED billboard", lamppost: "Lamppost", lightbox: "Lightbox" }[mode];
  const extras = document.getElementById("siteExtras");

  const title = document.getElementById("siteTitle");
  const photoWrap = document.getElementById("sitePhotoWrap");
  const photo = document.getElementById("sitePhoto");
  const spec = document.getElementById("siteSpec");
  const rates = document.getElementById("siteRates");
  const note = document.getElementById("siteNote");
  const bookBtn = document.getElementById("bookBtn");
  const prev = document.getElementById("sitePrev");
  const next = document.getElementById("siteNext");
  const CHEVRON = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 9l7 7 7-7" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // A value can be one string or an array (one line per panel)
  const lines = (v) => (Array.isArray(v) ? v.map(esc).join("<br>") : esc(v));
  const map = (v, fn) => (Array.isArray(v) ? v.map(fn) : fn(v));
  // "A. 300,000.00" -> "A. ₱300,000.00"   |   "" -> "On request"
  const peso = (s) => {
    if (!s) return "On request";
    if (/^P\d/.test(s)) s = s.slice(1);
    const m = /^([A-Z]\.\s)?(.*)$/.exec(s);
    return (m[1] || "") + "\u20B1" + m[2];
  };
  const plusVat = (v) => (!v || (Array.isArray(v) && v.every((x) => !x)) ? "" : "+ VAT");
  const ledPrice = ([php, usd]) => "\u20B1" + php + (usd ? " / $" + usd : "");
  const indexOfCode = (code) => {
    const c = String(code).toUpperCase();
    return SITES.findIndex((s) => s.code === (LEGACY_CODES[c] || c));
  };

  // Dropdown, grouped by area
  let group = null;
  let groupName = null;
  SITES.forEach((site) => {
    if (site.area && site.area !== groupName) {
      groupName = site.area;
      group = document.createElement("optgroup");
      group.label = groupName;
      select.appendChild(group);
    }
    (group || select).appendChild(new Option(site.name + " (" + site.code + ")", site.code));
  });

  let current = 0;

  // Each row is [label, html] — values are escaped here, once
  function details(site) {
    if (mode === "lamppost") {
      return [
        ["Site code", esc(site.code)],
        ["Size (feet)", esc(site.size)],
        ["Type", "Photographic poster"],
        ["Traffic count", esc(site.traffic) + " daily"],
        ["Vicinity", esc(site.vicinity)],
        ["Location", esc(site.name)],
        ["Tier", esc(site.area)],
      ];
    }
    if (mode === "lightbox") {
      return [
        ["Site code", esc(site.codes)],
        ["Size (feet)", esc(site.size)],
        ["Type", "Scrolling lightbox"],
        ["Traffic count", esc(site.traffic) + " daily"],
        ["Faces", site.faces > 1 ? "2 faces (A and B), both available" : "1 face, available"],
        ["Location", esc(site.loc)],
      ];
    }
    if (mode === "static") {
      return [
        ["Site code", esc(site.code)],
        ["Size (feet)", lines(site.size)],
        ["Material", esc(site.material)],
        ["Orientation", esc(site.orient)],
        ["Traffic count", lines(map(site.traffic, (t) => (t ? t + " daily" : "On request")))],
        ["Availability", "Contact us to confirm"],
        ["Location", esc(site.loc)],
      ];
    }
    return [
      ["Site code", esc(site.code)],
      ["Size (feet)", esc(site.feet)],
      ["Size (pixels)", esc(site.pixels)],
      ["Orientation", esc(site.orient)],
      ["Location", esc(site.loc)],
    ];
  }

  function rateCards(site) {
    if (mode === "lamppost") {
      return [
        { label: "Monthly Rental", price: esc(peso(site.rent)), note: "(per face, per month) + VAT" },
        { label: "Regular Tarpaulin", price: esc(peso(site.reg)), note: "(poster & installation) + VAT" },
        { label: "Reflectorized Tarpaulin", price: esc(peso(site.refl)), note: "(poster & installation) + VAT" },
      ];
    }
    if (mode === "lightbox") {
      return [
        { label: "Monthly Rental", price: esc(peso(site.rent)), note: "(per face, per month) + VAT" },
        { label: "Production Cost", price: esc(peso(site.prod)), note: "(per face) + VAT" },
        { label: "Installation Cost", price: esc(peso(site.install)), note: "(per face) + VAT" },
      ];
    }
    if (mode === "static") {
      return [
        ["Monthly Rental", site.rent, "(per month) "],
        ["Production Cost", site.prod, ""],
        ["Installation Cost", site.install, ""],
      ].map(([label, value, per]) => ({
        label,
        price: lines(map(value, peso)),
        note: plusVat(value) ? per + "+ VAT" : "",
      }));
    }
    const labels = site.labels || LED_RATE_LABELS;
    return site.rates.map((rate, i) => ({ label: labels[i], price: esc(ledPrice(rate)), note: "(per spot) + VAT" }));
  }

  function show(index, { push = false } = {}) {
    const site = SITES[index];
    if (!site) return;
    current = index;

    title.textContent = site.name;
    title.classList.toggle("is-long", site.name.length > 26);
    select.value = site.code;

    photoWrap.style.aspectRatio = site.w + " / " + site.h;
    photo.src = "assets/booking/" + (site.photo || site.photos[0]);
    photo.width = site.w;
    photo.height = site.h;
    photo.alt = site.name + " " + KIND.toLowerCase();
    if (extras) {
      const figs = [];
      (site.photos || []).slice(1).forEach((src, i) => figs.push([src, "Face " + String.fromCharCode(66 + i)]));
      if (site.map) figs.push([site.map, "Location map"]);
      extras.hidden = !figs.length;
      extras.innerHTML = figs
        .map(([src, cap]) => '<figure><img src="assets/booking/' + src + '" alt="' + esc(site.name + " — " + cap) + '" loading="lazy" /><figcaption>' + esc(cap) + "</figcaption></figure>")
        .join("");
    }

    spec.innerHTML = details(site)
      .filter(([, html]) => html)
      .map(([k, html]) => '<div class="spec-row"><dt>' + k + "</dt><dd>" + html + "</dd></div>")
      .join("");

    rates.innerHTML = rateCards(site)
      .map((r) =>
        '<div class="rate"><div class="rate-head"><span>' + esc(r.label) + "</span>" + CHEVRON + "</div>" +
        '<p class="rate-price">' + r.price + "</p>" + (r.note ? '<p class="rate-note">' + esc(r.note) + "</p>" : "") + "</div>")
      .join("");

    if (note) {
      note.hidden = !site.note;
      note.textContent = site.note || "";
    }

    if (bookBtn) {
      const label = site.name.includes(site.code) ? site.name : site.name + " (" + site.code + ")";
      bookBtn.dataset.site = label;
      const kind = KIND;
      const subject = "Booking inquiry: " + label;
      const body =
        "Hi DOOH Philippines,\n\nI'd like to book this site:\n\nSite: " + label + "\nType: " + kind +
        "\nBrand / company:\nPreferred start date:\nDuration:\n\nThank you!";
      bookBtn.href = "mailto:" + BOOKING_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    }

    document.title = site.name + " \u2014 " + KIND + " Booking | DOOH Philippines";
    prev.disabled = index === 0;
    next.disabled = index === SITES.length - 1;

    if (push) history.replaceState(null, "", "#" + site.code);
  }

  if (bookBtn) {
    bookBtn.addEventListener("click", (e) => {
      e.preventDefault();
      openContactPopup(bookBtn.dataset.site || "", bookBtn.href, bookBtn);
    });
  }

  select.addEventListener("change", () => show(indexOfCode(select.value), { push: true }));
  prev.addEventListener("click", () => show(current - 1, { push: true }));
  next.addEventListener("click", () => show(current + 1, { push: true }));

  window.addEventListener("hashchange", () => {
    const i = indexOfCode(location.hash.slice(1));
    if (i > -1) show(i);
  });

  const start = indexOfCode(location.hash.slice(1));
  show(start > -1 ? start : 0);
}

/* Booking hub: live site counts, and forward old #CODE links to the right page */
function initBookingHub() {
  const hub = document.getElementById("bookingHub");
  if (!hub) return;

  const counts = {
    static: typeof STATIC_SITES !== "undefined" ? STATIC_SITES.length : null,
    led: typeof LED_SITES !== "undefined" ? LED_SITES.length : null,
    lamppost: typeof LAMPPOST_SITES !== "undefined" ? LAMPPOST_SITES.length : null,
    lightbox: typeof LIGHTBOX_SITES !== "undefined" ? LIGHTBOX_SITES.length : null,
  };
  hub.querySelectorAll("[data-count]").forEach((el) => {
    const n = counts[el.dataset.count];
    if (n) el.textContent = n;
  });

  const raw = location.hash.slice(1).toUpperCase();
  const code = LEGACY_CODES[raw] || raw;
  if (!code) return;
  if (typeof LED_SITES !== "undefined" && LED_SITES.some((s) => s.code === code)) location.replace("booking-led.html#" + code);
  else if (typeof STATIC_SITES !== "undefined" && STATIC_SITES.some((s) => s.code === code)) location.replace("booking-static.html#" + code);
  else if (typeof LAMPPOST_SITES !== "undefined" && LAMPPOST_SITES.some((s) => s.code === code)) location.replace("booking-lamppost.html#" + code);
  else if (typeof LIGHTBOX_SITES !== "undefined" && LIGHTBOX_SITES.some((s) => s.code === code)) location.replace("booking-lightbox.html#" + code);
}

/* ---------- 8. Motion: scroll progress, reveal on scroll, count-up, hero parallax ---------- */
function initMotion() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Scroll progress bar
  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  const skyline = document.querySelector(".hero-skyline");
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
      if (skyline && !reduce && window.scrollY < window.innerHeight * 1.5) skyline.style.setProperty("--py", window.scrollY * 0.08 + "px");
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (reduce || !("IntersectionObserver" in window)) return;

  // Tag elements, then reveal them as they enter the viewport
  const groups = [
    ".offer-title", ".offer-card", ".nation-head", ".stat", ".shine-photos img", ".shine-copy", ".clients-title", ".client-grid li",
    ".footer-inner > *", ".hub-lead", ".hub-card", ".contact-intro", ".contact-card", ".booking-grid > *", ".rate",
    ".locations-section-heading", ".location-card", ".about-gallery img", ".about-copy", ".mv-card", ".services-inner > *",
    ".leader-photo", ".leader-copy", ".team-card", ".media-finder__panel", ".finder-map"
  ];
  const targets = [];
  groups.forEach((sel) => {
    document.querySelectorAll(sel).forEach((el, i) => {
      if (el.classList.contains("reveal")) return;
      el.classList.add("reveal");
      el.style.setProperty("--i", String(i % 6));
      targets.push(el);
    });
  });
  document.documentElement.classList.add("js-reveal");

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      io.unobserve(entry.target);
      if (entry.target.classList.contains("stat")) countUp(entry.target.querySelector(".stat-count"));
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  targets.forEach((el) => io.observe(el));
  // Safety net: never leave content hidden
  setTimeout(() => targets.forEach((el) => el.classList.add("is-in")), 8000);
}

// "1,500,000+ vehicles/day" counts up from 0, keeping its text
function countUp(el) {
  if (!el || el.dataset.counted) return;
  el.dataset.counted = "1";
  const m = /^([\d,]+)(.*)$/.exec(el.textContent.trim());
  if (!m) return;
  const end = parseInt(m[1].replace(/,/g, ""), 10);
  const rest = m[2];
  const t0 = performance.now();
  const DUR = 1400;
  const step = (now) => {
    const k = Math.min((now - t0) / DUR, 1);
    const eased = 1 - Math.pow(1 - k, 3);
    el.textContent = Math.round(end * eased).toLocaleString("en-US") + rest;
    if (k < 1) requestAnimationFrame(step);
    else el.textContent = m[1] + rest;
  };
  requestAnimationFrame(step);
}

/* ---------- 9. "Book this site" pop-up: phone + email ---------- */
const BOOKING_PHONE = "0917 531 4403";
const BOOKING_PHONE_TEL = "+639175314403";

function openContactPopup(siteLabel, mailtoHref, opener) {
  // Gmail compose with the recipient, subject (site name + code) and body already filled in
  const q = new URLSearchParams(mailtoHref.slice(mailtoHref.indexOf("?") + 1));
  const gmailHref = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(BOOKING_EMAIL) +
    "&su=" + encodeURIComponent(q.get("subject") || "Booking inquiry") + "&body=" + encodeURIComponent(q.get("body") || "");
  const old = document.getElementById("contactPopup");
  if (old) old.remove();

  const wrap = document.createElement("div");
  wrap.className = "popup";
  wrap.id = "contactPopup";
  wrap.innerHTML =
    '<div class="popup__card" role="dialog" aria-modal="true" aria-labelledby="popupTitle">' +
    '<button type="button" class="popup__close" aria-label="Close">&times;</button>' +
    '<p class="popup__eyebrow">Book this site</p>' +
    '<h2 class="popup__title" id="popupTitle">Contact us to book</h2>' +
    (siteLabel ? '<p class="popup__site"></p>' : "") +
    '<div class="popup__row"><div><span class="popup__label">Call or Viber</span>' +
    '<a class="popup__value" href="tel:' + BOOKING_PHONE_TEL + '">' + BOOKING_PHONE + "</a></div>" +
    '<button type="button" class="popup__copy" data-copy="' + BOOKING_PHONE + '">Copy</button></div>' +
    '<div class="popup__row"><div><span class="popup__label">Email</span>' +
    '<a class="popup__value" href="' + mailtoHref.replace(/"/g, "&quot;") + '">' + BOOKING_EMAIL + "</a></div>" +
    '<button type="button" class="popup__copy" data-copy="' + BOOKING_EMAIL + '">Copy</button></div>' +
    '<div class="popup__actions"><a class="btn-book" href="tel:' + BOOKING_PHONE_TEL + '">Call now</a>' +
    '<a class="popup__ghost" href="' + mailtoHref.replace(/"/g, "&quot;") + '">Send email</a></div>' +
    '<p class="popup__alt">Opens your email app (Mail, Gmail, Outlook&hellip;) with the subject filled in. On a computer without one, <a href="' + gmailHref.replace(/"/g, "&quot;") + '" target="_blank" rel="noopener">open Gmail on the web</a>.</p>' +
    "</div>";
  if (siteLabel) wrap.querySelector(".popup__site").textContent = siteLabel;
  document.body.appendChild(wrap);
  document.body.classList.add("is-locked");
  requestAnimationFrame(() => wrap.classList.add("is-open"));

  const card = wrap.querySelector(".popup__card");
  const close = () => {
    document.removeEventListener("keydown", onKey);
    document.body.classList.remove("is-locked");
    wrap.classList.remove("is-open");
    setTimeout(() => wrap.remove(), 250);
    if (opener) opener.focus();
  };
  const onKey = (e) => {
    if (e.key === "Escape") return close();
    if (e.key !== "Tab") return;
    const f = card.querySelectorAll("a[href], button");
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };
  document.addEventListener("keydown", onKey);
  wrap.addEventListener("click", (e) => { if (e.target === wrap) close(); });
  wrap.querySelector(".popup__close").addEventListener("click", close);
  wrap.querySelectorAll(".popup__copy").forEach((btn) =>
    btn.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(btn.dataset.copy); btn.textContent = "Copied!"; }
      catch (err) { btn.textContent = "Press Ctrl+C"; }
      setTimeout(() => { btn.textContent = "Copy"; }, 1600);
    })
  );
  wrap.querySelector(".popup__close").focus();
}

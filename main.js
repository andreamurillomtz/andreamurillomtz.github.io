/* ==========================================================================
   main.js — builds the pages from content.js.
   Shared by index.html (home) and projects.html (all projects): each part
   below only runs if the page has a place for it.
   You normally do not need to edit this file. To change text, edit content.js.
   ========================================================================== */

(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const fill = (id, html) => { const node = $(id); if (node) node.innerHTML = html; return node; };
  const link = (label, url) =>
    `<a href="${url}"${/^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ""}>${label}</a>`;
  const titled = (title, url) => (url ? link(title, url) : title);
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const onHome = !!$("home");

  /* ---- Simple text slots: <span data-fill="name"> gets SITE.name ---------- */
  if (onHome) document.title = SITE.pageTitle || SITE.name;
  document.querySelectorAll("[data-fill]").forEach((node) => {
    node.textContent = SITE[node.dataset.fill] || "";
  });

  /* ---- Top: monogram, name (one word per line), portrait --------------------- */
  const words = SITE.name.split(/\s+/);
  fill("monogram", words.map((w) => w[0]).join(""));
  fill("hero-name", words.map((w) => `<span>${w}</span>`).join(" "));
  fill("portrait", `<div class="portrait-fill">${SITE.photo
    ? `<img src="${SITE.photo}" alt="${SITE.photoAlt || ""}">`
    : "<span>Your portrait goes here</span>"}</div>`);
  fill("stats", (SITE.stats || []).map((s) => `
    <li><strong>${s.title}</strong><span>${s.label}</span></li>`).join(""));

  /* ---- Projects: the same cards on the home scroller and the all-projects page -- */
  const cards = SITE.projects.map((p) => `
    <li>
      <div class="pic${p.image ? " has-img" : ""}">${p.image
        ? `<img src="${p.image}" alt="${p.imageAlt || p.title}" loading="lazy">`
        : `<span>${p.title}</span>`}</div>
      <h3>${titled(p.title, p.url)}</h3>
      <p class="kind">${[p.date, p.tools].filter(Boolean).join(" / ")}</p>
      <p>${p.text}</p>
    </li>`).join("");
  fill("all-projects-list", cards);

  // A sideways strip with Previous / Next buttons and arrow keys.
  function scroller(stripId, prevId, nextId, itemSelector) {
    const strip = $(stripId);
    if (!strip) return;
    const step = (dir) => {
      const item = strip.querySelector(itemSelector);
      if (!item) return;
      const gap = parseFloat(getComputedStyle(strip).columnGap) || 16;
      strip.scrollBy({ left: dir * (item.offsetWidth + gap), behavior: calm ? "auto" : "smooth" });
    };
    $(prevId).addEventListener("click", () => step(-1));
    $(nextId).addEventListener("click", () => step(1));
    strip.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    });
  }
  if (fill("projects-list", cards)) scroller("projects-list", "projects-prev", "projects-next", "li");

  /* ---- Photo gallery (only entries that have a src) ------------------------------ */
  if ($("photos")) {
    const photos = (SITE.gallery || []).filter((g) => g.src);
    if (!photos.length) $("photos").hidden = true;
    fill("gallery", photos.map((g) => `
      <figure>
        <img src="${g.src}" alt="${g.alt || g.caption || ""}" loading="lazy">
        <figcaption>${g.caption || ""}</figcaption>
      </figure>`).join(""));
    scroller("gallery", "gallery-prev", "gallery-next", "figure");
  }

  /* ---- About, experience, recognition, leadership ---------------------------------- */
  const factRows = (rows) => rows.map((f) => `<dt>${f.label}</dt><dd>${f.value}</dd>`).join("");
  fill("about-text", SITE.about.map((p) => `<p>${p}</p>`).join(""));
  fill("facts", factRows(SITE.facts));

  fill("experience-list", SITE.experience.map((e) => `
    <li>
      <div class="when">${e.dates}</div>
      <div>
        <h3>${e.title}</h3>
        <p class="place">${e.place}</p>
        <p>${e.text}</p>
      </div>
    </li>`).join(""));

  fill("awards-list", SITE.awards.map((a) => `
    <li><span class="year">${a.year}</span><span>${a.text}</span></li>`).join(""));
  fill("publications-list", SITE.publications.map((p) => `
    <li>
      <div>${p.authors}</div>
      <div class="title">${titled(p.title, p.url)}</div>
      <span class="venue">${p.venue}</span>
    </li>`).join(""));
  fill("press-list", SITE.press.map((p) => `
    <li>${link(p.title, p.url)}<span class="source">${p.source}</span></li>`).join(""));

  fill("leadership-list", SITE.leadership.map((l) => `
    <li><h3>${l.role}</h3><p class="org">${l.org}</p><p>${l.text}</p></li>`).join(""));
  fill("outside-list", factRows(SITE.outside));

  /* ---- Quote and contact ----------------------------------------------------------------- */
  if ($("quote")) {
    const q = SITE.quote || {};
    if (!q.text) $("quote").hidden = true;
    else { $("quote-text").textContent = "\u201C" + q.text + "\u201D"; $("quote-source").textContent = q.source || ""; }
  }
  if ($("email-button")) {
    $("email-button").href = "mailto:" + SITE.email;
    $("contact-email").textContent = SITE.email;
    const contactLinks = SITE.links.map((l) => link(l.label, l.url));
    if (SITE.resumeFile) contactLinks.push(link("Download CV", SITE.resumeFile));
    fill("contact-links", contactLinks.join(""));
  }

  /* ==========================================================================
     Light / dark switch. The site always opens in light. If a visitor presses
     Dark, their choice is remembered in this browser.
     ========================================================================== */
  const root = document.documentElement;
  const toggle = $("theme-toggle");
  const currentTheme = () => root.dataset.theme || "light";
  const labelToggle = () => { toggle.textContent = currentTheme() === "dark" ? "Light" : "Dark"; };
  toggle.addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable: fine */ }
    labelToggle();
  });
  labelToggle();

  /* ---- Menu marks the section being read (home page) --------------------------------------- */
  if (onHome && "IntersectionObserver" in window) {
    const navLinks = document.querySelectorAll(".top nav a");
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => {
          if (a.getAttribute("href") === "#" + entry.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    document.querySelectorAll("section[id]").forEach((s) => spy.observe(s));
  }
})();

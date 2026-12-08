(function () {
  "use strict";

  const config = window.BIRTHDAY_CONFIG;
  if (!config) return;

  const STORAGE_THEME_KEY = "bday_editorial_theme_v1";

  const $ = (id) => document.getElementById(id);

  /* ------------------------------------------------------------------------
     Utility: Safe HTML / Image Fallback
     ------------------------------------------------------------------------ */
  function attachImageWithFallback(imgEl, src, alt, fallbackIndex, fallbackLabel, lazy = false) {
    imgEl.alt = alt || "";
    if (lazy) {
      imgEl.loading = "lazy";
      imgEl.decoding = "async";
    }
    if (!src) {
      replaceWithFallback(imgEl, fallbackIndex, fallbackLabel);
      return;
    }

    imgEl.addEventListener(
      "error",
      () => {
        replaceWithFallback(imgEl, fallbackIndex, fallbackLabel);
      },
      { once: true }
    );
    imgEl.src = encodeURI(src);
  }

  function replaceWithFallback(imgEl, indexText, labelText) {
    const parent = imgEl.parentElement;
    if (!parent || parent.querySelector(".photo-fallback")) return;
    imgEl.remove();

    const fallback = document.createElement("div");
    fallback.className = "photo-fallback";

    const idx = document.createElement("span");
    idx.className = "photo-fallback-index";
    idx.textContent = indexText || "Fig.";

    const lbl = document.createElement("span");
    lbl.className = "photo-fallback-label";
    lbl.textContent = labelText || "Add your photo in content.js";

    fallback.append(idx, lbl);
    parent.appendChild(fallback);
  }

  /* ------------------------------------------------------------------------
     Hydrate Page Content from BIRTHDAY_CONFIG
     ------------------------------------------------------------------------ */
  function renderHighlightedHeadline(headline, nameToken) {
    const el = $("heroHeadline");
    el.textContent = "";
    if (!headline) return;
    const match = headline.match(/(Satheesani+)/i);
    if (!match || match.index === undefined) {
      el.textContent = headline;
      return;
    }
    const before = headline.slice(0, match.index);
    const matched = match[0];
    const after = headline.slice(match.index + matched.length);
    if (before) el.appendChild(document.createTextNode(before));
    const mark = document.createElement("mark");
    mark.className = "hero-highlight";
    mark.textContent = matched;
    el.appendChild(mark);
    if (after) el.appendChild(document.createTextNode(after));
  }

  function hydrateContent() {
    document.title = `${config.celebrationTitle || `Happy Birthday, ${config.brotherName}`} — Editorial Tribute`;

    $("brandMonogram").textContent = config.monogram || config.brotherName.charAt(0).toUpperCase();
    $("brandEdition").textContent = config.editionLabel;

    $("heroEyebrow").textContent = config.heroEyebrow;
    $("heroDate").textContent = config.birthdayDate;
    $("heroMilestone").textContent = config.ageOrMilestone;
    renderHighlightedHeadline(config.heroHeadline, config.brotherName);
    $("heroSubtitle").textContent = config.heroSubtitle;

    const heroPhoto = config.heroPhoto || {};
    $("heroCaption").textContent = "";
    $("heroYear").textContent = heroPhoto.date || heroPhoto.year || "";
    attachImageWithFallback(
      $("heroImg"),
      heroPhoto.src,
      heroPhoto.alt || config.brotherName,
      "Fig. 01",
      heroPhoto.date || config.birthdayDate
    );

    // Prologue
    $("prologueLabel").textContent = config.prologue.label;
    $("prologueQuote").textContent = `“${config.prologue.quote}”`;
    $("prologueNote").textContent = config.prologue.note;

    // Timeline
    $("timelineLabel").textContent = config.timelineSection.label;
    $("timelineTitle").textContent = config.timelineSection.title;
    $("timelineSubtitle").textContent = config.timelineSection.subtitle;
    renderTimeline();

    // Gallery
    $("galleryLabel").textContent = config.gallerySection.label;
    $("galleryTitle").textContent = config.gallerySection.title;
    $("gallerySubtitle").textContent = config.gallerySection.subtitle;
    renderGallery();

    // Letter & Card
    $("letterLabel").textContent = config.letterSection.label;
    $("letterTitle").textContent = config.letterSection.title;
    $("letterSubtitle").textContent = config.letterSection.subtitle;

    $("cardFrontEyebrow").textContent = config.card.frontEyebrow;
    $("cardFrontTitle").textContent = config.card.frontTitle;
    $("cardFrontSubtitle").textContent = config.card.frontSubtitle;
    $("sealInitial").textContent = config.card.sealInitial || config.monogram || "S";
    $("letterDateTag").textContent = config.birthdayDate;
    $("letterSalutation").textContent = config.card.salutation;
    $("letterClosing").textContent = config.card.closing;
    $("letterSignature").textContent = config.card.signature;

    const paragraphsContainer = $("letterParagraphs");
    paragraphsContainer.innerHTML = "";
    (config.card.paragraphs || []).forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      paragraphsContainer.appendChild(p);
    });

    // Footer
    $("footerMonogram").textContent = config.monogram || config.brotherName.charAt(0).toUpperCase();
    $("footerText").textContent = `Crafted with love for ${config.brotherName} · ${config.birthdayDate}`;
  }

  /* ------------------------------------------------------------------------
     Timeline Rendering
     ------------------------------------------------------------------------ */
  function renderTimeline() {
    const container = $("timelineList");
    container.innerHTML = "";

    (config.timeline || []).forEach((item, index) => {
      const article = document.createElement("article");
      article.className = "timeline-item reveal";

      const meta = document.createElement("div");
      meta.className = "timeline-meta";

      const chap = document.createElement("p");
      chap.className = "timeline-chapter";
      chap.textContent = item.chapter || String(index + 1).padStart(2, "0");

      const year = document.createElement("p");
      year.className = "timeline-year";
      year.textContent = item.year || "";

      const range = document.createElement("p");
      range.className = "timeline-location";
      range.textContent = item.dateRange || "";

      meta.append(chap, year, range);

      const figure = document.createElement("figure");
      const washiColors = ["washi-coral", "washi-yellow", "washi-blue", "washi-mint"];
      figure.className = `timeline-figure polaroid ${index % 2 === 0 ? "polaroid-tilt-left" : "polaroid-tilt-right"}`;

      const tape = document.createElement("span");
      tape.className = `washi-tape ${washiColors[index % washiColors.length]}`;
      tape.setAttribute("aria-hidden", "true");

      const frame = document.createElement("div");
      frame.className = "frame";
      const img = document.createElement("img");
      frame.appendChild(img);

      const photo = item.photo || {};
      attachImageWithFallback(
        img,
        photo.src,
        photo.alt || `${item.year} memory`,
        item.year || `Ch. ${index + 1}`,
        photo.date || item.year,
        true
      );

      const figcaption = document.createElement("figcaption");
      figcaption.className = "polaroid-caption polaroid-caption-timeline";
      const dateSpan = document.createElement("span");
      dateSpan.className = "polaroid-date";
      dateSpan.textContent = photo.date || item.year || "";
      figcaption.append(dateSpan);

      figure.append(tape, frame, figcaption);
      article.append(meta, figure);
      container.appendChild(article);
    });
  }

  /* ------------------------------------------------------------------------
     Gallery & Editorial Lightbox
     ------------------------------------------------------------------------ */
  let activeCategory = "All";
  let visibleGalleryIndices = [];
  let currentLightboxPos = 0;

  function renderGallery() {
    const items = config.gallery || [];
    const filtersEl = $("galleryFilters");
    const gridEl = $("galleryGrid");

    const categories = ["All", ...new Set(items.map((item) => item.category).filter(Boolean))];
    filtersEl.innerHTML = "";

    categories.forEach((category) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-btn${category === activeCategory ? " active" : ""}`;
      btn.textContent = category;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(category === activeCategory));
      btn.addEventListener("click", () => {
        activeCategory = category;
        filtersEl.querySelectorAll(".filter-btn").forEach((b) => {
          const isMatch = b.textContent === category;
          b.classList.toggle("active", isMatch);
          b.setAttribute("aria-selected", String(isMatch));
        });
        applyGalleryFilter();
      });
      filtersEl.appendChild(btn);
    });

    gridEl.innerHTML = "";
    const washiColors = ["washi-yellow", "washi-coral", "washi-blue", "washi-mint"];
    items.forEach((item, idx) => {
      const figure = document.createElement("figure");
      const tiltClass = idx % 3 === 0 ? "polaroid-tilt-left" : idx % 3 === 1 ? "polaroid-tilt-right" : "polaroid-tilt-soft";
      figure.className = `gallery-card polaroid ${tiltClass} reveal`;
      figure.dataset.category = item.category || "All";
      figure.dataset.aspect = item.aspect || "portrait";
      figure.dataset.index = String(idx);
      figure.tabIndex = 0;
      figure.setAttribute("role", "button");
      figure.setAttribute("aria-label", `View photo from ${item.date || item.category || idx + 1}`);

      const tape = document.createElement("span");
      tape.className = `washi-tape ${washiColors[idx % washiColors.length]}`;
      tape.setAttribute("aria-hidden", "true");

      const frame = document.createElement("div");
      frame.className = "frame";
      const img = document.createElement("img");
      frame.appendChild(img);
      attachImageWithFallback(
        img,
        item.src,
        `Photo from ${item.date || item.category || ""}`,
        item.date || `${String(idx + 1).padStart(2, "0")}`,
        item.category || "",
        true
      );

      const meta = document.createElement("figcaption");
      meta.className = "polaroid-caption";

      const dateLabel = document.createElement("span");
      dateLabel.className = "polaroid-date";
      dateLabel.textContent = item.date || item.year || "";

      meta.append(dateLabel);
      figure.append(tape, frame, meta);

      const openHandler = () => openLightboxByItemIndex(idx);
      figure.addEventListener("click", openHandler);
      figure.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });

      gridEl.appendChild(figure);
    });

    applyGalleryFilter();
  }

  function applyGalleryFilter() {
    const cards = Array.from(document.querySelectorAll(".gallery-card"));
    visibleGalleryIndices = [];

    cards.forEach((card) => {
      const match = activeCategory === "All" || card.dataset.category === activeCategory;
      card.classList.toggle("is-hidden", !match);
      if (match) {
        visibleGalleryIndices.push(Number(card.dataset.index));
      }
    });
  }

  function openLightboxByItemIndex(itemIndex) {
    const pos = visibleGalleryIndices.indexOf(itemIndex);
    currentLightboxPos = pos >= 0 ? pos : 0;
    updateLightboxView();
    $("lightbox").hidden = false;
    document.body.style.overflow = "hidden";
    $("lightboxClose").focus();
  }

  function closeLightbox() {
    $("lightbox").hidden = true;
    document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    if (!visibleGalleryIndices.length) return;
    currentLightboxPos =
      (currentLightboxPos + delta + visibleGalleryIndices.length) % visibleGalleryIndices.length;
    updateLightboxView();
  }

  function updateLightboxView() {
    const items = config.gallery || [];
    const itemIndex = visibleGalleryIndices[currentLightboxPos] ?? 0;
    const item = items[itemIndex];
    if (!item) return;

    const lbImg = $("lightboxImg");
    lbImg.src = encodeURI(item.src);
    lbImg.alt = `Photo from ${item.date || item.category || ""}`;

    $("lightboxCaptionText").textContent = item.date || "";
    $("lightboxYear").textContent = "";
    $("lightboxCounter").textContent = `${String(currentLightboxPos + 1).padStart(2, "0")} / ${String(
      visibleGalleryIndices.length
    ).padStart(2, "0")}`;
  }

  function setupLightboxEvents() {
    $("lightboxClose").addEventListener("click", closeLightbox);
    $("lightboxBackdrop").addEventListener("click", closeLightbox);
    $("lightboxPrev").addEventListener("click", () => stepLightbox(-1));
    $("lightboxNext").addEventListener("click", () => stepLightbox(1));
    $("lightboxMobilePrev").addEventListener("click", () => stepLightbox(-1));
    $("lightboxMobileNext").addEventListener("click", () => stepLightbox(1));

    // Touch swipe support for iPhone / mobile gallery viewing
    const figure = $("lightboxFigure");
    let touchStartX = 0;
    let touchStartY = 0;
    figure.addEventListener(
      "touchstart",
      (e) => {
        if (!e.touches.length) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );
    figure.addEventListener(
      "touchend",
      (e) => {
        if (!e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
          stepLightbox(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );

    document.addEventListener("keydown", (e) => {
      if ($("lightbox").hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });
  }

  /* ------------------------------------------------------------------------
     Interactive Digital Birthday Card
     ------------------------------------------------------------------------ */
  function setupBirthdayCard() {
    const cover = $("cardCover");
    const sheet = $("letterSheet");
    const openBtn = $("openCardBtn");
    const closeBtn = $("closeCardBtn");
    let hasCelebratedOnOpen = false;

    openBtn.addEventListener("click", () => {
      cover.hidden = true;
      sheet.hidden = false;
      if (!hasCelebratedOnOpen) {
        hasCelebratedOnOpen = true;
        launchConfetti(70);
      }
      sheet.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    closeBtn.addEventListener("click", () => {
      sheet.hidden = true;
      cover.hidden = false;
    });
  }

  /* ------------------------------------------------------------------------
     Theme Switcher (Editorial Paper / Ink Mode)
     ------------------------------------------------------------------------ */
  function setupTheme() {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    const initial = saved || config.defaultTheme || "light";
    applyTheme(initial);

    $("themeToggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem(STORAGE_THEME_KEY, next);
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    $("themeLabel").textContent = theme === "dark" ? "Day" : "Night";
    const meta = $("themeColorMeta");
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#1b2130" : "#fff7e6");
    }
  }

  /* ------------------------------------------------------------------------
     Mobile Nav & Scroll Progress & Reveal Animations
     ------------------------------------------------------------------------ */
  function setupNavigationAndScroll() {
    const mobileBtn = $("mobileMenuBtn");
    const mobileNav = $("mobileNav");

    mobileBtn.addEventListener("click", () => {
      const isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      mobileBtn.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.hidden = true;
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", (e) => {
      if (mobileNav.hidden) return;
      const header = $("top");
      if (header && !header.contains(e.target)) {
        mobileNav.hidden = true;
        mobileBtn.setAttribute("aria-expanded", "false");
      }
    });

    const progressBar = $("scrollProgress");
    window.addEventListener(
      "scroll",
      () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
        progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
      },
      { passive: true }
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Subtle Editorial Confetti (Champagne Gold, Ivory, Terracotta & Charcoal)
     ------------------------------------------------------------------------ */
  let confettiParticles = [];
  let confettiAnimId = null;

  function launchConfetti(count = 85) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = $("confettiCanvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const palette = ["#ff6b5b", "#ffe066", "#4da6ff", "#34d399", "#a78bfa", "#ff9f43"];

    for (let i = 0; i < count; i++) {
      confettiParticles.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 120,
        w: 6 + Math.random() * 6,
        h: 3 + Math.random() * 4,
        vx: (Math.random() - 0.5) * 3.2,
        vy: 2.2 + Math.random() * 3.4,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.14,
        color: palette[Math.floor(Math.random() * palette.length)],
        alpha: 0.92
      });
    }

    if (!confettiAnimId) {
      animateConfetti(canvas, ctx);
    }
  }

  function animateConfetti(canvas, ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confettiParticles = confettiParticles.filter((p) => p.alpha > 0.02 && p.y < canvas.height + 40);

    confettiParticles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.035;
      p.rot += p.vRot;
      if (p.y > canvas.height * 0.72) {
        p.alpha -= 0.025;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    if (confettiParticles.length > 0) {
      confettiAnimId = requestAnimationFrame(() => animateConfetti(canvas, ctx));
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confettiAnimId = null;
    }
  }

  /* ------------------------------------------------------------------------
     Initialize
     ------------------------------------------------------------------------ */
  hydrateContent();
  setupTheme();
  setupBirthdayCard();
  setupLightboxEvents();
  setupNavigationAndScroll();

  $("celebrateBtn").addEventListener("click", () => launchConfetti(95));
})();

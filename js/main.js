/* =========================================================
   BOUTIQUE GABI — Interações
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Header: sombra ao rolar ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Menu mobile ---------- */
  const burger = document.querySelector(".burger");
  const drawer = document.querySelector(".mobile-drawer");
  const drawerClose = document.querySelector(".drawer-close");
  const scrim = document.querySelector(".mobile-drawer .scrim");

  function openDrawer() {
    drawer && drawer.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    drawer && drawer.classList.remove("is-open");
    document.body.style.overflow = "";
  }
  burger && burger.addEventListener("click", openDrawer);
  drawerClose && drawerClose.addEventListener("click", closeDrawer);
  scrim && scrim.addEventListener("click", closeDrawer);
  document.querySelectorAll(".drawer-nav a").forEach((a) =>
    a.addEventListener("click", closeDrawer)
  );

  /* ---------- Fallback elegante para imagens quebradas ---------- */
  document.querySelectorAll(".media img").forEach((img) => {
    img.addEventListener("error", () => {
      const wrap = img.closest(".media");
      if (wrap) wrap.classList.add("media--fallback");
    });
    if (img.complete && img.naturalWidth === 0) {
      const wrap = img.closest(".media");
      if (wrap) wrap.classList.add("media--fallback");
    }
  });

  /* ---------- Reveal ao rolar ---------- */
  const revealEls = document.querySelectorAll(".reveal, .reveal-stagger");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Favoritos (heart toggle) ---------- */
  let favCount = 0;
  const favCountEl = document.querySelector("[data-fav-count]");
  document.querySelectorAll(".fav-btn, .pdp-fav").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("is-active");
      favCount += btn.classList.contains("is-active") ? 1 : -1;
      favCount = Math.max(favCount, 0);
      if (favCountEl) favCountEl.textContent = favCount;
    });
  });

  /* ---------- Sacola (contador simples de demonstração) ---------- */
  let bagCount = parseInt(
    document.querySelector("[data-bag-count]")?.textContent || "0",
    10
  );
  const bagCountEl = document.querySelector("[data-bag-count]");
  function addToBag() {
    bagCount += 1;
    if (bagCountEl) bagCountEl.textContent = bagCount;
    const bagBtn = document.querySelector(".icon-btn.bag");
    if (bagBtn) {
      bagBtn.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.18)" },
          { transform: "scale(1)" },
        ],
        { duration: 420, easing: "cubic-bezier(0.22,1,0.36,1)" }
      );
    }
  }
  document
    .querySelectorAll(".quick-add button, .add-to-bag")
    .forEach((btn) => btn.addEventListener("click", addToBag));

  /* ---------- Filtros / pills (estado visual) ---------- */
  document.querySelectorAll(".pill-row, .filter-group").forEach((group) => {
    group.addEventListener("click", (e) => {
      const target = e.target.closest(".pill, .filter-chip");
      if (!target) return;
      group
        .querySelectorAll(".pill, .filter-chip")
        .forEach((el) => el.classList.remove("is-active"));
      target.classList.add("is-active");
    });
  });

  /* ---------- Accordion (página de produto) ---------- */
  document.querySelectorAll(".accordion-head").forEach((head) => {
    head.addEventListener("click", () => {
      const item = head.closest(".accordion-item");
      const wasOpen = item.classList.contains("is-open");
      item
        .parentElement.querySelectorAll(".accordion-item")
        .forEach((i) => i.classList.remove("is-open"));
      if (!wasOpen) item.classList.add("is-open");
    });
  });

  /* ---------- Galeria da página de produto ---------- */
  const mainMedia = document.querySelector(".pdp-main-media .media img");
  document.querySelectorAll(".pdp-thumbs .media").forEach((thumb) => {
    thumb.addEventListener("click", () => {
      document
        .querySelectorAll(".pdp-thumbs .media")
        .forEach((t) => t.classList.remove("is-active"));
      thumb.classList.add("is-active");
      const src = thumb.querySelector("img")?.getAttribute("src");
      if (mainMedia && src) mainMedia.setAttribute("src", src);
    });
  });

  /* ---------- Seletor de quantidade ---------- */
  document.querySelectorAll(".qty-stepper").forEach((stepper) => {
    const display = stepper.querySelector("span");
    let qty = parseInt(display?.textContent || "1", 10);
    stepper.querySelectorAll("button").forEach((btn, i) => {
      btn.addEventListener("click", () => {
        qty = i === 0 ? Math.max(1, qty - 1) : qty + 1;
        if (display) display.textContent = qty;
      });
    });
  });

  /* ---------- Swatches (variações) ---------- */
  document.querySelectorAll(".swatch-row").forEach((row) => {
    row.addEventListener("click", (e) => {
      const target = e.target.closest(".swatch");
      if (!target) return;
      row
        .querySelectorAll(".swatch")
        .forEach((s) => s.classList.remove("is-active"));
      target.classList.add("is-active");
    });
  });

  /* ---------- Newsletter ---------- */
  document.querySelectorAll(".news-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input");
      const success = form.parentElement.querySelector(".news-success");
      if (input && input.value.trim()) {
        form.hidden = true;
        if (success) success.hidden = false;
      }
    });
  });
})();

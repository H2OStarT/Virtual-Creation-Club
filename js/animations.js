/* ==========================================================================
   V-Lab — restrained scroll choreography
   - IntersectionObserver reveal (one-shot)
   - requestAnimationFrame parallax on dedicated layers only
   - full prefers-reduced-motion and no-IntersectionObserver fallbacks
   ========================================================================== */

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const compactViewport = window.matchMedia("(max-width: 860px)");
let revealObserver = null;
let parallaxLayers = [];
let parallaxTicking = false;

function applyRevealDelays(root = document) {
  root.querySelectorAll("[data-reveal-group]").forEach((group) => {
    [...group.querySelectorAll(".reveal")].forEach((element, index) => {
      element.style.setProperty("--reveal-delay", `${Math.min(index * 90, 450)}ms`);
    });
  });
}

function showAll(root = document) {
  root.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}

function observeWithin(root) {
  if (!revealObserver) return;
  root.querySelectorAll(".reveal:not(.is-visible)").forEach((element) => {
    revealObserver.observe(element);
  });
}

export function refreshReveals() {
  applyRevealDelays();
  if (reducedMotion.matches || !revealObserver) {
    showAll();
    return;
  }
  observeWithin(document);
}

function initReveals() {
  if (!("IntersectionObserver" in window)) {
    document.documentElement.classList.add("animations-fallback");
    showAll();
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -7% 0px", threshold: 0.08 }
  );

  applyRevealDelays();
  observeWithin(document);
}

function collectParallax() {
  parallaxLayers = [...document.querySelectorAll("[data-parallax]")].map((element) => {
    const rect = element.getBoundingClientRect();
    return {
      element,
      factor: Number.parseFloat(element.dataset.parallax) || 0.08,
      baseTop: rect.top + window.scrollY,
      height: rect.height,
    };
  });
}

function updateParallax() {
  parallaxTicking = false;

  if (reducedMotion.matches || compactViewport.matches) {
    parallaxLayers.forEach(({ element }) => {
      element.style.transform = "";
    });
    return;
  }

  const viewportHeight = window.innerHeight;
  const scrollY = window.scrollY;
  parallaxLayers.forEach(({ element, factor, baseTop, height }) => {
    const top = baseTop - scrollY;
    if (top + height < -viewportHeight * 0.2 || top > viewportHeight * 1.2) return;

    const distance = top + height / 2 - viewportHeight / 2;
    const offset = Math.max(-90, Math.min(90, -distance * factor));
    element.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
  });
}

function onParallaxScroll() {
  if (parallaxTicking) return;
  parallaxTicking = true;
  window.requestAnimationFrame(updateParallax);
}

function onParallaxResize() {
  collectParallax();
  onParallaxScroll();
}

function initParallax() {
  collectParallax();
  if (!parallaxLayers.length) return;

  window.addEventListener("scroll", onParallaxScroll, { passive: true });
  window.addEventListener("resize", onParallaxResize, { passive: true });
  updateParallax();
}

function initScrollCue() {
  document.querySelectorAll("[data-scroll-cue]").forEach((cue) => {
    cue.addEventListener("click", (event) => {
      const target = document.querySelector(cue.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({
        behavior: reducedMotion.matches ? "auto" : "smooth",
        block: "start",
      });
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  });
}

export function initAnimations() {
  document.documentElement.classList.add("animations-ready");

  if (reducedMotion.matches) {
    showAll();
  } else {
    initReveals();
  }

  initParallax();
  initScrollCue();

  reducedMotion.addEventListener("change", (event) => {
    if (event.matches) {
      revealObserver?.disconnect();
      showAll();
      parallaxLayers.forEach(({ element }) => {
        element.style.transform = "";
      });
    } else {
      initReveals();
      refreshReveals();
      onParallaxScroll();
    }
  });

  compactViewport.addEventListener("change", onParallaxScroll);

  /* Dynamic areas (team, projects, activities) re-render on language change. */
  document.addEventListener("vlab:languagechange", () => {
    window.requestAnimationFrame(refreshReveals);
  });
}

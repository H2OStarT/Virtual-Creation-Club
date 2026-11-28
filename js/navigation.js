/* ==========================================================================
   V-Lab — navigation, header state and mobile menu
   ========================================================================== */

const MOBILE_BREAKPOINT = 1000;

export function initNavigation() {
  const header = document.querySelector("[data-header], .site-header");
  const toggle = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("#primary-nav");
  if (!header || !toggle || !nav) return;

  const mobileQuery = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`);
  let lastFocused = null;

  const setOpen = (open, { restoreFocus = false } = {}) => {
    document.body.classList.toggle("menu-open", open);
    header.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";

    if (open) {
      lastFocused = document.activeElement;
      const firstLink = nav.querySelector("a");
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => firstLink?.focus({ preventScroll: true }));
      });
      window.setTimeout(() => {
        if (document.body.classList.contains("menu-open")) {
          firstLink?.focus({ preventScroll: true });
        }
      }, 380);
    } else if (restoreFocus && lastFocused) {
      toggle.focus();
      lastFocused = null;
    }
  };

  toggle.addEventListener("click", () => {
    setOpen(!document.body.classList.contains("menu-open"));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("menu-open")) {
      setOpen(false, { restoreFocus: true });
      return;
    }

    if (
      event.key !== "Tab" ||
      !document.body.classList.contains("menu-open") ||
      !mobileQuery.matches
    ) {
      return;
    }

    const focusable = [toggle, ...nav.querySelectorAll("a[href]")].filter(
      (element) => element.offsetParent !== null
    );
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  mobileQuery.addEventListener("change", (event) => {
    if (!event.matches) setOpen(false);
  });

  /* Mark current page if a page forgot the static aria-current attribute. */
  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  nav.querySelectorAll("a[href]").forEach((link) => {
    const hrefFile = link.getAttribute("href")?.split("#")[0].split("/").pop();
    if (hrefFile === currentFile && !link.hasAttribute("aria-current")) {
      link.setAttribute("aria-current", "page");
    }
  });

  /* Header glass state — one rAF read per frame, no layout thrash. */
  let scrollTicking = false;

  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 18);
    scrollTicking = false;
  };

  const onScroll = () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateHeader);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  updateHeader();
}

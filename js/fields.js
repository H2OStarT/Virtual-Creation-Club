/* ==========================================================================
   V-Lab — fields page: synced sticky stage and chapter progression
   ========================================================================== */

import { getLanguage } from "./i18n.js";

export function initFields() {
  const chapters = [...document.querySelectorAll("[data-field-chapter]")];
  const stage = document.querySelector("[data-field-stage]");
  if (!chapters.length || !stage) return;

  const medias = [...stage.querySelectorAll("[data-field-media]")];
  const dots = [...stage.querySelectorAll("[data-field-dot]")];
  const labelZh = stage.querySelector("[data-stage-label-text]");
  const labelEn = stage.querySelector("[data-stage-label-en]");
  const indexLabel = stage.querySelector("[data-stage-index]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeIndex = -1;

  const updateLabel = (index) => {
    const chapter = chapters[index];
    if (!chapter) return;
    const lang = getLanguage();
    const zh = chapter.dataset.stageTitleZh || "";
    const en = chapter.dataset.stageTitleEn || chapter.dataset.stageEn || "";
    if (labelZh) labelZh.textContent = lang === "zh" ? zh : "FIELD";
    if (labelEn) labelEn.textContent = en;
    if (indexLabel) {
      indexLabel.textContent = `${String(index + 1).padStart(2, "0")} / ${String(chapters.length).padStart(2, "0")}`;
    }
  };

  const setActive = (index) => {
    if (index === activeIndex || index < 0 || index >= chapters.length) return;
    activeIndex = index;

    medias.forEach((media, mediaIndex) => {
      media.classList.toggle("is-active", mediaIndex === index);
      media.setAttribute("aria-hidden", String(mediaIndex !== index));
    });

    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === index);
    });

    updateLabel(index);
  };

  setActive(0);

  document.addEventListener("vlab:languagechange", () => {
    if (activeIndex >= 0) updateLabel(activeIndex);
  });

  if (reducedMotion.matches || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (!visible.length) return;
      const index = chapters.indexOf(visible[0].target);
      setActive(index);
    },
    {
      rootMargin: "-38% 0px -42% 0px",
      threshold: [0, 0.2, 0.6, 1],
    }
  );

  chapters.forEach((chapter) => observer.observe(chapter));

  reducedMotion.addEventListener("change", (event) => {
    if (event.matches) observer.disconnect();
  });
}

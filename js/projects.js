/* ==========================================================================
   V-Lab — projects gallery, filtering and detail dialog
   ========================================================================== */

import { categoryLabels, projects } from "./data.js";
import { getLanguage, localized } from "./i18n.js";

const state = {
  filter: "all",
  lastTrigger: null,
};

const copy = {
  zh: {
    sample: "示例内容",
    sampleNote:
      "此条目为版式示例，用于展示作品陈列方式，不代表社团已完成的真实项目。真实作品与成员署名将在资料确认后替换。",
    open: "查看示例作品：",
    imageAltFallback: "作品示例视觉",
    category: "创作领域",
    tags: "技术关键词",
    process: "项目笔记",
    videoTitle: "视频展示区预留",
    videoNote: "待真实作品视频",
    close: "关闭作品详情",
  },
  en: {
    sample: "Sample",
    sampleNote:
      "This entry is a layout sample demonstrating how work will be presented. It does not represent a finished club project. Real work and credits will replace it once confirmed.",
    open: "View sample work: ",
    imageAltFallback: "Sample project visual",
    category: "Field",
    tags: "Keywords",
    process: "Project notes",
    videoTitle: "Video area reserved",
    videoNote: "Awaiting real footage",
    close: "Close project details",
  },
};

const arrowIcon = `
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
    <path d="M4 12L12 4M12 4H5.5M12 4V10.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;

const closeIcon = `
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
    <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
  </svg>`;

function cardMarkup(project, index, lang) {
  const title = localized(project.title, lang);
  const category = categoryLabels[project.category][lang];
  const featured = project.featured && state.filter === "all";
  const eager = project.featured;

  return `
    <article class="project-card${featured ? " project-card--featured" : ""} reveal is-visible" data-project-card data-category="${project.category}">
      <button class="project-card__button" type="button" data-project-id="${project.id}" aria-haspopup="dialog" aria-label="${copy[lang].open}${title}">
        <span class="project-card__media">
          <img src="${project.image}" alt="${project.imageAlt[lang] || copy[lang].imageAltFallback}"
               width="1200" height="900" loading="${eager ? "eager" : "lazy"}" decoding="async">
          <span class="tag tag--warm project-card__badge">${copy[lang].sample}</span>
          <span class="project-card__open-icon" aria-hidden="true">${arrowIcon}</span>
        </span>
        <span class="project-card__info">
          <span class="project-card__title">${title}</span>
          <span class="project-card__category">${category}</span>
        </span>
      </button>
      <p class="project-card__summary">${localized(project.summary, lang)}</p>
    </article>`;
}

function visibleProjects() {
  return state.filter === "all"
    ? projects
    : projects.filter((project) => project.category === state.filter);
}

function renderGrid() {
  const grid = document.querySelector("[data-project-grid]");
  if (!grid) return;
  const lang = getLanguage();
  const items = visibleProjects();
  grid.innerHTML = items.map((project, index) => cardMarkup(project, index, lang)).join("");

  const count = document.querySelector("[data-project-count]");
  if (count) {
    count.textContent = `${String(items.length).padStart(2, "0")} ${
      lang === "zh" ? "件作品" : items.length === 1 ? "ENTRY" : "ENTRIES"
    }`;
  }

  const empty = document.querySelector("[data-projects-empty]");
  if (empty) empty.style.display = items.length ? "none" : "block";

  grid.querySelectorAll("[data-project-id]").forEach((button) => {
    button.addEventListener("click", () => openProject(button.dataset.projectId, button));
  });
}

function renderModal(project, lang) {
  const modal = document.querySelector("[data-project-modal]");
  if (!modal) return;

  const title = localized(project.title, lang);
  const category = categoryLabels[project.category][lang];

  const cover = modal.querySelector("[data-modal-cover]");
  cover.querySelector("img")?.remove();
  cover.insertAdjacentHTML(
    "afterbegin",
    `<img src="${project.image}" alt="${project.imageAlt[lang] || copy[lang].imageAltFallback}" width="1200" height="900" decoding="async">`
  );

  modal.querySelector("[data-modal-badge]").textContent = copy[lang].sample;
  modal.querySelector("[data-modal-title]").innerHTML = `
    ${title}<span>${localized(project.subtitle, lang)}</span>`;

  modal.querySelector("[data-modal-meta]").innerHTML = `
    <span>${category}</span>
    <span>${lang === "zh" ? "概念方向示例" : "Concept study sample"}</span>`;

  modal.querySelector("[data-modal-desc]").innerHTML = project.description[lang]
    .map((paragraph) => `<p>${paragraph}</p>`)
    .join("");

  modal.querySelector("[data-modal-label]").textContent = copy[lang].tags;
  modal.querySelector("[data-modal-tags]").innerHTML = project.tags[lang]
    .map((tag) => `<span class="tag">${tag}</span>`)
    .join("");

  modal.querySelector("[data-modal-note]").textContent = copy[lang].sampleNote;
  modal.querySelector("[data-modal-close]").setAttribute("aria-label", copy[lang].close);

  const video = modal.querySelector("[data-modal-video]");
  video.hidden = !project.videoSlot;
  if (project.videoSlot) {
    video.querySelector("[data-video-title]").textContent = copy[lang].videoTitle;
    video.querySelector("[data-video-note]").textContent = copy[lang].videoNote;
  }
}

function openProject(id, trigger) {
  const modal = document.querySelector("[data-project-modal]");
  const project = projects.find((item) => item.id === id);
  if (!modal || !project) return;

  state.lastTrigger = trigger;
  modal.dataset.currentProject = id;
  renderModal(project, getLanguage());
  if (typeof modal.showModal === "function") {
    modal.showModal();
  } else {
    modal.setAttribute("open", "");
  }
  document.body.classList.add("modal-open");
  modal.querySelector(".project-modal__scroll")?.scrollTo({ top: 0 });
}

function closeProject() {
  const modal = document.querySelector("[data-project-modal]");
  if (!modal) return;
  if (typeof modal.close === "function") modal.close();
  else modal.removeAttribute("open");
}

function initModal() {
  const modal = document.querySelector("[data-project-modal]");
  if (!modal) return;

  modal.querySelectorAll("[data-modal-close]").forEach((button) => {
    button.addEventListener("click", closeProject);
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeProject();
  });

  modal.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    if (state.lastTrigger && document.contains(state.lastTrigger)) {
      state.lastTrigger.focus();
    } else {
      document.querySelector('[data-project-filters] [aria-pressed="true"]')?.focus();
    }
  });

  modal.addEventListener("cancel", () => {
    document.body.classList.remove("modal-open");
  });
}

function initFilters() {
  const toolbar = document.querySelector("[data-project-filters]");
  if (!toolbar) return;

  toolbar.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button || button.getAttribute("aria-pressed") === "true") return;

    state.filter = button.dataset.filter;
    toolbar.querySelectorAll("[data-filter]").forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });

    const grid = document.querySelector("[data-project-grid]");
    grid.classList.add("is-filtering");
    window.setTimeout(() => {
      renderGrid();
      grid.classList.remove("is-filtering");
    }, 180);
  });
}

export function initProjects() {
  if (!document.querySelector("[data-project-grid]")) return;

  renderGrid();
  initFilters();
  initModal();

  document.addEventListener("vlab:languagechange", (event) => {
    renderGrid();
    const modal = document.querySelector("[data-project-modal]");
    const openId = modal?.open ? modal.dataset.currentProject : null;
    if (openId) {
      const project = projects.find((item) => item.id === openId);
      if (project) renderModal(project, event.detail.lang);
    }
  });

  /* Keep the open project id for language re-renders. */
  document.querySelector("[data-project-grid]")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-project-id]");
    const modal = document.querySelector("[data-project-modal]");
    if (button && modal) modal.dataset.currentProject = button.dataset.projectId;
  });
}

/* ==========================================================================
   V-Lab — activities list, status and accordion behaviour
   ========================================================================== */

import { activities, activityStatus } from "./activities-data.js";
import { getLanguage, localized } from "./i18n.js";

const copy = {
  zh: {
    details: "活动说明",
    close: "收起说明",
    index: "NO.",
  },
  en: {
    details: "Activity details",
    close: "Close details",
    index: "NO.",
  },
};

const plusIcon = `
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
    <path d="M8 2.5v11M2.5 8h11" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
  </svg>`;

function cardMarkup(activity, index, lang) {
  const isOpen = activity.id === state.openId;
  const title = localized(activity.title, lang);
  const panelId = `activity-panel-${activity.id}`;

  return `
    <article class="activity-card reveal${isOpen ? " is-open" : ""}" data-activity="${activity.id}">
      <div class="activity-card__top">
        <span class="activity-card__index">${copy[lang].index} ${String(index + 1).padStart(2, "0")}</span>
        <span class="status-pill${activity.status === "future" ? "" : " status-pill--plan"}">${localized(activityStatus[activity.status], lang)}</span>
      </div>
      <h3 class="activity-card__title">
        ${title}
        <span>${localized(activity.typeLabel, lang)}</span>
      </h3>
      <p class="activity-card__summary">${localized(activity.summary, lang)}</p>
      <button class="activity-card__toggle" type="button" aria-expanded="${isOpen}" aria-controls="${panelId}" data-activity-toggle>
        <span data-toggle-label>${isOpen ? copy[lang].close : copy[lang].details}</span>
        ${plusIcon}
      </button>
      <div class="activity-panel${isOpen ? " is-open" : ""}" id="${panelId}" data-activity-panel aria-hidden="${!isOpen}">
        <div class="activity-panel__inner">
          <div class="activity-panel__content">
            <p>${localized(activity.detail, lang)}</p>
            <ul class="activity-panel__list">
              ${activity.meta
                .map(
                  (item) =>
                    `<li>${localized(item.label, lang)}: ${localized(item.value, lang)}</li>`
                )
                .join("")}
            </ul>
          </div>
        </div>
      </div>
    </article>`;
}

const state = { openId: null };

function renderActivities() {
  const grid = document.querySelector("[data-activity-grid]");
  if (!grid) return;

  const lang = getLanguage();
  grid.innerHTML = activities.map((activity, index) => cardMarkup(activity, index, lang)).join("");

  grid.querySelectorAll("[data-activity]").forEach((card) => {
    const toggle = card.querySelector("[data-activity-toggle]");
    toggle.addEventListener("click", () => {
      const activityId = card.dataset.activity;
      const willOpen = state.openId !== activityId;

      grid.querySelectorAll("[data-activity]").forEach((item) => {
        const itemId = item.dataset.activity;
        const itemToggle = item.querySelector("[data-activity-toggle]");
        const panel = item.querySelector("[data-activity-panel]");
        const open = willOpen && itemId === activityId;

        item.classList.toggle("is-open", open);
        itemToggle.setAttribute("aria-expanded", String(open));
        itemToggle.querySelector("[data-toggle-label]").textContent = open
          ? copy[lang].close
          : copy[lang].details;
        panel.classList.toggle("is-open", open);
        panel.setAttribute("aria-hidden", String(!open));
      });

      state.openId = willOpen ? activityId : null;
    });
  });
}

export function initActivities() {
  if (!document.querySelector("[data-activity-grid]")) return;

  renderActivities();

  document.addEventListener("vlab:languagechange", () => {
    renderActivities();
  });
}

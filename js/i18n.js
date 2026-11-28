/* ==========================================================================
   V-Lab — bilingual experience
   Chinese copy lives in the HTML (default). English copy lives beside it in
   data-en attributes, so every page remains readable without JavaScript.
   ========================================================================== */

const STORAGE_KEY = "vlab.lang";
const DEFAULT_LANG = "zh";
const SUPPORTED = ["zh", "en"];

let currentLang = DEFAULT_LANG;

/* Attribute translations follow data-zh-<attribute> / data-en-<attribute>. */
const TRANSLATED_ATTRIBUTES = [
  ["alt", "Alt"],
  ["aria-label", "AriaLabel"],
  ["title", "Title"],
  ["content", "Content"],
  ["placeholder", "Placeholder"],
];

function readStoredLanguage() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return SUPPORTED.includes(stored) ? stored : DEFAULT_LANG;
  } catch (error) {
    return DEFAULT_LANG;
  }
}

function storeLanguage(lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch (error) {
    /* Private browsing / disabled storage: the site still works for this visit. */
  }
}

const ATTRIBUTE_SELECTOR = TRANSLATED_ATTRIBUTES
  .flatMap(([attribute]) => [`[data-zh-${attribute}]`, `[data-en-${attribute}]`])
  .join(",");

function applyAttributeTranslations(lang) {
  document.querySelectorAll(ATTRIBUTE_SELECTOR).forEach((element) => {
    TRANSLATED_ATTRIBUTES.forEach(([attribute, suffix]) => {
      const value = element.dataset[`${lang}${suffix}`];
      if (typeof value === "string" && value.length > 0) {
        element.setAttribute(attribute, value);
      }
    });
  });
}

function applyTextTranslations(lang) {
  document.querySelectorAll("[data-zh]").forEach((element) => {
    const value = element.dataset[lang];
    if (typeof value === "string" && value.length > 0) {
      element.textContent = value;
    }
  });
}

function updateControls(lang) {
  document.querySelectorAll("[data-set-lang]").forEach((button) => {
    const active = button.dataset.setLang === lang;
    button.setAttribute("aria-pressed", String(active));
    button.classList.toggle("is-active", active);
  });

  const status = document.querySelector("[data-lang-status]");
  if (status) {
    status.textContent =
      lang === "zh" ? "已切换为中文。" : "Language switched to English.";
  }
}

/**
 * Apply a language without persisting it. Used for the first paint and for
 * explicit visitor choices (which then get stored).
 */
export function applyLanguage(lang, { persist = false } = {}) {
  const next = SUPPORTED.includes(lang) ? lang : DEFAULT_LANG;
  currentLang = next;

  document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
  document.documentElement.dataset.lang = next;

  applyTextTranslations(next);
  applyAttributeTranslations(next);
  updateControls(next);

  if (persist) storeLanguage(next);

  document.dispatchEvent(
    new CustomEvent("vlab:languagechange", {
      detail: { lang: next },
      bubbles: true,
    })
  );
}

export function getLanguage() {
  return currentLang;
}

export function initI18n() {
  currentLang = readStoredLanguage();
  applyLanguage(currentLang);

  document.querySelectorAll("[data-set-lang]").forEach((button) => {
    button.addEventListener("click", () => {
      const next = button.dataset.setLang;
      if (!SUPPORTED.includes(next) || next === currentLang) return;
      applyLanguage(next, { persist: true });
    });
  });

  /* Keep multiple tabs in sync. */
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY && SUPPORTED.includes(event.newValue)) {
      applyLanguage(event.newValue);
    }
  });

  return currentLang;
}

/** Convenience for modules that render localized data. */
export function localized(value, lang = currentLang) {
  if (value && typeof value === "object") {
    return value[lang] ?? value.zh ?? "";
  }
  return value ?? "";
}

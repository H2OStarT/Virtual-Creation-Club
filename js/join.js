/* ==========================================================================
   V-Lab — join page contacts and FAQ
   Contact details come exclusively from config/site-config.js. Empty values
   render an explicit placeholder instead of an invented channel.
   ========================================================================== */

import { contactValue, isContactPlaceholder, siteConfig } from "../config/site-config.js";
import { getLanguage, localized } from "./i18n.js";

const contactFields = {
  schoolChannel: {
    label: { zh: "学校招新渠道", en: "School channel" },
    tag: { zh: "SCHOOL CHANNEL", en: "SCHOOL CHANNEL" },
  },
  leadContact: {
    label: { zh: "负责人联系方式", en: "Lead contact" },
    tag: { zh: "LEAD CONTACT", en: "LEAD CONTACT" },
  },
  email: {
    label: { zh: "社团官方邮箱", en: "Official email" },
    tag: { zh: "EMAIL", en: "EMAIL" },
  },
  meetingPlace: {
    label: { zh: "线下招新地点", en: "Meeting place" },
    tag: { zh: "LOCATION", en: "LOCATION" },
  },
};

function valueMarkup(field, lang) {
  const value = contactValue(field, lang);
  const placeholder = isContactPlaceholder(field, lang);

  if (placeholder) {
    return `<p class="contact-row__value contact-row__value--empty">${value}</p>`;
  }

  if (field === "email" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return `<p class="contact-row__value"><a href="mailto:${value}">${value}</a></p>`;
  }

  if (/^https?:\/\//.test(value)) {
    return `<p class="contact-row__value"><a href="${value}" target="_blank" rel="noopener noreferrer">${value}</a></p>`;
  }

  return `<p class="contact-row__value">${value}</p>`;
}

function renderContacts() {
  const list = document.querySelector("[data-contact-list]");
  if (!list) return;

  const lang = getLanguage();
  list.innerHTML = Object.entries(contactFields)
    .map(([field, meta]) => {
      const label = localized(meta.label, lang);
      const tag = localized(meta.tag, lang);
      return `
        <div class="contact-row">
          <p class="contact-row__label">${label}<span>${tag}</span></p>
          ${valueMarkup(field, lang)}
        </div>`;
    })
    .join("");

  const note = document.querySelector("[data-contact-note]");
  if (note) {
    note.textContent =
      lang === "zh"
        ? "以上联系方式将在学校正式信息确认后更新。当前页面不提供未经核实的账号、邮箱或地点。"
        : "These channels will be updated once official school information is confirmed. No unverified accounts, emails or locations are published here.";
  }

  const status = document.querySelector("[data-recruitment-status]");
  if (status) {
    const open = siteConfig.recruitment.open;
    status.textContent =
      open === true
        ? lang === "zh"
          ? "招新进行中"
          : "Recruitment open"
        : open === false
          ? lang === "zh"
            ? "本轮招新已结束"
            : "Recruitment closed"
          : lang === "zh"
            ? "招新安排待公布"
            : "Recruitment to be announced";
  }
}

function initFaq() {
  const list = document.querySelector("[data-faq-list]");
  if (!list) return;

  list.addEventListener("click", (event) => {
    const question = event.target.closest(".faq-item__question");
    if (!question) return;

    const item = question.closest(".faq-item");
    const answer = item.querySelector(".faq-item__answer");
    const willOpen = question.getAttribute("aria-expanded") !== "true";

    list.querySelectorAll(".faq-item").forEach((other) => {
      const otherQuestion = other.querySelector(".faq-item__question");
      const otherAnswer = other.querySelector(".faq-item__answer");
      const open = other === item && willOpen;
      otherQuestion.setAttribute("aria-expanded", String(open));
      otherAnswer.classList.toggle("is-open", open);
      otherAnswer.setAttribute("aria-hidden", String(!open));
    });
  });
}

export function initJoin() {
  if (!document.querySelector("[data-contact-list]")) return;

  renderContacts();
  initFaq();

  document.addEventListener("vlab:languagechange", renderContacts);
}

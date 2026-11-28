/* ==========================================================================
   V-Lab — application bootstrap
   ========================================================================== */

import { contactValue, isContactPlaceholder, siteConfig } from "../config/site-config.js";
import { initAbout } from "./about.js";
import { initActivities } from "./activities.js";
import { initAnimations } from "./animations.js";
import { initFields } from "./fields.js";
import { getLanguage } from "./i18n.js";
import { initI18n } from "./i18n.js";
import { initJoin } from "./join.js";
import { initNavigation } from "./navigation.js";
import { initProjects } from "./projects.js";

const footerCopy = {
  zh: {
    email: "官方邮箱",
    channel: "学校渠道",
    location: "线下地点",
    socials: "社交媒体",
    socialPending: "待配置",
    copyright: "V-Lab 虚拟创制社",
  },
  en: {
    email: "Email",
    channel: "School channel",
    location: "Location",
    socials: "Social",
    socialPending: "To be configured",
    copyright: "V-Lab Virtual Creation Club",
  },
};

function footerItem(label, value, { empty = false, href = "" } = {}) {
  const content = href
    ? `<a href="${href}">${value}</a>`
    : `<span class="${empty ? "footer__contact-value--empty" : ""}">${value}</span>`;
  return `
    <div class="footer__contact-item">
      <span class="footer__contact-label">${label}</span>
      <span class="footer__contact-value">${content}</span>
    </div>`;
}

function renderFooter() {
  const list = document.querySelector("[data-footer-contacts]");
  if (!list) return;

  const lang = getLanguage();
  const copy = footerCopy[lang];

  const email = contactValue("email", lang);
  const emailPlaceholder = isContactPlaceholder("email", lang);
  const emailHref = !emailPlaceholder && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ? `mailto:${email}`
    : "";

  const channel = contactValue("schoolChannel", lang);
  const channelPlaceholder = isContactPlaceholder("schoolChannel", lang);

  const location = contactValue("meetingPlace", lang);
  const locationPlaceholder = isContactPlaceholder("meetingPlace", lang);

  list.innerHTML = [
    footerItem(copy.email, email, { empty: emailPlaceholder, href: emailHref }),
    footerItem(copy.channel, channel, { empty: channelPlaceholder }),
    footerItem(copy.location, location, { empty: locationPlaceholder }),
  ].join("");

  const socials = document.querySelector("[data-footer-socials]");
  if (socials) {
    const active = siteConfig.socials.filter((item) => item.url);
    socials.innerHTML = active.length
      ? active
          .map(
            (item) =>
              `<a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.label}</a>`
          )
          .join("")
      : `<span class="footer__contact-value footer__contact-value--empty">${copy.socialPending}</span>`;
  }

  document.querySelectorAll("[data-current-year]").forEach((year) => {
    year.textContent = String(new Date().getFullYear());
  });
}

function initPage() {
  initI18n();
  initNavigation();

  initAbout();
  initActivities();
  initProjects();
  initFields();
  initJoin();
  renderFooter();

  initAnimations();

  window.addEventListener("vlab:languagechange", renderFooter);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPage, { once: true });
} else {
  initPage();
}

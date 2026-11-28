/* ==========================================================================
   V-Lab — about page team rendering
   No photographs are used. The president is typographic; vice presidents use
   abstract geometric glyphs from team-data.js.
   ========================================================================== */

import { getLanguage, localized } from "./i18n.js";
import { glyphMarkup, team } from "./team-data.js";

function tagsMarkup(tags, lang) {
  return tags[lang].map((tag) => `<span class="tag">${tag}</span>`).join("");
}

function presidentMarkup(lang) {
  const person = team.president;
  return `
    <p class="team__president-label">${person.roleLabel} · ${localized(person.role, lang)}</p>
    <div class="team__president-name">
      ${localized(person.name, lang)}
      <span class="team__president-name-en">${person.nameEn}</span>
    </div>
    <div>
      <p class="team__president-copy">${localized(person.description, lang)}</p>
      <div class="tag-list">${tagsMarkup(person.tags, lang)}</div>
    </div>`;
}

function vpMarkup(person, lang) {
  return `
    <article class="team-card reveal">
      <div class="team-card__glyph" aria-hidden="true">${glyphMarkup(person.glyph)}</div>
      <p class="team-card__role">${localized(person.role, lang)} / VICE PRESIDENT</p>
      <h4 class="team-card__name">
        ${localized(person.name, lang)}
        <span class="team-card__name-en">${person.nameEn}</span>
      </h4>
      <p class="team-card__desc">${localized(person.description, lang)}</p>
      <div class="tag-list">${tagsMarkup(person.tags, lang)}</div>
    </article>`;
}

function renderTeam(lang) {
  const president = document.querySelector("[data-team-president]");
  const vps = document.querySelector("[data-team-vps]");
  if (president) president.innerHTML = presidentMarkup(lang);
  if (vps) vps.innerHTML = team.vicePresidents.map((person) => vpMarkup(person, lang)).join("");
}

export function initAbout() {
  if (!document.querySelector("[data-team-president]")) return;

  renderTeam(getLanguage());

  document.addEventListener("vlab:languagechange", (event) => {
    renderTeam(event.detail.lang);
  });
}

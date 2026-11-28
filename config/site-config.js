/* ==========================================================================
   V-Lab — central site configuration
   --------------------------------------------------------------------------
   Everything a club administrator is likely to change lives here.
   Contact values are intentionally blank: replace them with verified,
   official information before publishing. The website never invents them.
   ========================================================================== */

export const siteConfig = {
  club: {
    name: "V-Lab",
    nameZh: "虚拟创制社",
    nameEn: "Virtual Creation Club",
    tagline: "CREATE BEYOND LIMITS.",
    taglineZh: "探索数字世界，创造无限可能。",
  },

  /* Public site address — set this when the website is deployed. */
  siteUrl: "",

  /* Contact channels. Empty strings render a clearly marked "to be updated"
     state. Do not replace these with invented details. */
  contact: {
    schoolChannel: {
      zh: "",
      en: "",
      fallbackZh: "待补充：学校社团招新渠道",
      fallbackEn: "To be updated: school club recruitment channel",
    },
    leadContact: {
      zh: "",
      en: "",
      fallbackZh: "待补充：社团负责人联系方式",
      fallbackEn: "To be updated: club lead contact",
    },
    email: {
      zh: "",
      en: "",
      fallbackZh: "待补充：社团官方邮箱",
      fallbackEn: "To be updated: official club email",
    },
    meetingPlace: {
      zh: "",
      en: "",
      fallbackZh: "待补充：线下招新 / 活动地点",
      fallbackEn: "To be updated: on-campus recruitment / meeting location",
    },
  },

  /* Social accounts are optional. Only links with a URL are rendered. */
  socials: [
    { id: "bilibili", label: "Bilibili", url: "" },
    { id: "wechat", label: "WeChat", url: "" },
    { id: "github", label: "GitHub", url: "" },
  ],

  /* Recruitment status shown on the Join page. */
  recruitment: {
    open: null, // true = open, false = closed, null = to be announced
  },
};

export function contactValue(field, lang) {
  const entry = siteConfig.contact[field];
  if (!entry) return "";
  return entry[lang] || entry[`fallback${lang === "zh" ? "Zh" : "En"}`] || "";
}

export function isContactPlaceholder(field, lang) {
  const entry = siteConfig.contact[field];
  if (!entry) return true;
  return !entry[lang];
}

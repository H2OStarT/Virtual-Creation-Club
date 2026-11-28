/* ==========================================================================
   V-Lab — team data
   --------------------------------------------------------------------------
   No photographs or avatars are used anywhere in this section. The president
   is presented typographically; vice presidents use abstract geometric marks.
   Names, descriptions and tags are placeholder drafts pending confirmation.
   ========================================================================== */

export const team = {
  president: {
    id: "president-yang",
    name: { zh: "杨同学", en: "Student Yang" },
    nameEn: "YANG",
    role: { zh: "社长", en: "President" },
    roleLabel: "PRESIDENT",
    description: {
      zh: "负责社团整体方向与创作协作，关注虚拟空间、数字叙事与真实体验之间的连接。相信最好的学习方式，是把想法一步步做成可以看见、可以体验的作品。",
      en: "Guides the club's overall direction and collaborative practice, with an interest in the connections between virtual space, digital storytelling and lived experience. Believes the best way to learn is to turn an idea into something visible and experienceable, step by step.",
    },
    tags: {
      zh: ["方向统筹", "虚拟空间", "数字叙事"],
      en: ["Direction", "Virtual space", "Narrative"],
    },
    placeholder: true,
  },
  vicePresidents: [
    {
      id: "vp-yu",
      name: { zh: "余同学", en: "Student Yu" },
      nameEn: "YU",
      role: { zh: "副社长", en: "Vice President" },
      description: {
        zh: "关注创作项目从想法到成品的推进过程，希望帮助成员找到适合自己的表达方式，并让不同方向的创作在社团里彼此连接。",
        en: "Focuses on moving creative projects from idea to finished work, helping members find a mode of expression that fits them and connecting different disciplines across the club.",
      },
      tags: {
        zh: ["项目推进", "视觉表达"],
        en: ["Projects", "Visual expression"],
      },
      glyph: "orbit",
      placeholder: true,
    },
    {
      id: "vp-shi",
      name: { zh: "史同学", en: "Student Shi" },
      nameEn: "SHI",
      role: { zh: "副社长", en: "Vice President" },
      description: {
        zh: "关注数字工具与技术实践，乐于把复杂的制作流程拆解成可以上手的步骤，与成员一起测试新工具、记录新方法。",
        en: "Explores digital tools and technical practice, breaking complex workflows into approachable steps and testing new methods alongside club members.",
      },
      tags: {
        zh: ["技术实践", "工具研究"],
        en: ["Technology", "Tooling"],
      },
      glyph: "grid",
      placeholder: true,
    },
    {
      id: "vp-li",
      name: { zh: "李同学", en: "Student Li" },
      nameEn: "LI",
      role: { zh: "副社长", en: "Vice President" },
      description: {
        zh: "关注活动组织与成员协作，希望让每一次交流都有清晰的节奏，也让新的想法能够被听见、被回应、被一起完成。",
        en: "Focuses on activity organisation and collaboration, giving each exchange a clear rhythm and making sure new ideas are heard, answered and carried forward together.",
      },
      tags: {
        zh: ["活动组织", "协作交流"],
        en: ["Activities", "Collaboration"],
      },
      glyph: "prism",
      placeholder: true,
    },
  ],
};

/** Inline abstract marks — never photographs, never fake portraits. */
export function glyphMarkup(kind) {
  const marks = {
    orbit: `
      <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" focusable="false">
        <circle cx="60" cy="60" r="42" stroke="currentColor" stroke-opacity=".35"/>
        <ellipse cx="60" cy="60" rx="56" ry="24" stroke="currentColor" stroke-opacity=".5" transform="rotate(-28 60 60)"/>
        <ellipse cx="60" cy="60" rx="56" ry="24" stroke="currentColor" stroke-opacity=".22" transform="rotate(32 60 60)"/>
        <circle cx="60" cy="60" r="6" fill="currentColor"/>
        <circle cx="94" cy="35" r="3" fill="currentColor" fill-opacity=".7"/>
      </svg>`,
    grid: `
      <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" focusable="false">
        <path d="M20 20h80v80H20z" stroke="currentColor" stroke-opacity=".35"/>
        <path d="M40 20v80M60 20v80M80 20v80M20 40h80M20 60h80M20 80h80" stroke="currentColor" stroke-opacity=".16"/>
        <path d="M40 40h40v40H40z" stroke="currentColor" stroke-opacity=".75"/>
        <path d="M20 100L100 20" stroke="currentColor" stroke-opacity=".28"/>
      </svg>`,
    prism: `
      <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" focusable="false">
        <path d="M60 14L106 96H14L60 14Z" stroke="currentColor" stroke-opacity=".48"/>
        <path d="M60 14L60 96M14 96L86 55M106 96L34 55" stroke="currentColor" stroke-opacity=".2"/>
        <path d="M60 42L82 82H38L60 42Z" stroke="currentColor" stroke-opacity=".7"/>
        <circle cx="60" cy="68" r="4" fill="currentColor"/>
      </svg>`,
  };
  return marks[kind] || marks.orbit;
}

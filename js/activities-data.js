/* ==========================================================================
   V-Lab — activity formats and status data
   --------------------------------------------------------------------------
   No events, dates, venues or attendance numbers are recorded here because
   none have been supplied. Every entry is a format description with an
   explicit pending status. Replace `status` and add real `date` fields only
   after an activity has actually been scheduled or completed.
   ========================================================================== */

export const activityStatus = {
  planning: { zh: "筹备中", en: "In planning" },
  pending: { zh: "时间待公布", en: "Date to be announced" },
  future: { zh: "未来方向", en: "Future direction" },
};

export const activities = [
  {
    id: "open-studio",
    type: "routine",
    typeLabel: { zh: "日常活动", en: "Routine" },
    title: { zh: "创作开放时段", en: "Open Creation Session" },
    summary: {
      zh: "一个共同创作、自由交流的固定时段。成员可以带着自己的项目前来，也可以在现场寻找合作。",
      en: "A recurring block of time for making and conversation. Bring your own project or find a collaboration on the spot.",
    },
    meta: [
      { label: { zh: "形式", en: "Format" }, value: { zh: "线下共创", en: "In-person co-working" } },
      { label: { zh: "频率", en: "Cadence" }, value: { zh: "待公布", en: "To be announced" } },
    ],
    detail: {
      zh: "活动目前处于形式设计阶段。真实时间、地点与组织方式将在确认后更新，不使用虚构的举办记录。",
      en: "This format is still being designed. Real timing, location and organisation will be published once confirmed; no attendance record is implied.",
    },
    status: "pending",
  },
  {
    id: "skill-share",
    type: "tech",
    typeLabel: { zh: "技术实践", en: "Technical practice" },
    title: { zh: "工具与流程分享", en: "Tools & Workflow Share" },
    summary: {
      zh: "围绕一个具体工具或制作流程展开的短分享，从界面操作到实际作品中的使用方式。",
      en: "A short session around one tool or workflow, moving from basic operation to how it is actually used in a piece of work.",
    },
    meta: [
      { label: { zh: "形式", en: "Format" }, value: { zh: "主题分享 + 实操", en: "Talk + hands-on" } },
      { label: { zh: "主题", en: "Topics" }, value: { zh: "待征集", en: "Open call" } },
    ],
    detail: {
      zh: "分享主题会根据成员正在使用的工具征集。这里仅描述活动形式，具体场次尚未排期。",
      en: "Topics will be gathered from the tools members are currently using. This describes the format only; no session has been scheduled.",
    },
    status: "planning",
  },
  {
    id: "wip-review",
    type: "exchange",
    typeLabel: { zh: "创作交流", en: "Creative exchange" },
    title: { zh: "作品进行时", en: "Work in Progress" },
    summary: {
      zh: "不展示完成品，而是把做到一半的作品带上来，交换反馈，讨论下一步可以怎么走。",
      en: "Not a finished-work showcase: bring something half-made, exchange feedback and discuss where it could go next.",
    },
    meta: [
      { label: { zh: "形式", en: "Format" }, value: { zh: "圆桌交流", en: "Roundtable" } },
      { label: { zh: "频率", en: "Cadence" }, value: { zh: "待公布", en: "To be announced" } },
    ],
    detail: {
      zh: "我们更关心过程而不是结果。活动鼓励具体、友善、可执行的反馈，而不是简单的评价。",
      en: "The process matters more than the result. The session encourages specific, generous and actionable feedback rather than simple judgement.",
    },
    status: "pending",
  },
  {
    id: "showcase",
    type: "showcase",
    typeLabel: { zh: "项目展示", en: "Showcase" },
    title: { zh: "阶段作品展示", en: "Season Showcase" },
    summary: {
      zh: "在一个阶段结束后，把成员的作品集中呈现，让创作被看见，也让过程被记录。",
      en: "At the end of a working period, gather what members have made so the work — and the process — can be seen.",
    },
    meta: [
      { label: { zh: "形式", en: "Format" }, value: { zh: "展示与讲解", en: "Exhibition & talks" } },
      { label: { zh: "周期", en: "Cycle" }, value: { zh: "待确定", en: "To be defined" } },
    ],
    detail: {
      zh: "展示形式与频率仍在讨论中。网站的 Projects 页面会优先作为长期作品档案使用。",
      en: "Format and frequency are still under discussion. The Projects page will serve as the long-term archive.",
    },
    status: "future",
  },
  {
    id: "recruitment",
    type: "join",
    typeLabel: { zh: "社团招新", en: "Recruitment" },
    title: { zh: "新成员交流与招新", en: "New Member Meet & Recruitment" },
    summary: {
      zh: "面向不同基础的同学介绍社团方向、创作方式和参与路径，并回答关于加入的问题。",
      en: "An introduction to the club's directions, ways of making and paths to participate, for students at any starting level.",
    },
    meta: [
      { label: { zh: "对象", en: "For" }, value: { zh: "所有感兴趣的同学", en: "Anyone interested" } },
      { label: { zh: "安排", en: "Schedule" }, value: { zh: "待公布", en: "To be announced" } },
    ],
    detail: {
      zh: "招新渠道、时间与地点将通过学校正式渠道发布。本网站不会发布未经确认的招新信息。",
      en: "Recruitment channels, timing and location will be announced through official school channels. This site will not publish unconfirmed details.",
    },
    status: "pending",
  },
  {
    id: "future-lab",
    type: "future",
    typeLabel: { zh: "未来计划", en: "Future plan" },
    title: { zh: "跨方向联合创作", en: "Cross-field Collaboration" },
    summary: {
      zh: "让动画、建筑、VR 与制造方向在同一个主题下合作，把各自的技能组合成完整体验。",
      en: "Bring animation, architecture, VR and fabrication under one theme, combining different skills into a complete experience.",
    },
    meta: [
      { label: { zh: "性质", en: "Nature" }, value: { zh: "探索计划", en: "Exploratory plan" } },
      { label: { zh: "状态", en: "Status" }, value: { zh: "尚未启动", en: "Not yet started" } },
    ],
    detail: {
      zh: "这是对未来的设想，不是已开展的活动。是否实施、如何实施，将根据成员兴趣与资源条件决定。",
      en: "This is an idea for the future, not an activity that has taken place. Whether and how it happens will depend on member interest and available resources.",
    },
    status: "future",
  },
];

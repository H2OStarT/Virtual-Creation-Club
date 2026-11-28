/* ==========================================================================
   V-Lab — sample project data
   --------------------------------------------------------------------------
   IMPORTANT: Every entry below is an illustrative sample, not a finished
   club project. Keep `sample: true` until real work and credits are supplied.
   To add a project: add an object to the array, place a cover in
   assets/images/, and (optionally) set `featured: true`.
   ========================================================================== */

export const categoryLabels = {
  animation: { zh: "数字动画", en: "Digital Animation" },
  architecture: { zh: "虚拟建造", en: "Virtual Architecture" },
  vr: { zh: "VR 探索", en: "VR Experience" },
  maker: { zh: "创客制造", en: "Maker Technology" },
};

export const projects = [
  {
    id: "floating-skyline",
    category: "architecture",
    featured: true,
    sample: true,
    image: "assets/images/project-skyline.svg",
    imageAlt: {
      zh: "示例视觉：悬浮于云层之上的虚拟建筑群概念图",
      en: "Sample visual: conceptual virtual architecture floating above clouds",
    },
    title: {
      zh: "悬浮天际线",
      en: "Floating Skyline",
    },
    subtitle: {
      zh: "虚拟建筑 · 概念练习",
      en: "Virtual architecture · concept study",
    },
    summary: {
      zh: "以 Minecraft 方块语言推演一座悬浮城市的空间层次与天际线节奏。",
      en: "A block-built study of spatial layers and skyline rhythm for a floating city.",
    },
    description: {
      zh: [
        "这是一份用于展示作品版式的示例内容。它描述的是一个虚拟建造方向的概念练习：从城市轮廓、垂直交通到公共空间，尝试用有限的方块语言组织复杂的空间体验。",
        "真实作品上线后，这里可以替换为项目背景、成员分工、制作过程、使用工具与最终成果。当前页面不声称该作品已经完成或由社团成员创作。",
      ],
      en: [
        "This is sample content used to demonstrate the project layout. It describes a concept study in virtual architecture: using a limited block vocabulary to organise skyline, vertical circulation and public space into a coherent spatial experience.",
        "When real work is available, this area can hold the project brief, credits, process, tools and outcomes. Nothing here claims that the work is finished or was created by club members.",
      ],
    },
    tags: {
      zh: ["Minecraft", "空间叙事", "城市轮廓"],
      en: ["Minecraft", "Spatial narrative", "Skyline"],
    },
    videoSlot: false,
  },
  {
    id: "motion-study-01",
    category: "animation",
    featured: false,
    sample: true,
    image: "assets/images/project-motion.svg",
    imageAlt: {
      zh: "示例视觉：由多层动态弧线构成的抽象动画画面",
      en: "Sample visual: abstract animation frame made of layered motion arcs",
    },
    title: {
      zh: "动态习作 01",
      en: "Motion Study 01",
    },
    subtitle: {
      zh: "数字动画 · 视觉节奏",
      en: "Digital animation · visual rhythm",
    },
    summary: {
      zh: "一次关于镜头运动、节奏与光影层级的动画分镜练习。",
      en: "A storyboard exercise exploring camera movement, timing and layered light.",
    },
    description: {
      zh: [
        "示例条目：以抽象场景为对象，练习镜头推进、遮挡关系与光影变化，探索如何用较少的元素建立清晰的视觉节奏。",
        "后续可在此嵌入视频播放区域，并补充制作软件、帧率、时长与创作说明。",
      ],
      en: [
        "Sample entry: an abstract scene used to practise camera pushes, occlusion and changing light, exploring how a small set of elements can create a clear visual rhythm.",
        "A video player can be embedded here later, together with tools, frame rate, duration and production notes.",
      ],
    },
    tags: {
      zh: ["分镜", "镜头运动", "光影"],
      en: ["Storyboard", "Camera", "Lighting"],
    },
    videoSlot: true,
  },
  {
    id: "threshold-space",
    category: "vr",
    featured: false,
    sample: true,
    image: "assets/images/project-threshold.svg",
    imageAlt: {
      zh: "示例视觉：带有发光门框的沉浸式虚拟空间",
      en: "Sample visual: immersive virtual space with a glowing threshold",
    },
    title: {
      zh: "阈限空间",
      en: "Threshold",
    },
    subtitle: {
      zh: "VR 体验 · 空间交互",
      en: "VR experience · spatial interaction",
    },
    summary: {
      zh: "围绕“进入”这一动作设计的沉浸式空间交互概念。",
      en: "An immersive interaction concept built around the act of entering.",
    },
    description: {
      zh: [
        "示例条目：以门、走廊与光作为主要线索，设想一段短小的沉浸式体验。重点不在复杂机制，而在空间尺度、声音与移动方式如何共同影响感受。",
        "真实项目需要经过设备测试与舒适度评估；当前仅为概念占位，不代表已完成的 VR 作品。",
      ],
      en: [
        "Sample entry: doors, corridors and light form the main cues for a short immersive experience. The focus is not complex mechanics, but how scale, sound and movement together shape a feeling.",
        "A real project would require device testing and comfort evaluation. This is a concept placeholder, not a finished VR work.",
      ],
    },
    tags: {
      zh: ["沉浸空间", "空间音效", "交互原型"],
      en: ["Immersive space", "Spatial audio", "Prototype"],
    },
    videoSlot: false,
  },
  {
    id: "layered-light",
    category: "maker",
    featured: false,
    sample: true,
    image: "assets/images/project-layered-light.svg",
    imageAlt: {
      zh: "示例视觉：层叠的透明材质与光线构成的产品概念图",
      en: "Sample visual: product concept with layered translucent materials and light",
    },
    title: {
      zh: "层叠光场",
      en: "Layered Light",
    },
    subtitle: {
      zh: "创客制造 · 材料实验",
      en: "Maker technology · material study",
    },
    summary: {
      zh: "以激光切割层片叠加，探索光在透明材料中的传播方式。",
      en: "A laser-cut layer study exploring how light travels through translucent materials.",
    },
    description: {
      zh: [
        "示例条目：将同一图形拆分为多层切片，通过不同厚度与材料叠加，观察边缘、透光与阴影的变化。",
        "页面可在有实物后补充尺寸、材料、加工参数与制作照片，并放置真实作品图像。",
      ],
      en: [
        "Sample entry: one graphic is split into multiple slices, then stacked with varied thickness and material to observe changes in edge, transmission and shadow.",
        "Once a physical object exists, dimensions, materials, fabrication settings and photographs can be added here.",
      ],
    },
    tags: {
      zh: ["激光切割", "材料", "参数化"],
      en: ["Laser cutting", "Materials", "Parametric"],
    },
    videoSlot: false,
  },
  {
    id: "signal-garden",
    category: "animation",
    featured: false,
    sample: true,
    image: "assets/images/project-signal-garden.svg",
    imageAlt: {
      zh: "示例视觉：由数据线条与发光节点组成的抽象花园",
      en: "Sample visual: abstract garden made of data lines and glowing nodes",
    },
    title: {
      zh: "信号花园",
      en: "Signal Garden",
    },
    subtitle: {
      zh: "动态视觉 · 生成图形",
      en: "Motion visual · generative graphics",
    },
    summary: {
      zh: "把声音信号转译为生长图形的动态视觉实验。",
      en: "A motion experiment translating audio signals into growing visual forms.",
    },
    description: {
      zh: [
        "示例条目：设想将一段环境声音输入生成系统，让线条、节点与色彩随频率和振幅生长，形成一座不断变化的数字花园。",
        "当前使用静态封面展示版式。后续可加入生成规则、音频来源与实时演示。",
      ],
      en: [
        "Sample entry: an ambient recording feeds a generative system in which lines, nodes and colour grow with frequency and amplitude, forming a constantly changing digital garden.",
        "A static cover is used here to demonstrate the layout. Generative rules, audio sources and a live demo can be added later.",
      ],
    },
    tags: {
      zh: ["生成视觉", "声音", "实时图形"],
      en: ["Generative", "Sound", "Real-time"],
    },
    videoSlot: false,
  },
  {
    id: "quiet-monument",
    category: "architecture",
    featured: false,
    sample: true,
    image: "assets/images/project-quiet-monument.svg",
    imageAlt: {
      zh: "示例视觉：夜色中一座极简虚拟纪念碑的几何轮廓",
      en: "Sample visual: geometric silhouette of a minimal virtual monument at night",
    },
    title: {
      zh: "静默纪念碑",
      en: "Quiet Monument",
    },
    subtitle: {
      zh: "虚拟建造 · 空间氛围",
      en: "Virtual architecture · atmosphere",
    },
    summary: {
      zh: "用极少的形体与克制的光，练习纪念性空间的氛围表达。",
      en: "An exercise in monumental atmosphere using minimal form and restrained light.",
    },
    description: {
      zh: [
        "示例条目：以单一几何体、长距离步道与低照度环境构成一处安静的虚拟场所，研究尺度、留白与观看距离带来的情绪变化。",
        "当前为概念示意，未对应真实建成作品；真实项目可补充世界观设定与制作过程。",
      ],
      en: [
        "Sample entry: a single geometric volume, a long approach and low ambient light form a quiet virtual place, studying how scale, emptiness and viewing distance shape emotion.",
        "This is a concept placeholder, not a built work. A real project could add world-building notes and production process.",
      ],
    },
    tags: {
      zh: ["极简构图", "氛围光", "空间尺度"],
      en: ["Minimal form", "Atmosphere", "Scale"],
    },
    videoSlot: false,
  },
];

export const projectCategories = ["all", ...Object.keys(categoryLabels)];

export function getProject(id) {
  return projects.find((project) => project.id === id) || null;
}

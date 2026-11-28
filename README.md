# V-Lab / 虚拟创制社

V-Lab（Virtual Creation Club，虚拟创制社）官方网站。一个以数字技术为基础、以创意实践为核心的校园科技创作社团，关注数字动画、虚拟建造、VR 体验与创客制造。

网站采用深色科技视觉与编辑式排版，包含完整中英文内容、滚动叙事、作品筛选与详情弹窗、响应式导航，以及尊重 `prefers-reduced-motion` 的动效降级。

> **内容状态说明**
> 站内作品、活动、团队与联系方式中，凡未获得真实资料的条目均已明确标记为“示例 / 待补充 / 规划中”。网站不会把示例内容描述为社团已完成的成果。上线前请按本文档替换为经确认的真实信息。

---

## 技术栈

- 语义化 HTML5，多页面结构
- CSS3：设计变量、Grid / Flexbox、容器式断点、动画与减少动态效果
- 原生 JavaScript ES Modules，无框架、无构建步骤
- 原生 `<dialog>` 作品详情、IntersectionObserver 滚动渐入
- 所有插画为项目内手绘 SVG，无第三方 CDN、字体或跟踪脚本

## 文件结构

```text
.
├── index.html                 首页
├── about.html                 关于我们（含团队）
├── fields.html                创作领域
├── projects.html              作品展示
├── activities.html            社团活动
├── join.html                  加入我们
│
├── css/
│   ├── style.css              设计变量、基础排版、页头页脚、通用组件
│   ├── components.css         各页面区块与交互组件
│   └── responsive.css         响应式断点与移动端适配
│
├── js/
│   ├── main.js                应用入口，按顺序初始化各模块
│   ├── i18n.js                中英文切换与 localStorage 持久化
│   ├── navigation.js          页头状态、移动端菜单与焦点管理
│   ├── animations.js          滚动渐入、视差与滚动提示
│   ├── data.js                作品数据（示例条目）
│   ├── team-data.js           团队资料
│   ├── activities-data.js     活动形式与规划数据
│   ├── projects.js            作品筛选、网格与详情弹窗
│   ├── fields.js              创作领域固定视觉叙事
│   ├── about.js               团队区域渲染
│   ├── activities.js          活动手风琴
│   └── join.js                联系方式与 FAQ
│
├── config/
│   └── site-config.js         社团联系方式、社交账号与招新状态
│
├── assets/
│   ├── images/                页面视觉与 OG 分享图（SVG）
│   ├── icons/                 预留图标目录
│   └── videos/                预留视频目录
│
├── favicon.svg
├── .gitignore
└── README.md
```

## 本地运行

项目使用 ES Modules，**不能直接双击 HTML 文件**（`file://` 会被浏览器拦截模块加载）。请通过本地静态服务器访问：

```bash
# 在项目根目录
python -m http.server 4173
```

然后打开 <http://127.0.0.1:4173/>。

也可以使用 VS Code 的 Live Server 扩展，或任意静态文件服务器。网站不依赖 Node.js，不需要安装依赖或构建。

## 内容维护

### 修改中英文文字

页面中的静态文字使用成对的 `data-zh` / `data-en` 属性，例如：

```html
<h2 data-zh="关于我们" data-en="About us">关于我们</h2>
```

规则：

1. 只在**纯文本叶子节点**上使用 `data-zh` / `data-en`，不要在内部再放 `<br>`、`<strong>` 或其他标签；否则切换语言时 `textContent` 会覆盖内部结构。
2. 需要换行或强调时，把 `<br>` 放在外层，把中英文分别放在两个叶子 `<span>` 中。
3. 图片 alt、`aria-label`、`title`、`content` 等属性分别使用 `data-zh-alt` / `data-en-alt`、`data-zh-aria-label` / `data-en-aria-label`、`data-zh-title` / `data-en-title`、`data-zh-content` / `data-en-content`。
4. 动态内容（作品、团队、活动、联系方式）在对应的 `js/*-data.js` 或 `config/site-config.js` 中维护，每个字段提供 `{ zh, en }`。

语言偏好保存在 `localStorage` 的 `vlab.lang` 键中，首次访问默认中文。`<html lang>` 会自动在 `zh-CN` 与 `en` 之间切换。

### 修改联系方式

统一编辑 `config/site-config.js`：

```js
contact: {
  schoolChannel: { zh: "", en: "", fallbackZh: "待补充：…", fallbackEn: "To be updated: …" },
  leadContact:   { zh: "", en: "", fallbackZh: "待补充：…", fallbackEn: "To be updated: …" },
  email:         { zh: "", en: "", fallbackZh: "待补充：…", fallbackEn: "To be updated: …" },
  meetingPlace:  { zh: "", en: "", fallbackZh: "待补充：…", fallbackEn: "To be updated: …" },
}
```

填写 `zh` / `en` 后，页面会自动显示真实值；留空时显示对应的 `fallback` 占位文案。邮箱会自动生成 `mailto:` 链接，其他渠道按纯文本展示。社交媒体只有填入 `url` 后才会渲染。招新状态通过 `recruitment.open` 控制：`true` 开放、`false` 关闭、`null` 待公布。

**请勿在源码中写入未经确认的私人电话、邮箱或社交账号。**

### 更换图片

所有页面图片位于 `assets/images/`，目前为手绘 SVG 概念视觉。替换时：

1. 将新图片放入 `assets/images/`，建议使用 WebP / SVG / 压缩后的 JPG，宽度控制在 1600px 以内。
2. 首页与领域页的图片路径直接写在 HTML 的 `<img src="...">` 中。
3. 作品封面路径写在 `js/data.js` 的每个作品 `image` 字段。
4. 同步更新 `imageAlt` 的中英文描述，保证无障碍可读。
5. 保留 `width` / `height` 属性，避免布局抖动；非首屏图片继续使用 `loading="lazy"`。

OG 分享图位于 `assets/images/og-cover.svg`，可在部署时替换为 1200×630 的 PNG/JPG 并同步修改各页面 `<meta property="og:image">` 的相对路径。

### 新增作品

编辑 `js/data.js` 的 `projects` 数组，每个条目结构如下：

```js
{
  id: "unique-project-id",
  title: { zh: "作品名", en: "Project name" },
  subtitle: { zh: "一句副标题", en: "One-line subtitle" },
  category: "animation",          // animation | architecture | vr | maker
  featured: false,                // 首页/作品页是否作为重点大图
  sample: true,                   // 真实作品请改为 false
  image: "assets/images/your-cover.svg",
  imageAlt: { zh: "图片描述", en: "Image description" },
  summary: { zh: "卡片摘要", en: "Card summary" },
  description: {
    zh: ["第一段", "第二段"],
    en: ["Paragraph one", "Paragraph two"],
  },
  tags: { zh: ["标签一"], en: ["tag one"] },
  videoSlot: false,               // true 时详情中显示视频预留区
}
```

保存后刷新页面即可：作品网格、分类筛选、数量统计和详情弹窗会自动更新。真实作品发布前请把 `sample` 改为 `false`，并同步移除首页、作品页中“示例内容”的说明（或按需保留）。

### 新增活动

编辑 `js/activities-data.js`：

- `activities` 数组控制活动卡片，字段包括 `id`、`type`、`typeLabel`、`title`、`summary`、`meta`、`detail`、`status`。
- `status` 使用 `planning` / `pending` / `future`，对应“规划中 / 待公布 / 未来方向”。
- 新增真实活动时，请填写经确认的日期、地点和参与方式，并移除“示例/待更新”措辞。
- 未来活动与已举办活动要分开描述，不要把计划写成已完成的成果。

### 修改团队资料

编辑 `js/team-data.js`。社长与副社长分别维护：

- `name` / `nameEn`：中英文姓名或称呼
- `role` / `roleEn`：职位
- `description` / `descriptionEn`：介绍
- `tags`：关键词标签

社长区域没有照片或头像框；副社长使用抽象几何标记。若后续获得本人授权的照片，请另行设计图片区域与授权说明，不要使用来源不明的照片。

### 新增页面或导航项

1. 复制现有页面的 `<header>` / `<footer>` 结构。
2. 在六个页面（或全部页面）的桌面导航和移动菜单中同步加入链接。
3. 为新页面添加正确的 `<title>`、description、OG 信息与 `aria-current`。
4. 如需新交互，在 `js/` 中新建模块，并在 `js/main.js` 的 `initPage()` 中初始化。

## 可访问性与动效

- 提供“跳到主要内容”链接、可见焦点样式、语义化地标与 `aria-current`。
- 移动端菜单支持 Escape 关闭、焦点循环与关闭后焦点返回。
- 所有交互按钮均有可见文字或 `aria-label`。
- 尊重系统 `prefers-reduced-motion`：关闭视差、入场动画与平滑滚动，内容始终可见。
- 滚动渐入只改变 `opacity` / `transform`，并通过 IntersectionObserver 一次性触发；滚动监听使用 `requestAnimationFrame`。
- 图片使用固定宽高与懒加载；无外部字体、无 CDN。

## 浏览器支持

在 Chromium（Chrome / Edge）桌面与移动尺寸下开发验证。以下宽度已检查：

- 375px 手机
- 768px 平板
- 1366px 笔记本
- 1920px 大屏

网站为现代浏览器设计，使用 ES Modules、CSS 自定义属性、`<dialog>` 与 IntersectionObserver；不支持这些 API 的旧浏览器会呈现静态可读内容，但交互能力有限。

## Git 版本管理

```bash
git status               # 查看工作区
git log --oneline --graph --decorate
git show v1.0.0          # 查看版本标签
git diff                 # 查看未提交修改
```

提交新修改：

```bash
git add -A
git commit -m "Describe the change"
```

创建版本标签：

```bash
git tag -a v1.0.1 -m "V-Lab Website v1.0.1"
```

项目默认不配置远程仓库，也不会自动推送。需要发布时请自行添加远程并确认内容与隐私信息。

## 上线前检查清单

- [ ] 替换 `config/site-config.js` 中的真实联系方式与社交账号
- [ ] 确认招新状态 `recruitment.open`
- [ ] 用真实作品替换 `js/data.js` 中的示例条目，并移除示例标记
- [ ] 补充真实活动信息，区分已举办与计划中
- [ ] 确认团队姓名、职位与介绍已获本人同意
- [ ] 替换 OG 分享图并填写正式站点 URL
- [ ] 在目标浏览器与真实手机上复查导航、筛选、弹窗与语言切换
- [ ] 确认没有提交私人联系方式、密钥或未授权素材

---

© V-Lab Virtual Creation Club · 虚拟创制社

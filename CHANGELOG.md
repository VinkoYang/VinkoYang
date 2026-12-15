# 更新日志 Changelog

本文件记录 `dev` 分支的技术改动，合并到 `source`（发布）时打 tag。
版本号遵循语义化版本 semver：`vX.Y.Z`

- **Z（patch）**：文字/内容补丁，无结构改动。例：改简介文字、修一个错别字、加一条 news。
- **Y（minor）**：某个页面/模块的调整或新功能，不影响整体结构。例：CV 界面调整、新增一个 section、样式改版。
- **X（major）**：页面结构或站点架构重大调整。例：导航结构重排、数据模型迁移、换主题。

**当前版本：v3.4.0**（`source` 分支，已发布，2026-12-03）。

## 两份日志，别混

| 文件 | 受众 | 写什么 |
|---|---|---|
| 本文件 `CHANGELOG.md` | 自己（技术记录） | 改了哪些文件/数据结构，为什么改 |
| `_data/web/whatsnew.yml` | 访客，公开在 `/whatsnew/` | 只写访客能感知的变化，一两句话 |

## 使用约定

**提交到 `dev` 时**：往最上面「待发布」段里追加一条改动记录。

**合并 `dev` → `source` 时**（= 一次发布），三步：

1. 把这次改动总结成访客视角的条目，加进 `_data/web/whatsnew.yml` **最上面**。
2. 决定版本号该加 X/Y/Z 哪一位（看上面规则）。把「待发布」里逐条累积的流水账**重新归纳总结**（按主题合并同类项，不要照搬罗列），作为 `### [X.Y.Z] - 日期` 插进下面「历史版本」**最上面**。
3. 清空「待发布」段，供下次 dev 提交继续追加。

然后合并打 tag：

```bash
git checkout source && git merge --no-ff dev
git tag -a v1.7.0 -m "版本说明"
git push origin source --tags
```

---

## [待发布]

- content: Ayesha Khatun 换真照片 `images/team/ayesha.jpg`（400×400，从 LinkedIn 头像裁头肩），删掉首字母头像 `ayesha.svg`；`people.yml` 的 photo 注释改为直接写首字母 SVG 规格。Akib、Nhat Ton、Ayesha Khatun 补 LinkedIn（`website` 字段）。
- style: 无照片首字母头像 `images/team/ayesha.svg` 配色由紫底白字 `#7c3aed`/white 改为深蓝底米色字 `#304B8E`/`#FFF3E7`（对比度 7.6:1），`people.yml` 的 photo 注释写明这套配色。删除模板遗留、站内无引用的 5 个紫色头像 `images/team/{albert-hibbs,george-zweig,robert-hellwarth,thomas-curtright,william-frazer}.svg`。
- feat: 新增 `mentoring_role: master_mentor`（不写 thesis 的硕士，本人是 research mentor 不是 thesis advisor）。`_pages/about.md` 和 `cv/build-cv.js` 加 "Master Research Mentor" 小节，排在 Master Thesis Advisor 后面；`_pages/team.md` 的分组允许一组含多个 role，master_advisor 和 master_mentor 都归在 "Master's Students" 下。Amrit Silwal 由 `master_advisor` 改为 `master_mentor`。`people.yml`、`student_guidance.yml` 注释同步。
- content: `people.yml` 新增三名学生，都上 Team 页：Mohammed Abdullah Al Akib（M.S. Mechanical Engineering，2026 起，`master_mentor`）、Nhat Ton（Doctor of Engineering in Mechanical Engineering，2026 起，`doctoral_advisor`）、Ayesha Khatun（Doctor of Engineering in Industrial Engineering，2026 起，`doctoral_advisor` + `co_advised: true`，主导师 Dr. James Curry）。照片 `images/team/akib.jpg`、`nhat-ton.jpg`（400×400，Akib 原图是 LinkedIn #OPENTOWORK 框，裁到只剩脸）；Ayesha 暂用首字母头像 `ayesha.svg`。feat: 新增可选字段 `co_advised`，`_pages/about.md` 和 `cv/build-cv.js` 在该行后标 "co-advised"。`cv/build-cv.js` 的 guidanceLine 在没有 `year_start` 时不输出年份（之前会印出 "undefined"）。
- content: `_pages/lab.md` 招生段要求邮件主题带暗号 `[XRAI-2027]`（mailto 预填主题改为 `[XRAI-2027] Prospective student`），段末加一句 "I read every email, but I can only reply to those that fit…"。目的：区分读过页面的申请和群发套磁，配合 Outlook 规则分拣。暗号含年份，换届时要改。
- content: `_data/web/news.yml` 新增 2026-12-14 news：IISE Annual 2027 摘要录用（oral presentation，Louisville 2027-05-22 至 25），合作者 Rezwanul、Weihang Zhu (UH)。只写摘要录用；proceedings paper 截止 2027-01-17 未交。
- content: `_data/web/news.yml` 新增 2026-12-11 news：AHFE 2027 摘要录用（Paper ID 551，与 KIT IPEK 合作，Málaga 2027-07-26 至 30），链接 Saurbier 讲座 lab news。只写摘要录用，full paper（2027-02-05）未交。
- content: `_data/profile/teaching.yml` Spring 2027 新课改正式名 "ST: Foundations of Robotics: Modeling, Estimation, Planning, and Control"，code 改 `INEN 4399/5301`（两段都 online），简介换成课程正式描述（ROS 2、运动学、粒子滤波、A*/RRT、PID/MPC，全仿真）。锚点由 `#inen-5301-04` 变 `#inen-4399/5301`，站内无引用。
- content: "ST: Collab Robot Ops Pro" 全站改全名 "ST: Collaborative Robot Operations and Programming"（`teaching.yml`、`experience.yml` 两处、`_pages/home.md`），锚点 `#inen-5301-02` 不变。
- feat: `teaching.yml` 新增可选字段 `posts:`（站内 lab news / blog 链接），`_pages/teaching.md` 渲染成 "Lab News & Blog" 一行（fa-newspaper 图标，同窗口打开）。INEN 5301-02 挂 3 条（Fall 2026 结课信、UR10e 入门 blog、Fall 2025 cohort），INEN 6301 挂 5 条（结课信、三篇 Advanced Robotics lab news、UR10e 入门 blog）。
- content: `_data/web/equipment.yml` 新增两张设备卡（2026-12-04 到货）：Orbbec Gemini 305（腕装近距双目深度相机）、Orbbec Pulsar ME450 3D LiDAR（dToF，新 category "3D LiDAR"）。规格来自 orbbec.com 产品页和 ME450 datasheet V1.1。卡片图 `images/lab/equip_orbbec_gemini_305.jpg`、`equip_orbbec_pulsar_me450.jpg`（800×800 方图）。未加进 Orbbec 入门 blog 的 `equipment_id`。
- content: 新增两篇设备入门 blog（Teaching & Learning）：`_posts/2026-12-07-orbbec-gemini-305-onboarding-path.md`（与 335L 对比表、SDK v2、ROS 2 launch 文件是 `gemini_301_series.launch.py`、腕装 hand-eye 标定）和 `_posts/2026-12-07-pulsar-me450-onboarding-path.md`（供电、以太网默认 IP、视场盲区和垂直视场偏上、扫描模式与点密度表、SDK v2.6.3+ 与 `lidar.launch.py`）。`equipment_id` 挂上，两张卡片出现 Training Guide 按钮。cover 为 `images/blog/equip_orbbec_gemini_305.webp`、`equip_orbbec_pulsar_me450.webp`（1600×900，原先误放 lab 的 16:9 图）。ME450 数字全部出自 datasheet V1.1。
- content: `_data/web/projects.yml` 新增 Projects 卡片 "Awesome AR / VR / MR / XR"（GitHub 上自己维护的 AR/VR/MR/XR 资源清单，2026-03 起，持续更新），无封面图，用默认图标。feat: 进行中的项目不写 `end_date`，`_pages/projects.md` 排序改 `sort: "end_date", "last" | reverse`，无 end_date 的排最前、显示 "Present"；yml 头注释把 `end_date` 移到可选字段。页面导语和 SEO description 改为 "Software and open resources I have built and maintain…"，description 加上这份清单。

---

## 历史版本

从 fork 模板改成自己站点内容起(2026-06-11)算起，追溯自动归版。每版一段简要总结，细节改动看对应 commit。

### [3.4.0] - 2026-12-03

**O.U.R. 秋季会议与结课。** 新增三篇 lab news：11-13 两张会议海报（Paniz、Rezwanul），12-02 Rezwanul 海报获 Graduate STEM 第三名（海报以图片嵌入，不再附 PDF），以及 INEN 5301/6301 Fall 2026 结课信（本人口吻，含学生细节，不写成绩）。各配首页 news。research.yml 新增 Voice-Driven AI Tutors 项目，Poster 链到获奖文海报图。teaching.yml 加 Spring 2027：新课 ST: Robotics（INEN 5301-04），AR/VR in Manufacturing 加学期。lab news 布局支持 `cover_caption`，图片 caption 全站改为斜体居中。`.gitignore` 加 `_inbox/`。

### [3.3.10] - 2026-12-01

**新研究项目 Crime Scene MR。** research.yml 加条目(PI 一作，Dr. Cheng-Hsien Lin 为合作者，带 YouTube 演示视频)和缩略图;配套 research post 用 9 张 Unity 编辑器截图(模拟房间)和紫蓝边框封面。research.yml 新增可选字段 `collaborators`,在 Research 页和 research post 上以握手图标显示，与 mentors 区分。

### [3.3.9] - 2026-11-30

**GitHub 主页 README 换成个人简介。** 仓库与用户名同名，GitHub 把根目录 README 当个人主页展示，之前显示的是上游模板文案。原 README 移到 `docs/template-README.md`(修相对链接、加来源说明),新 `README.md` 写身份、XRAI Lab、研究方向、学术链接、精选仓库、招生入口和模板致谢。站点构建不受影响。

### [3.3.8] - 2026-11-29

**Top 100 系列封面重做。** 4 张(AI LLM、HRI & HRC、XR、Robotics)统一为粉黄边框 `FA709A→FEE140` + 薄荷→天蓝底 `84FAB0→8FD3F4`,词云改用各篇文章实际关键词生成，中心词组手动居中，取代原 Gemini 版里带乱码词的封面。`docs/blog_cover.pptx`(不进 git)末尾旧 Robotics 页换成这 4 页，共 39 页。

### [3.3.7] - 2026-11-29

**补齐 blog 封面。** 所有已发布文章都有了封面(13 张，均在 `blog_cover.pptx` 副本里排版、PowerPoint 导出 1600×900 WebP)。TTS 索引用青紫边框 + 天蓝→粉底 + 文字。11 篇 Research Projects 新定紫蓝边框 `7C64D5→4CC3FF` + 绿黄底 + 正文一张实物/场景图 + 短标题。Top 100 Robotics 沿用系列粉黄边框，词云由文章实际关键词生成。原 pptx 未改动。

### [3.3.6] - 2026-11-29

**开源 TTS 索引 blog 上线。** 10 个开源 TTS 项目，清单改编自 @aronhouyu 2026-11-27 的 X 帖子并注明出处。仓库地址和许可证 2026-11-29 逐个对过 GitHub,补正了原帖漏写的 IndexTTS、Fish Speech、F5-TTS 权重、ChatTTS 的许可限制，以及 CosyVoice、GPT-SoVITS 的仓库迁移。能力数字注明是项目方自述，未实测。

### [3.3.5] - 2026-11-25

**Kyozo Link 长文上线。** 正文依据 2026-10-30 投 IEEE GECA 2027 的终稿 "Building Robot Arm Control Software from Nameplate Context via Working Code Iterations",顶部嵌 LinkedIn 演示视频(iframe 写在 post 里，没进 `links.video`:`videos.rb` 只认 YouTube,而且会顶掉 Lab 页 Recent Research 卡片)。三张图在 `images/research/kyozo-link/`。四轮结果按单次运行的描述性结果写，注明 Wilson 区间重叠。作者分工按用户更正：Yang 从一开始参与 robotics 部分，不是中途加入；论文里的顾问工时不上网页。**`research.yml` 按终稿改写 Kyozo Link 条目：** 新摘要(25 个 tool、四轮已完成、AI 写全部代码),start_date 改 2026-09,封面换成实验台照片 `2026_KyozoLink.jpg`,加 `github` 链到 jowarder/kyozo-link-dobot-magician,关键词加 AI-Written Software、Digital Twin。

### [3.3.4] - 2026-11-24

**研究卡片加载瘦身。** 原来唯一一张 PDF 封面改成导出的 jpg，CDN 上的 pdf.js 删掉了。卡片视频去掉 `autoplay`，改用 IntersectionObserver 控制：滚进视口才播放，滚出去就暂停；访客开了减少动效时只停在 poster 帧。用 headless Chrome 实测，首屏没有任何视频请求。

### [3.3.3] - 2026-11-24

**植物识别长文上线。** 数字已对过期末 slides、app 截图和 GitHub 代码。MOTION 仍是空模板。

### [3.3.2] - 2026-11-24

**9 篇研究长文上线。** 第一批 5 篇：RADAR、VLA 对抗攻击、VHI、飓风 MR 培训、VST 全局标定；第二批 4 篇:2020 AR HRI、HAR²bot、VST 可视化误差、深度补全。共 29 张配图，放在 `images/research/<项目>/`。Figure/Table 引用可跳转，文章之间按研究脉络互链。VHI 按论文改了确定性措辞。`research.yml` 补了 5 条 `authors`,修了飓风项目的设备名和错字。**详情页样式。** figure 一律加 `markdown="0"`,避免图注被 GFM 转义；关键词改成灰色 `#tag`;按钮下方的视频和正文加了上边距。MOTION 占位 post 的 `project_id` 对齐 `research.yml`。植物识别长文仍是草稿。

### [3.3.1] - 2026-11-24

**撤回超宽屏放大。** ≥1800px 时 `--container-max` 变宽，但正文和列表各有上限，内容挤在左半边，现在所有屏幕都回到 1100px 居中，`_wide.scss` 只留视频两列。**博客封面补齐。** 27 篇有 `cover`，统一为 `images/blog/<slug>.webp`(1600×900);设备教程从实拍图换成 PPT 封面，PPT 源文件不进 git。修了零宽空格和一处坏掉的 front matter。**删除** Great Mathematicians 博文及其 CSV。

### [3.3.0] - 2026-11-24

**列表页改成 Medium 式。** Blog 是文字在左、16:9 封面在右，新增 `cover` 字段，9 篇设备教程先用实拍图。Research、Projects 改成同一套 `.research-row`，图在左；手机上图下文；关键词和 Tech 胶囊去掉，搜索仍匹配。旧的 `.research-card-h` 卡片样式删除。**博客浏览数和点赞数。** 用 Cloudflare Worker + D1(`workers/post-stats/`)实现，前端是 `post-stats.js`，标题下和文末都显示。**超宽屏(≥1800px)。** `--container-max` 随视口变宽，上限 1920；长文用新的 `--reading-max`；宽屏专用规则集中在 `_wide.scss`。顺带修好了实验室新闻和研究详情页的 46rem 窄版，以前一直没生效。**首页头像卡片。** 手机上改成 128px 头像在上、图标一行；电脑边栏图标不再折行。

### [3.2.1] - 2026-11-24

**Research 加 5 个项目。** RADAR、Kyozo Link、DRIFT、VR Student Retention、Spoken Feedback from Small Local LMs，各配一个 `published: false` 的占位 post。RADAR 的 bib 加了 `project` 回链。KIT IPEK 卡片因为 ICED27 双盲评审先不放。顺手修了 `research.md` 里「没有图」那条分支的 bug：`</div>` 被 kramdown 转义，导致卡片不闭合。现在没有图时也走 `card_media`，显示通用占位图 `placeholder.svg`。

### [3.2.0] - 2026-11-18

**Team 拆回独立页面。** Lab 页过长，`lab_team.html` 内容搬回 `_pages/team.md`（不再是 redirect 存根），include 删除，页内标题随 h1 上提一级；导航在 Lab 后加回 Team（9 → 10 项），首页 team 链接改指 `/team/`。Join the Lab 留在 Lab 页。

### [3.1.3] - 2026-11-18

**恢复首页 Visitor Map。** 还原 99f127d 删除的 `_includes/sidebar.html` 段落（mapmyvisitors 第三方脚本，含深浅色主题切换重载）。

### [3.1.2] - 2026-11-15

**NAMRC 55 投稿与 AR Beam 开源工具上线。** News 加 NAMRC 55 投稿（2026-11-13，只写 submitted）；Research 加论文项目（focus 2 + 4，摘要据投稿摘要，带 YouTube demo 和 GitHub，占位 post published: false）；Projects 加 AR Beam Learning Module 卡片（GitHub、Zenodo v1.0.0、demo），Projects 页导语不再写“学术研究之外”；CV Master Thesis Committee 加 Jannatul Hur。

### [3.1.1] - 2026-11-08

**Cardinal View lab news 与 grants 补充。** 新增 lab news `cardinal-view-2026`（Husky A300 + Gen3 lite、MR 飓风训练与院长体验、LLM pick-and-place、机械臂画画），6 张照片压缩到 1600px，嵌入 AR flooding demo YouTube；About 页 grants 加入 2026 SRUF 本科生 fellowship（Co-PI）。

### [3.1.0] - 2026-11-01

**Lab 页实拍照片与共享设备。** 设备卡片图换成 2026-10 实拍（1600×1600，去 EXIF/GPS；TurtleBot 4、Astra+ 改文件名破缓存）。Lab 页封面改为淡入淡出轮播：`default.html` 新增 `hero_slides` front matter，`site.js` 新 hero slideshow IIFE（6 秒切换，暂停按钮，悬停/聚焦暂停，reduced-motion 默认暂停），XRAI banner + 5 张环境图。equipment.yml 新增配件 `images` 字段和设备 `shared` 字段：UR10e 训练指南配件配实拍图，模拟安全扫描器面板从 Academy Hardware Set 拆成独立配件；Lab 页新增 Shared Equipment 小节（卡片 markup 抽到 `equipment_card.html`），收录 CNC Masters 1440、Haas Mini Mill 2、FARO Quantum E、LearnLab PLC。

### [3.0.0] - 2026-10-27

**站点审计（三轮）与信息架构调整。** 导航 11 → 9 项：Talks 并入 Publications（Invited / Contributed 两组），Team 并入 Lab（`_includes/lab_team.html`），新 `_layouts/redirect.html` 让 `/talks/`、`/team/` 跳到对应锚点；Lab 页新增 Join the Lab。出版物：`ref.bib` 新增 `abbr` 渲染 venue 徽章，每篇输出 ScholarlyArticle/Thesis JSON-LD，新增 Dissertation 段，talk 显示日期区间（`data`/`data_end`）、地点与 Upcoming 并按月排序。SEO：`head.html` 重写（逐页 description、`@graph` 下统一指向 `/#person` 的 Person JSON-LD），主页面进 sitemap，每页恰好一个 h1，`search.json` 收录博客。性能：研究卡片 GIF 改 mp4/webm（`card_media.html`），图片 31.3 → 4.7 MB，MathJax 按 `math: true` 加载，YouTube 点击才加载（`yt_embed.html`）。可访问性：新增 `_a11y.scss`（skip link、焦点环、对比度、移动端首页重排），浅色 `--accent` #2196f3 → #1565c0，标题层级全站修正，axe color-contrast 与 heading-order 归零。去装饰：渐变、hover 上浮、多色按钮、Visitor Map。仓库整理：删模板遗留文件，`papers/` → `files/papers/`（PDF 线上 URL 随之改变），`assets/javascript/` 并入 `assets/js/vendor/`。作者确认的勘误：学位名（D.E.）、课程官方名与编号、奖项年份、邮编、多条 bib 元数据。新 lab news：INEN 6301 传送带码垛挑战，冠军 71.794 s，首页 news 同步。

### [2.6.3] - 2026-10-13

**内容更新。** 新增高中生 Aiden Ma（Westbrook High School）的指导记录：`people.yml` 首条 `mentoring_role: high_school_advisor`（`show_team: false`），About 页与 CV 的 High School Research Advisor 分组首次有内容；lab news 记录 EXPO 2026 首届 AI & Software Pitch Competition 中 MOTION 获第一名（29 人投稿、10 人进决赛），封面从官方 brochure PDF 按 600 DPI 重新渲染裁切；首页 news 与 research 页 MOTION 条目同步更新。新 post《A Quick Start on User Studies for XR Research》，发布前修正 CVI 截断值出处和 Field 一书的作者，并加上 Unity XR learning path 与 Lamar IRB 的链接。README 本地环境说明改写。

### [2.6.2] - 2026-10-12

**内容更新。** 新增 grant：2026–2027 Excellence in Assessment Grant（$5,000，AI-Resilient Assessment），About 页与 CV 同步，首页 news 加一条。新增 lab news：INEN 6301 第二次 UR10e 竞赛，加入传送带与 sensor I/O，Group 2 最快，封面图 1600×1200。演讲系列第四篇《Ten Habits for a Better Science Talk》和《How to Meet People at a Scientific Conference》，均以 Joanne Kamens 的 Addgene 文章为框架，并接回已有文章。修复 Unity XR learning path 的失效链接（Unity Learn VR pathway、Meta 文档与论坛）。

### [2.6.1] - 2026-10-01

**设备 Training Guide 全覆盖。** 照 UR10e 的格式，给其余设备各写一篇 onboarding post（`_posts/2026-10-01-*-onboarding-path.md`，`equipment_id` 绑定 lab 卡片）：xArm 6、Dobot Magician、Husky A300、TurtleBot 4、Virtualis MotionVR、Varjo VR-3、HTC VIVE Pro、Quest 3 & 3S，两台 Orbbec 相机共用一篇（`equipment_id` 写成列表，Jekyll `where` 对数组做包含匹配，`lab.md` 不用改）。每篇按“How to use this + 分步资源表 + What comes next”组织，资料取自厂商文档并逐条 curl 验证；各篇的头条约束分别是：VR-3 的 Varjo Base 不得升级过 4.14（2026-01-01 停止支持）、Astra+ 只受 Orbbec SDK v1 / ROS 2 `main` 分支支持、TurtleBot 4 在校园 Wi-Fi 上需 Discovery Server、Dobot 下载无直链故按文件原名指路；MotionVR / Varjo / Quest / VIVE 加了受试者需 IRB 的约束。`equipment.yml`：新增 TurtleBot 4、HTC VIVE Pro、Orbbec Astra+（3 台）、Gemini 335L、Dobot Magician（10 台）；补 `manual` 与 `accessories`（xArm 的 G1 夹爪 / 相机支架 / Gemini 335，Husky 的 Kinova Gen3 lite / RealSense D435，TurtleBot 的 OAK-D Pro / RPLIDAR A1M8，VIVE Tracker 3.0，Dobot 工具套件）；名称改为官方写法；条目按机械臂 / 移动机器人 / 头显 / 深度相机重排，桌面宽度下每类一行。新增 5 张设备图（`equip_*`，Dobot 图缩到 1600 宽）。

**教学页 Lab Manual。** 新增 `files/teaching/UR_Lab_Manual_v1_2026-10-01.pdf`（Modules 5–11，37 个 activity）；`teaching.yml` 加可选字段 `lab_manual`，INEN 5301-05 与 INEN 6301 挂上，`teaching.md` 让 Syllabus 与 Lab Manual 任一存在即显示；UR10e Training Guide 第 1 步加手册一行。

### [2.6.0] - 2026-09-29

**设备配件与卡片改版。** `_data/web/equipment.yml` 新增可选字段 `accessories`（`name` / `maker` / `description` / `specs` / `links[{label, url, note}]`）。UR10e 录入 7 个配件：WINGMAN 换刀器、Robotiq Screwdriving Solution、EPick、2F-85、Wrist Camera、UR Academy Hardware Set（传送带 + I/O simulator + presence sensors 合为一条）、2 台 SICK nanoScan3 Core；链接以 Robotiq support 站资料为主（说明书、quick start、TCP 与质心表、EC/EU declaration、CAD），外加 UR Marketplace、e-Learning、视频和一条 UR Forum 帖，全部逐条验证可打开（只有 TripleA 产品页对脚本返回 455，浏览器正常）。新 include `_includes/equipment_accessories.html` 按 `equipment_id` 渲染完整条目，链接用博文三线表（Resource / What it is）；标题 `h3` 只放配件名，因为 TOC 原样复制 `h3` 文字，厂商放下一行。UR10e Training Guide 加 “Accessories on our UR10e” 一节并指向 robotiq.com/support，第 3、4 步各加一行跳到对应配件，并修正第 4 步失效的 UR Marketplace 链接（`NhmIAE` → `NhnIAE`，SICK sBot Stop）。Lab 页卡片：图片 1:1，Description 和 Accessories 改成原生 `<details>` 折叠（默认收起，Accessories 标题带数量），UR10e 简介只写机械臂本身，去掉旧的 AirPick 错误；`.equipment-link` 挪到顶层复用。样式在 `_lab.scss` 和新文件 `_sass/layouts/_equipment_accessories.scss`；设计与计划在 `docs/superpowers/` 的 2026-09-29 spec/plan。

**Lab news 与团队。** 新增 lab news《Advanced Robotics (INEN 6301): Cobot Lab Session and a Pick-and-Place Race》：2026-09-28 实验课，UR10e 小组竞速 Group 1 以 11.328 s、0 errors 夺冠，并介绍课程的 UR Educational Robotics Training – Core 认证和装修后的 XRAI Lab；封面图缩到 1600×1200，首页 news 加一条指向。`people.yml`：Rezwanul 换新头像（600×600 JPEG）；Rohith Naini 加头像和 LinkedIn 并在 team 页显示；新增 DE 学生 Mohammad Asifur R Rabby（2025–now）；删除未被引用的 `mobin.jpg`。

**PI 联系方式。** About 和 Team 页 PI 卡片地址下加 `Office · Tel` 一行（电话可点击拨号，样式 `.pi-office`）。`_config.yml` 电话从 1981 更正为 1891，楼名改为 Cherry Engineering Building；城市邮编拆到新字段 `office_city`，只在 CV 抬头由 `build-cv.js` 拼回。

### [2.5.4] - 2026-09-24

**CV 的 Student Guidance 补全。** `cv/build-cv.js` 新增两个此前不存在的小节：`Master Thesis Committee`（读 `student_guidance.yml` 新增的 `master_thesis_committee` 键）和 `Senior Design Team Mentor`（读 `senior_design_teams`）。后者的条目形态与前面几节不同——它记的是一支队伍而不是单个学生，所以另写了 `seniorDesignLine()`：队名放人名栏，项目 / 课程 / 赞助方 / 五名队员逗号分隔放 meta 栏，年份放年份栏，复用现成的 `.cv-people` 样式不新增 CSS。首批内容为博士委员会 Rafiul Azim Jowarder、硕士委员会 Mohammad Mostafijur Rahman、senior design 团队 MechGenius Creations（INEN 4385，赞助方 Lower Neches Valley Authority）。各条目里的 `email` / `advisor` / `note` / `instructor_of_record` / `sponsor_contact` / `qualifying_exam` 等字段只作内部留档，`guidanceLine()` 与 `seniorDesignLine()` 都不渲染——尤其 `instructor_of_record`，senior design 的授课教师另有其人，印在 CV 上会读成自己教的课。

**人员数据补全。** `_data/web/people.yml`：Ayden J Hicks 补 `degree`；alumni 里 Mubarik 和 Ruddro 的 `degree` 从 `M.S.` 改成 `M.S. Industrial Engineering`（这个字段同时喂 CV 的 Master Thesis Advisor 和 team 页 Alumni 表格的 Degree 列）；新增博士生 Rohith Naini（2026 – now）与 Saleh Mohammad Mobin（2024 – 2026）。Mobin 已转投其他导师且尚未毕业，所以留在 `students` 段而非 `alumni`——他没从本组毕业，进校友表是错的；`show_team: false` 只出现在 CV 与 about.md 的 mentoring 履历里，YAML 里加注释说明缘由，免得以后有人看到 `year_end: 2026` 又把他挪进校友表。Rohith 与 Mobin 均无照片，不进卡片网格。

### [2.5.3] - 2026-09-24

**实验室设备资源。** `_data/web/equipment.yml` 新增两个可选字段：`manual`（厂商手册 URL）和 `tutorials`（`{title, url}` 列表）。lab 页设备卡片在描述下方多一排 pill（`.equipment-links` / `.equipment-link`，`margin-top: auto` 贴底，卡片高度不一时链接行仍对齐）；同时按 `item.name | slugify` 反查 `site.posts` 里 `equipment_id` 匹配的 post，命中则设备名变链接并多一个 Training Guide pill，未命中保持纯文本——与 `_pages/research.md` 用 `project_id` 绑定项目 writeup 同一套写法，yml 里不存 URL，改名或写错 slug 只会静默退回纯文本而不是坏页面。`tutorials` 只在没有 post 时渲染，有 post 时由 post 承载完整清单，两处不重复维护。`_pages/lab.md` 里这个 div 必须带 `markdown="0"` 并给相邻 Liquid 标签加 `-%}` 裁空白：不加的话 kramdown 把这一行当成紧跟段落的行内内容，`</div>` 被转义、后面几张卡片的缩进跟着乱（同文件 `.rf-grid`、`.rr-card` 早有同样处理）。首篇内容是 `_posts/2026-09-24-ur10e-onboarding-path.md`，UR10e 四步上手路径——UR e-Series e-Learning（必做，需注册免费账号）、UR10e 用户手册（重点 operation / safety / I/O）、Robotiq 腕部相机课程与手册、LiDAR 安全方案与 HRC 论文，形态沿用 `2026-09-17-unity-xr-learning-path.md`，category 用现有的 `Teaching & Learning` 没另开类别。设计与实施记录在 `docs/superpowers/` 下的 spec 与 plan。注意：SN、资产标签、借用人这类内部资产信息不进这个仓库——站点由公开 repo 发布，提交进去的文件无论是否被页面渲染都可被读取且永久留在 git 历史里。

**CV 与个人资料。** `cv/style.css` 的 `.cv-numbered` `padding-left` 从 16px 加到 24px——`<ol>` 序号右对齐在这条 padding 槽内边缘，槽宽不够时往左溢出，Patents and Publications 到第 10 条时两位数的 "10." 在 9.6pt 下被页边距裁掉半个字；同时给 `::marker` 加 `font-variant-numeric: tabular-nums`。`cv/build-cv.js` 新增 `boldOwner()`，把 Grants 作者串里 CV 主人自己的名字加粗——grants.yml 存的是排好的作者串不是 bib 记录，`formatAuthors()` 够不着；只作用于 CV，About 页不受影响。`_data/profile/experience.yml` 把实验室名统一成 `XRAI (Extended Reality, Artificial Intelligence, and Robotics) Lab`（与 lab.md、home.md 一致），并补上 Advanced Robotics (INEN-6301) 与 Simulation of Industrial Systems (INEN-4375) 两门课，`teaching_experience` 同步；INEN-4375 是本科课，相应条目改成 "at the graduate and undergraduate levels"。`_data/profile/committee_memberships.yml` 跟进 ASME CIE 分委会 2025 年更名 VES → VARE：Secretary 任期收尾为 `2025 – 2026`，新增 `Vice Chair`（`2026 – Present`），2023 – 2025 的 Member-at-Large 发生在改名前保留 VES 原名。

**新论文。** `assets/ref.bib` 新增 AHFE 2026 合作论文 `@inproceedings{rahman2026human}`（A Human-Centered AI Task Management System for Cognitive Load Reduction and Decision Support in Industrial Plant Management，第六作者，PDF 在 `papers/AHFE-Paper-0637.pdf`）及对应的 `@incollection{talk2026ahfe_taskmanager}`（AHFE Hawaii International Conference，Dec 1–3 2026）。`volume`、`pages`、`url` 暂缺：手上是预印版，刊头仍印 "Vol. XXX"，页码不作数，DOI `10.54941/AHFE-Paper-0637` 目前解析不到页面，正式出版后补。PDF 的 `/Title` 元数据是 AHFE 模板残留（Hunt et al. 那篇），标题作者取自正文。

### [2.5.2] - 2026-09-22

**Research 项目写作页的地基（本次发布对访客还不可见）。** 新增 `_layouts/research_post.html`：每个 research 项目一篇长文，front matter 只写 `project_id`（research.yml 标题的 slug），作者 / mentors / 起止时间 / 关键词 / paper·slide·video 按钮全部由 layout 反查 research.yml 渲染，视频取 `site.data.videos`（`_plugins/videos.rb` 给每条 research 视频补 `project_id`，用 `Jekyll::Utils.slugify` 与 Liquid 同源），正文只写内容，元数据不会两边打架。配套把 `_pages/research.md` 里的作者链接和 links 按钮抽成 `_includes/research_people.html`、`_includes/research_links.html`，16:9 播放器容器从 `_videos.scss` 提成通用 `.embed-16x9`，`.research-meta` 等三条规则从 `.research-card-h` 里提到顶层——都是为了写作页和卡片页共用一套实现，不留要同步的副本。`_posts/` 下 17 篇项目写作占位文章全部 `published: false`，逐篇写完审核后改 `true`，research 卡片标题即自动变成链接；`_pages/blogs.md` 的 "Research Projects" chip 只在已发布数量大于零时渲染。新增 `_plugins/research_post_check.rb`，已发布的写作页若 `project_id` 对不上 research.yml 任何标题就直接构建失败——以前是元数据静默消失、构建照样绿。

**团队名单。** `_data/web/people.yml` 新增三名学生：Amrit Silwal（`master_advisor`）、Ayden J Hicks（`undergraduate_advisor`，专业未定故不写 `degree`）、Paniz Bioucki（`doctoral_advisor`）。`_pages/team.md` 的 Current Students 从一个大网格拆成按学位层级分组，分组依据就是上面这个 `mentoring_role`，和 about.md「Students and Mentoring」共用同一套 category 列表，一处改角色两处同时归位；无 `mentoring_role` 的条目落进末尾的无标题网格，不会消失。卡片 markup 抽成 `_includes/team_card.html`，组名样式 `.team-group-title` 沿用 alumni 表头那套全大写微标题语气。学号那行渲染注释掉（数据仍留在 `people.yml` 作内部记录）。`_data/profile/student_guidance.yml` 新增博士委员会成员 Arif Ibrahim Uyanik——委员会成员按惯例只进这个 CV 专用文件，所以只出现在 CV 的 Student Guidance 小节。

### [2.5.1] - 2026-09-17

新增博文《A Learning Path for Unity and XR Development》(`_posts/2026-09-17-unity-xr-learning-path.md`，分类 `Teaching & Learning`)：把零散的 Unity / VR / AR / 建模资源整合成分阶段学习路径。相对原始清单补齐几处关键缺口 —— Unity 下做 AR 的入口是 AR Foundation 而非直接写 ARCore / ARKit，VR 侧是 XR Interaction Toolkit + OpenXR 而非厂商 SDK；另加 Unity 基础与 C#、独立头显性能优化（on-device profiling、foveated rendering）、素材授权记录习惯、XR 无障碍，以及八周上手计划表。内链到已有的 Unity 版本控制、XR 关键词、目标期刊三篇。`forum.unity.com` 更新为 `discussions.unity.com`。

`docs/2026-09-17-research-project-pages-design.md`：per-project research writeup 页面的设计文档，仅内部记录，站点无改动。

### [2.5.0] - 2026-09-17

视频数据模型重做。原来 `/videos/` 按项目 `end_date` 排序、一个项目只能挂一条视频，两个假设都不成立（视频发布时间常和项目结束时间对不上，一个项目也可能出多条）。现在 `research.yml` 的 `links.video` 是列表 `[{url, date}]`、`teaching.yml` 的 project 视频与 `video_playlist` 各自带 `date`；新增 Jekyll generator `_plugins/videos.rb`，构建时把 research 与 teaching 的视频拍平成 `site.data.videos` 按各自日期全局倒序，YouTube / playlist ID 解析也从 Liquid 挪进 Ruby。`videos.md` 只负责按 `section` 过滤渲染，research 卡片的 Video 按钮支持多条（"Video 1" / "Video 2"），lab 页 "Recent Research" 改取最新一条研究视频。旧数据按原 `end_date` 回填 date，排序不变。同时补上 hurricane MR training 项目的演示视频。

卡片长简介收进 3 行 + "Show more"。抽成通用组件 `_sass/components/_clamp.scss`（`[data-clamp]` / `.js-clamp-text` / `.js-clamp-toggle`）加 site.js 里一个 IIFE，Videos / Research / Projects 三个页面共用。按钮只在文字真被截断时出现——判断不能用 `scrollHeight > clientHeight`，`-webkit-line-clamp` 元素在 Chromium 里两者恒等，改成临时解除 clamp 量完整高度再还原；被筛选隐藏（高度 0）的卡片跳过不误判。clamp 规则挂在 `.js` 下（`head.html` pre-paint 脚本加该 class），无 JS 时显示完整全文而不是展不开的截断。另修 `footer.html`：`site.min.js` 一直没有 `?v=` 缓存参数（`main.css` 早有），导致改了 JS 回访用户仍跑旧脚本。

内容与排版：新增研究项目 "Predictive and Safe Human-Aware Mobile Robot Navigation"（Lamar 2026 SRUF 本科生 fellowship，Justin Barrera 主导，mentors HomChaudhuri / Yang），people.yml 相应新增该 collaborator 与 student；新增博客「Presentation Strategy by Venue」并把 presentation 系列三篇互相内链；博客里的 markdown 表格补上三线表（booktabs）样式，窄屏改为表格自身横向滚动。

### [2.4.3] - 2026-09-05

`_data/profile/teaching.yml`：INEN 5301-05 Collaborative Robot Operations and Programming 的 `semesters` 加 "Fall 2026"。

INEN 5301-05 与 INEN 4375 两门课加课程视频 playlist：teaching.yml 各自新增 `video_playlist` 字段（YouTube watch+list URL）+ `links` 里一条 `playlist?list=` 链接。`_pages/videos.md` 的 "Teaching & Student Project Videos" 段扩展：course 带 `video_playlist` 且 URL 含 `list=` 时，取出 list id 嵌入 `youtube.com/embed/videoseries?list=<id>` 播放器。teaching 页 links 块本就渲染，无模板改动。

### [2.4.2] - 2026-09-02

`_data/profile/teaching.yml` 新增两门 Fall 2026 课程：INEN 6301 Advanced Robotics（博士级 special topics，在 INEN 5301 hands-on UR10e 基础上延伸到 homogeneous transform / DH 正运动学、解析逆运动学与 Jacobian、阻抗与力控、闭环控制推导与 PID、hand-eye calibration、优化式 robot cell 设计，含文献综述与 UR10 原创研究项目、会议论文格式撰写与展示）；INEN 4375 Simulation of Industrial Engineering Systems（离散事件仿真：九步方法论、排队论 Kendall/Little's Law/M-M-1/M-M-c/M-G-1、随机数与逆变换随机变量生成、spreadsheet 手算排队、Arena 建模 + verification/validation + 统计输出分析、capstone 项目）。teaching 页 `site.data.profile.teaching` 循环自动渲染，无模板改动。

### [2.4.1] - 2026-09-02

新增 lab news 条目 `_lab_news/inen5301-fall2025-cohort.md`（date 2025-12-07）：INEN-5301 Collaborative Robot Operations and Programming 第二次开课（首次 fall 2024，本次 2025 fall，10 人注册 / 7 个 A），涵盖课程内容、UR10 cobot 两个学生个人项目（Task-1 Pick & Place、Task-2 Writing Task with L-ID）与期末展示合影（Md Al Amin Khan、Arafat Bin Fazle，instructor Wenhao Yang 居中）。封面图 `images/lab/news/2025-12-07-collab-robotics/presentation-day.jpg`（1600×900，原图即 16:9，quality 82）。无 gallery，未加首页 news 短条目。

两个学生 demo 视频（Task 1 `owRrbLbY2q0`、Task 2 `22OX8TqLNnA`）落三处：lab news 正文内嵌播放器（新增 `.labnews-videos` 网格 + `.labnews-video` 响应式 iframe，样式在 `_sass/components/_lab-news.scss`，raw HTML 块带 `markdown="0"`，iframe `loading="lazy"`）；`_data/profile/teaching.yml` 中 INEN 5301-05 课的 `projects:`（原空）加两条，teaching 页自动渲染成链接；`_pages/videos.md` 新增 "Teaching & Student Project Videos" 段，遍历 `site.data.profile.teaching` 各 `projects` 中带 youtu 链接的条目并嵌入播放器，复用 research videos 段的 youtu.be / watch?v= ID 解析逻辑。

### [2.4.0] - 2026-08-29

新增 lab news 模块（XRAI Lab 图文动态，与首页个人 news 短条目、blog 长文三者分开）。新建 collection `lab_news`（`_config.yml` 加 `collections` + `defaults`），条目放 `_lab_news/` 且**不带日期前缀** —— 非 `_posts` 的 collection，Jekyll 不剥离文件名日期，排序统一走 front matter 的 `date:`。front matter 含 `cover`（封面，与 gallery 分开）、`gallery`（`{src, caption}`）、`summary`、`tags`，图片路径相对 `images/`，与 `research.yml`、`equipment.yml` 一致。

三个渲染面：`_includes/lab_news_carousel.html` 轮播（lab 页 About 卡片下方，最新 5 条）、`_pages/lab_news.md` 归档页 `/lab/news/`、`_layouts/lab_news.html` 详情页（未复用 `post.html` —— 后者硬编码 `/blogs/` 面包屑、TOC 侧栏与 `BlogPosting` schema，本 layout 用 `NewsArticle` 且无 TOC）。轮播走原生 CSS scroll-snap + `assets/js/site.js` 里一个独立 IIFE，未引入 Bootstrap JS bundle；样式集中在新建的 `_sass/components/_lab-news.scss`，全部用现有 CSS 变量，暗色模式无需额外规则。lab news 天然不进 `/blogs/` 与 `feed.xml`（两者分别遍历 `site.posts` / `site.posts` + `site.data.web.news`，都不碰 `site.lab_news`）；`assets/search.json` 则补了一段遍历 `site.lab_news`，否则详情页永不进站内搜索索引。

轮播最终定为纯手动：初版的自动播放 + 暂停/播放按钮全部拿掉 —— 按钮本是为 WCAG 2.2.2（自动移动内容需可暂停）而加，内容不再自动移动后按钮连同 `pauseReasons` 状态模型一起失去存在理由。期间还修掉一个致命问题：kramdown 会转义 `.labnews-carousel-head` 等三处标记，导致轮播在 `/lab/` 上一直是坏的。归档页与轮播统一改成先对完整 `site.lab_news` 按 `date` 倒序、再做 `where_exp` 过滤（Liquid 的 `where` 之后再 sort 顺序不稳，两处会不一致甚至跨构建横跳）。可访问性收尾：圆点保留 8px 视觉尺寸但用 `padding` + `background-clip: content-box` 撑出 24px 热区并补 `:focus-visible`；封面图 `alt` 置空避免屏幕阅读器把标题读两遍；日期格式统一 `%b`。详情页排版另修一处：wrapper 加 `labnews-wrapper` 收到 `46rem` 并解除 `.post-body p, li` 的 `max-width: 68ch` —— 那个 68ch 是给 `post.html` 的「正文 + 220px TOC」两栏设计的，本页无侧栏时文字被压在 1100px 容器左侧、右边空一大块，而封面图和标题却满宽。

首条内容：2026-08-28 Simon Saurbier（KIT / IPEK）human–machine symbiosis seminar，配三张现场照（长边 1600px、quality 82），首页 news 加一条短条目指向详情页。

VHI（IDETC/CIE 2026）成果补齐 slides 与 talk 视频：`research.yml` 对应条目补 `video` 与 `slide`，Research 页与 Videos 页自动生效（后者遍历 `research.yml` 中带 youtu 链接的条目）。`assets/ref.bib` 的 `yang2026seeing` 与 `talk2026idetc_vhi` 补 `slides={}` / `video={}`；`_layouts/bibtemplate.html` 原不认这两个字段，新增 Slides / Video 两个 `btn-pill`，`_sass/components/_buttons.scss` 补对应配色。Publications 与 Talks 共用该 template，两页同时生效。

### [2.3.1] - 2026-08-23

News 加一条 ASME IDETC-CIE 2026 参会消息：chair 两个 VARE UX / Human-Machine Interaction session（CIE-31-01、CIE-31-02，附 session gallery 链接），本人 presentation《Seeing Isn’t Believing: the Vertical–Horizontal Illusion Across Screens and XR Headsets》，学生 Rezwanul Ashraf Ruddro presentation《An LLM-Integrated VR Framework for Avatar-Driven Oral Assessment of Student Learning Outcomes》。首页侧栏 news 显示条数从 3 条改为 5 条（`_includes/sidebar.html`）。

### [2.3.0] - 2026-08-22

新增 research 条目《Path Planning Using Industrial Robotics for Automation of Route-Based Vibration Data Collection》（Avinash 主导，TurtleBot 4 / ROS 2 路线式振动巡检，mentor 以 Wenhao Yang 领衔），含配图与 YouTube 演示（最终 `YtjXZ8cdC8E`），经 `_pages/videos.md` 的 `links.video` 自动同步到 /videos/，News 加一条。post 支持 `last_modified_at` front matter，详情页与列表页在 date 后显示 "Updated"；`links-resources` post 补充 Cardinal Connect 笔电借用与 Remove Equipment from Campus 信息。修复顶部导航在 768–992px 宽度下 tab 显示不全（展开断点 md 改 lg，加 overflow-x 兜底）。移除退出 program 的 Abdul Aziz Rashid Hamed Al Badi（people.yml 条目 + 照片）。

### [2.2.0] - 2026-08-17

Team 页支持新的导师分类（本科生/高中生导师），学生卡片新增 Lamar ID 展示，补充一张学生照片。首页 Recent Research 模块从 3 卡单行改为 4 卡 2x2 网格。

### [2.1.1] - 2026-08-14

新增两篇教学向博文：《Graduate Research Presentation Expectations》讲研究生做 research PPT 的标准与常见问题；《How to Build a Good Research Presentation》讲通用 research talk 结构/大纲/时间分配/格式规范，附外部资源链接（Princeton PCUR、PLOS Ten Simple Rules、UCSB Grad Slam、UNC poster tips 等）。另将 office 房间号改为 Cherry Building Room 2628。

### [2.1.0] - 2026-08-06

新增 Projects 板块（个人软件项目，与学术 research 分开）：`/projects/` 页面 + 数据源 `_data/web/projects.yml`（含 webpage/github/demo/docs/blog 多链接类型），`nav_pages` 加入 projects；首条内容 Wherefold，强调「自建结构化景点数据库 + 在此之上做的可视化平台」两层贡献。首页新增「Software I've Built」横向长卡片区（`_sass/layouts/_home.scss` 新样式，含 status 药丸/技术栈 chip/CTA，独立于 research 卡片形状），About 段落加一句引导；「Recent Projects」标题改名「Recent Research」避免混淆。新增建站博文《Building Wherefold》（数据库字段清单、使用指南、v0.1.0→v0.13.0-alpha 开发里程碑）。News 加一条 Wherefold 上线消息。

配套仓库整理：删除无引用的 `_sass/bootstrap_bak.scss`，5 篇 `_posts` 文件名统一 kebab-case；静态资源目录分层（`images/logos`、`images/profile`、`files/slides`、`files/posters`、`files/teaching`、`files/templates` 等），修正 `teaching.yml` 中两处失效的 syllabus 链接，清理若干零引用文件。构建产物 59 个站内资源链接逐一校验无死链。

### [2.0.1] - 2026-08-04

新增 4 篇关键词速查博文（AI/LLM、Robotics、XR、HRI & HRC），补 categories/tags，修正草稿遗留的拼写/文件名/格式问题。

### [2.0.0] - 2026-07-30

排版/配色系统重做(Material Blue 四档 accent scale，覆盖 CV 与全站)、`_data` 拆分 profile/web 并接入 CV 自动生成流水线(`cv/build-cv.js` + puppeteer 出 PDF)、CV 排版与字体改版、What's New 移到页脚、修复若干布局 bug(标题间距、页面淡入、`liu2026all` bib 词条类型)。

### [1.6.0] - 2026-07-29

上线 blog 板块(LLM skills / Unity VC / 文献检索指南)，avatar+favicon 换 SVG，post 目录样式调整。

### [1.5.0] - 2026-07-11

Lab 页打磨、alumni 更新、加 Google Analytics、可访问性/对比度修正。

### [1.4.0] - 2026-06-21

加访客地图、独立 Videos 页、research 项目排版改进。

### [1.3.0] - 2026-06-18

Lab 页通栏 banner、PI 简介扩充、people 数据合并、图片压缩提速。

### [1.2.0] - 2026-06-15

换自定义域名、主页改版、publication 搜索/引用改进。

### [1.1.0] - 2026-06-13

加 Lab 页(设备/alumni 表)、扩充 research 项目(AR/遥操作机器人/网络安全)。

### [1.0.0] - 2026-06-11

站点用自己内容首次上线：publications、academic services、education。

v1.0.0 之前(2020-2026-04)是上游模板 sbryngelson/academic-website-template 自身的开发历史，不算进本站版本号。

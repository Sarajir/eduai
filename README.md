<div align="center">

# Same-Week Bridge

**同一周 · 课堂与家庭对齐的 SEL 试点工具**

8 周可复用话术与流程 · 可选双语家长页 · 课次日志 · 校准 & 视角实验室

[![Live site](https://img.shields.io/badge/🌐_线上站点-eduai-0d9488?style=for-the-badge&labelColor=134e4a)](https://sarajir.github.io/eduai/)
[![Source](https://img.shields.io/badge/仓库-GitHub-181717?style=for-the-badge&logo=github)](https://github.com/Sarajir/eduai)

*界面支持 **English · 中文** · 浏览器本地运行 · 无需学生账号*

<br/>

</div>

---

| 🏫 **课堂** | 🏠 **家庭 & 迭代** |
|:--|:--|
| 每周 **25 分钟主课 + 四次短练习**；情境练习与 **目标句式**；**打印资料包** 直接上夹板 | **一页纸** 微练习（英 + 可选中）；**迭代日志** 仅存本机、可导出 JSON；**校准 / 视角** 可打印实验页 |

> **Scope**  
> 教学情境下的语言与流程参考。**不**提供心理咨询、诊断或危机干预 → 详见站内 **Safety & scope**。

---

## 2026-12-18 · 教师快速上手

[八周教师指南](https://sarajir.github.io/eduai/week/1/kit/?guide=all) · [第一周 10 分钟课件](https://sarajir.github.io/eduai/week/1/slides/?length=10) · [中文 PDF](https://sarajir.github.io/eduai/teacher-guides/quick-start-zh.pdf) · [English PDF](https://sarajir.github.io/eduai/teacher-guides/quick-start-en.pdf)

离线使用时运行 `npm run preview:offline`，打开 `preview.local/Teacher-Quick-Start.html`。第一张是使用说明，后面八张对应八周。点周次进入本周第一页，或从教师工作台选择「教师快速上手」。班级初次体验可选 10 分钟免打印，投屏依次为开场、示范、同桌练习、收尾。25 分钟主课使用整周课件前七张。翻页可用左右键，精简课结束后返回精简教案。

- `/week/N/kit?guide=all` 打印一张总览和八张周指南。整周教材仍是 8 页，快速上手替换原第 1 页，原备课提示可在线展开。纸质指南同页保留两种时长。
- `/week/N/kit?page=1` 查看本周备课，点击教材页码或课件序号可打开对应内容。整周投屏 12 张，另有独立的 `/week/N/slides?length=10` 精简课件 4 张。
- 离线版可直接切换语言、投屏、打印。向家长发链接或扫描工作台二维码需要联网。
- 发布时 `scripts/pages.mjs` 为教师页、课件及学生分享链接生成静态入口。修改指南后请同步更新 `public/teacher-guides/` 的中英文 PDF。

## 2026-12-18 · 八周，每周五课

[打开小桥镇](https://sarajir.github.io/eduai/) · [第五周示例](https://sarajir.github.io/eduai/week/5) · [教师工作台](https://sarajir.github.io/eduai/teacher)

面向小学二至四年级，8 周共 40 节。每周课堂建议用时依次为 25、5、8、3、7 分钟，约 48 分钟，家庭活动另计。星期只是建议顺序，孩子可任选、重玩，不要求连续打卡。

| 日期 | 老师带着练 | 学生独立或在家练 |
|---|---|---|
| 周一 | 情境示范、角色互换 | 互动绘本 |
| 周二 | 两人对话，对照不同说法 | 三个短情境，可比较两种回应的结果 |
| 周三 | 在课堂中练习，课后追问一次选择 | 每周不同的互动游戏 |
| 周四 | 示范生活中的用法 | 一个人演或与家人一起练 |
| 周五 | 先等学生自己想，再按需给线索 | 新情境，可选提示和示例，制作回顾卡 |

运行 `npm run dev`。从 `/week/N` 进入，周二 `/week/N/practice`，周四单人版 `/week/N/solo`。教师工作台切换日期后可预览当天儿童活动并选择分享链接。打印包第 7 页列出五课，第 8 页附本周游戏追问。通过 `npm run preview:offline` 生成离线版，离线时不提供分享二维码。旧版下载包未随之更新。

本周“练过”仅表示到过该活动的收尾环节。只在当前标签页的 sessionStorage 记录五个标记，不保存选项或录音。共用设备换人时可以清除本周标记。教师观察日志仍使用原先的本机存储，请避免在学生共用设备填写。

## 2026-12-17 · 八周课堂与家庭活动（上一版）

在[小桥镇](https://sarajir.github.io/eduai/)或离线预览 `preview.local/Bridge-Town.html` 选一周，可进入原故事、新游戏、三分钟亲子练习和可打印回顾卡。教师工作台包含每天的教案、课堂投屏、打印材料、班级观察与原故事投屏。每周课内 25 + 5 + 8 + 3 + 7 分钟，可按班级情况调整。孩子不需要注册或完成线上打卡。

| 周 | 周一课堂 | 周三新游戏 | 周四家庭活动 |
|---|---|---|---|
| 1 | 同一扇窗 | 心情调色盘 | 晚餐小剧场 |
| 2 | 静音排练 | 小小鼓手 | 客厅指挥家 |
| 3 | 桌上的分界线 | 请求小火车 | 借物交换站 |
| 4 | 名字广播站 | 灯笼带路 | 两盏安心灯 |
| 5 | 秘密建筑师 | 萤火虫救援 | 亲子交换日 |
| 6 | 赛后小记者 | 豆袋投投乐 | 纸团友谊赛 |
| 7 | 双面漫画 | 纸杯传声筒 | 家庭回声画 |
| 8 | 小镇博物馆 | 星空连线 | 口袋里的星星 |

开发时打开 `/week/N`（N 为 1 至 8），活动子路径为 `game`、`home`、`card`。原故事仍使用 `/learn/N`。教师入口为 `/teacher?week=N`。从 `/week/N/kit` 可单页或整套打印 8 页 A4 教材，从 `/week/N/slides` 可用方向键翻页、显示挑战提示或导出 12 页横版课件。切换语言后可再打印另一语言。[教师工作台](https://sarajir.github.io/eduai/teacher)可以复制活动链接或展示二维码，家庭任务单也附有本周入口。

维护时在 `src/course/weekN.ts` 编辑新增七周的中英文内容。共享教学流程在 `src/course/units.ts`，互动在 `src/course/Games.tsx`，展示组件沿用 `src/week5`。第五周保留独立教案与游戏。离线 HTML 用 `npm run preview:offline` 重建，PDF 需另从打印视图导出。插画版本见 [DATA_MANIFEST.md](DATA_MANIFEST.md)。

## 2026-12-17 · 第五周完整样课

二至四年级的「我需要怎样的帮助？」让学生先指出困难，再选择需要的支持，最后接回任务。课堂和家庭使用不同情境。没有设备的孩子可以用课堂例子完成回顾。

- 教师从 `/teacher?week=5` 选周一至周五。25 分钟主课与 5、8、3、7 分钟练习对应课件第 1、8、9、10、11 张。班级观察可带入原有日志，确认保存后留在当前浏览器。
- 在 `/week/5/kit` 打印 8 页 A4 教材，在 `/week/5/slides` 投屏或打印 12 张横版课件。方向键翻页，周五的谜题可按需揭晓。打印课件保留谜面，线索见教师教材第 3 页。
- 儿童从 `/week/5` 进入原有迷宫 `/learn/5`、萤火虫记忆游戏 `/week/5/fireflies`、三分钟亲子角色互换 `/week/5/home` 和回顾卡 `/week/5/card`。无注册、排名或线上提交，纸笔和口述均可。
- 保留原有课堂模式、提示时机、家庭共练页与自定义练习单。新增插画见 [DATA_MANIFEST.md](DATA_MANIFEST.md)。

## 2026-12-17 · 小桥镇八周版

初版的第 1、5 周已扩展为八周中英双语故事，面向二至四年级。每周均可独立打开，有投屏讨论问题、观察提示和三分钟家庭活动。

| 周 | 故事 | 互动与练习 |
|---|---|---|
| 1 | 草莓蛋糕店 | 装饰蛋糕，从两位朋友的角度说出感受与原因 |
| 2 | 花园音乐会 | 点身体线索，跟花朵开合练习暂停，可自行跳过 |
| 3 | 风筝工坊 | 组合边界和请求，换位复述 |
| 4 | 小镇邮局 | 开信、选择是否直接求助、贴邮票向老师表达需求 |
| 5 | 树屋探险 | 走两条路线，判断需要多少提示 |
| 6 | 纸船比赛 | 三个弯道选水路，体验胜负和平局，练习鼓励 |
| 7 | 木偶小剧场 | 抽地点和事件，交换木偶，可选 90 秒计时 |
| 8 | 星灯庆典 | 选一幕重演，可选 30 秒计时，选择可信成人类别后可打印纪念卡 |

儿童的选择只保留在当前活动中。朗读取决于设备上的语音支持。

从教师工作台选择周次，可投屏、暂停讨论、生成资料、打印家庭共练或记录班级观察。第五周可以选择开局显示提示，或等孩子主动请求。课堂日志仍保存在当前浏览器。离线文件和本地站点不共享日志，请在原浏览器和原站点查看已有记录。

双击 `preview.local/Week-5.html` 直达第五周，或打开 `preview.local/Bridge-Town.html` 查看全镇。需要重建时运行 `npm run preview:offline`。离线版不显示分享二维码，本机开发地址也无法供其他设备扫码访问。正式构建在 `/eduai/` 下运行。

## 站点地图

|  |  |
|:--|:--|
| **小桥镇** | `/`、`/learn/1` 至 `/learn/8` |
| **教师工作台** | `/teacher`，投屏 `/classroom/1` 至 `/classroom/8` |
| **家庭共练** | `/family`、`/family/1` 至 `/family/8` |
| **Home** | `/guide` 原有工具总览与快速入口 |
| **Program** | 8 周大纲与周目标 |
| **Generator** | 按周生成流程表、家长页等 |
| **Log** | 课次反思（localStorage · 导出 JSON） |
| **Calibrate** | 预测 → 尝试 → 对照 |
| **Perspective** | 双视角讨论卡与桥接问题 |
| **Community** | 教师录像 / 说课链接分享与投稿说明 |
| **Support** | 官方危机热线与急救入口（本站不提供咨询论坛或通话） |
| **Safety** | 边界、数据与伦理 |

发布与更新站点：见下文「部署到 GitHub Pages」（面向维护者，不在公开站点内展示）。

---

## 本地开发

```bash
npm install
npm run dev
```

在浏览器打开终端里的地址（多为 `http://localhost:5173/`）。开发时使用站点根路径 `/`。

---

## 生产构建与预览

生产环境使用路径前缀 **`/eduai/`**（与 GitHub Project Pages 一致）。

```bash
npm run build
npm run preview
```

预览时在地址后加上 **`/eduai/`**，资源路径才与线上一致。

---

## 部署到 GitHub Pages

目前从 `gh-pages` 分支根目录发布。更新源码后还需运行 `npm run deploy:gh-pages`，再检查线上八周入口、打印教材及课件。

> **要点：** 必须发布 **`npm run build` 后的 `dist/`**。  
> 若用仓库根目录的开发版 `index.html`（引用 `/src/main.tsx`），线上会 **白屏**。

<details>
<summary><strong>方式 A · 可选</strong> — 推送到 <code>main</code> 自动部署（GitHub Actions）</summary>

<br/>

如需切换到自动部署，先将 [工作流模板](hosting/deploy-pages.workflow.yml) 复制为 `.github/workflows/deploy-pages.yml` 并提交。配置完成后，推送到 `main` 会在云端构建并发布 `dist/`。

**首次启用（只做一次）：**

1. 打开 **GitHub → 仓库 → Settings → Pages**  
2. **Build and deployment → Source** 选 **GitHub Actions**（不要再用 “Deploy from a branch” 指向 `main` 根目录）。  
3. 到 **Actions** 里确认 **Deploy to GitHub Pages** 跑绿；约 1–3 分钟后刷新 [线上站点](https://sarajir.github.io/eduai/)。

若本机用 **HTTPS + Personal Access Token** 推送时提示缺少 **`workflow` scope**：

1. 打开 [Personal access tokens](https://github.com/settings/tokens)，编辑正在使用的 token，勾选 **`workflow`**，保存后在本机再执行 `git push`；或  
2. 把 `git remote` 改成 **SSH**（`git@github.com:Sarajir/eduai.git`），用已配置的 SSH 密钥推送，通常可绕过 PAT 的 workflow 限制；或  
3. 在仓库网页 **Add file → Create new file**，路径填 **`.github/workflows/deploy-pages.yml`**，将 [`hosting/deploy-pages.workflow.yml`](hosting/deploy-pages.workflow.yml) 里从 **`name: Deploy`** 到文件末尾整段粘贴进去，提交后本地执行 `git pull` 与远端对齐。

<br/>

</details>

<details>
<summary><strong>方式 B · 当前</strong> — 手动发布到 <code>gh-pages</code> 分支</summary>

<br/>

```bash
npm run deploy:gh-pages
```

然后在 **Settings → Pages** 把 **Source** 设为 **Deploy from a branch**，分支 **`gh-pages`**，文件夹 **`/ (root)`**。  
（若已改用方式 A，请不要再同时依赖 `gh-pages`，以免混淆。）

<br/>

</details>

---

## 命令速查

| 命令 | 说明 |
|:--|:--|
| `npm run dev` | 本地开发 |
| `npm run build` | 类型检查 + 构建（含 `404.html` 便于 SPA 子路由） |
| `npm run preview` | 本地预览生产包 |
| `npm run preview:offline` | 生成本地独立 HTML |
| `npm run lint` | ESLint |
| `npm run deploy:gh-pages` | 构建并发布到 `gh-pages` |

---

## 目录结构（节选）

```
same-week-bridge/
├── src/
│   ├── town/          # 小桥镇故事、教师工作台和家庭页
│   ├── components/    # 布局与通用 UI
│   ├── pages/         # 路由页面
│   ├── i18n/          # 中英文案与语言上下文
│   ├── lib/           # 生成器与实验室逻辑
│   └── data/          # 周次与课程数据
├── public/town/       # 插画，详见 DATA_MANIFEST.md
├── hosting/           # Pages workflow 模板（可复制到 .github/workflows/）
└── index.html         # 开发入口（勿直接当静态站根文件发布）
```

---

<div align="center">

<br/>

**[打开线上站点](https://sarajir.github.io/eduai/)** · **[查看源码](https://github.com/Sarajir/eduai)**

<br/>

*用于教育与非商业试点时，请遵守所在机构与家长沟通规范。*

</div>

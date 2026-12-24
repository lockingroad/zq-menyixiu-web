# 枣强卷帘门维修服务网站

“枣强门壹修”本地服务展示站，基于 Next.js 构建。网站用于承载卷帘门、伸缩门、道闸杆、防盗门等安装维修服务信息，并补充常见故障知识库与抖音公开案例内容。

## 技术栈

- Next.js 16
- React 19
- 原生 CSS
- Markdown 内容源：`gray-matter` + `remark`

## 本地开发

安装依赖：

```bash
npm install
```

启动开发环境：

```bash
npm run dev
```

默认访问地址：

```text
http://localhost:3000
```

运行内容测试并构建生产版本：

```bash
npm test
npm run build
```

本地预览生产版本：

```bash
npm run start
```

### SEO 回归检查

完成生产构建后，在一个终端运行 `npm run start -- --hostname 127.0.0.1 --port 3461`，另一个终端运行 `npm run check:seo`。脚本会验证无效 FAQ 返回 404 和 noindex，并逐页核对站点地图、规范链接、标题、分享图和相关链接。正式发布后可执行 `npm run check:seo -- --production` 检查线上版本。两条检查命令都只读取网页。

## 项目结构

```text
.
├── content/
│   └── faq/                  # FAQ Markdown 内容
├── public/
│   ├── images/               # 站点图片素材
│   ├── videos/               # FAQ 播放版
│   └── robots.txt
├── src/
│   ├── app/
│   │   ├── faq/
│   │   │   ├── [slug]/page.js
│   │   │   └── page.js
│   │   ├── sitemap.js        # 从站点路由生成 /sitemap.xml
│   │   ├── layout.js
│   │   └── page.js           # 首页
│   ├── components/           # Header / Footer / 回顶等公共组件
│   ├── lib/
│   │   ├── config.js         # 电话、服务项、抖音信息、案例配置
│   │   ├── markdown.js       # FAQ 读取与渲染
│   │   ├── service-pages.js  # 服务详情与 FAQ 关联
│   │   └── site-routes.js    # sitemap 与 IndexNow 共用的路由
│   └── index.css             # 全局样式与设计 token
├── next.config.js
├── package.json
└── README.md
```

## 内容维护

### 1. 修改首页和服务信息

以下内容主要在 `src/lib/config.js` 维护：

- 联系电话
- 抖音主页链接
- 抖音账号信息
- 主营服务项
- 首页“近期真实维修案例”

首页结构本身位于 `src/app/page.js`。

独立服务页由 `src/lib/service-pages.js` 维护。首屏有对应实拍时使用 `heroImage`，没有时在 `brief` 列出三项来电前需要确认的信息。`relatedServices` 填关联服务的 slug，`relatedFaqs` 只放与该门型有关的故障文章。新增服务后同步更新 `public/llms.txt`。

新增真实维修记录时按[添加维修案例说明](docs/添加维修案例说明.md)核对地点、图片及公开字段。

### 2. 修改 FAQ 知识库

FAQ 内容来自 `content/faq/*.md`。每篇文章使用 Markdown 编写，并通过 `src/lib/markdown.js` 读取。

新增 FAQ 的基本步骤：

1. 在 `content/faq/` 下新增一个 `.md` 文件。
2. 补充 frontmatter，例如 `title`、`date`、`updated`、`tag`、`excerpt`、`readTime`。
3. 文件名会作为文章的 `slug`，自动生成详情页路由。

视频型 FAQ 还可以配置 `sourceUrl`、`video`、`poster`、`images`、`faqs`、`performance`、`relatedService` 和 `reviewer`。公开表现数据必须带 `performance.asOf` 日期，避免把持续变化的抖音数字展示成永久最新值。

### 3. 修改站点样式

全局配色、按钮、卡片、响应式布局等都在 `src/index.css` 中维护。

## 页面说明

- `/`：首页，包含服务介绍、真实案例、FAQ 摘要、抖音信息
- `/faq`：FAQ 列表页
- `/faq/[slug]`：FAQ 详情页
- `/faq/roller-door-limit-adjustment`：限位器调节实拍视频 FAQ
- `/faq/roller-door-limit-adjustment-not-working`：限位调整无效与自动溜车诊断视频 FAQ
- `/faq/roller-door-backup-power`：停电后储备电源快接开门视频 FAQ
- `/services/remote-control-repair`：遥控器与控制器维修
- `/services/motor-limit-repair`：电机与限位维修
- `/services/roller-door-repair`：卷帘门维修
- `/services/garage-door-repair` 提供车库门安装维修说明
- `/services/retractable-gate-repair` 介绍电动伸缩门检修与安装
- `/services/barrier-gate-repair` 介绍道闸和车牌识别调试
- `/services/security-door-repair` 介绍防盗门安装维修
- `/services/smart-lock-installation` 说明智能锁安装条件
- `/services/access-control-repair` 介绍门禁和磁吸锁检修
- `/cases` 按地点列出上门记录，带 `slug` 的记录在 `/cases/[slug]` 有详情页

## 部署

这是标准 Next.js 项目，可直接部署到 Vercel 或其他支持 Node.js 的平台。

Vercel 常规流程：

1. 推送到 Git 仓库。
2. 在 Vercel 导入仓库。
3. 使用默认 Next.js 构建配置即可完成部署。

### 部署后通知 IndexNow

站点已在根目录托管 IndexNow 密钥文件，并提供批量提交脚本。应在新版本已经可以通过 `https://menyixiu.cn` 访问后执行，避免构建尚未部署时提前通知搜索引擎。

先预览即将提交的 URL 和请求体：

```bash
npm run indexnow:dry
```

提交 sitemap 中的全部规范 URL：

```bash
npm run indexnow
```

只提交本次新增或更新的 URL：

```bash
npm run indexnow -- /services/remote-control-repair /services/motor-limit-repair /services/roller-door-repair
```

提交结果可在 Bing Webmaster Tools 的 IndexNow 页面查看。不要把 `npm run indexnow` 放进 `next build`，应由部署完成后的 CI 步骤或人工发布流程调用。

## 当前内容特点

- 首页文案已经按枣强本地维修场景做过收敛
- 抖音信息区使用公开主页内容整理，不再使用搜索页跳转
- Footer 与按钮已去掉不稳定的深色背景 emoji 表现

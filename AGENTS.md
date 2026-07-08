# AGENTS.md

## 项目说明

本项目是一个 AI 文章摘要 Web 应用。

核心能力：

- 接收公开文章 URL，并提取可阅读的文章正文。
- 调用 OpenAI API 生成三种长度的摘要：一句话摘要、短摘要、详细摘要。
- 存储摘要历史记录，方便用户回看之前的结果。
- 对难以稳定抓取的平台提供兜底输入方式，例如微信公众号文章和小红书笔记。

主要输入模式：

- `url`：公开 Web 文章 URL。
- `text`：用户手动粘贴的文章或笔记正文。
- `image`：用户上传的截图或图片，用于 OCR 或视觉模型解析，若该能力已实现。

微信公众号和小红书链接只做尽力支持。不要实现登录态抓取、反爬绕过、批量采集或私有内容访问。

## 技术栈

- 框架：Next.js 15 App Router。
- 语言：TypeScript。
- 样式：Tailwind CSS。
- 数据库：SQLite-compatible database + Drizzle ORM。
- 本地数据库：SQLite 文件或 libSQL 本地文件。
- Vercel 生产数据库：Turso/libSQL 或其他 SQLite-compatible 远程服务。
- AI 服务：OpenAI API。
- 文章解析：服务端 `fetch` + readability 风格的 HTML 正文提取。
- 部署目标：Vercel。

## 架构约定

应用保持三个主要层次：

- `src/app`：路由、页面、布局、Server Actions 和 UI 组合。
- `src/components`：可复用 UI 组件；当页面内组件开始跨页面复用时再放入这里。
- `src/lib`：业务逻辑、数据库访问、文章抓取/解析、OpenAI 集成、校验和服务端共享工具。

敏感逻辑优先在服务端执行：

- OpenAI API 调用必须在服务端执行。
- 数据库读写必须在服务端执行。
- 文章抓取必须在服务端执行。
- API key 和数据库凭据绝不能暴露给 Client Components。

## 代码风格

- 所有源码使用 TypeScript。
- 模块边界优先写清楚类型；小范围局部变量可以使用类型推断。
- 函数保持单一职责，并用行为命名，例如 `summarizeArticle`、`fetchArticleContent`、`createSummaryRecord`。
- 优先使用小型服务端工具函数，避免把 route/page 文件写得过大。
- 业务逻辑如果可以放在 `src/lib`，就不要放进 React 组件。
- 用户输入和 AI 响应建议使用 Zod 或等价方案做 schema 校验。
- 实现功能或修复问题时，不做无关重构。
- 不要静默改变产品行为；行为变化需要写在对应 PR 或任务总结里。

## 文件命名规范

- 组件和工具文件使用 kebab-case。
- React 组件名使用 PascalCase。
- 变量、函数、对象属性使用 camelCase。
- 真正常量使用 UPPER_SNAKE_CASE。
- Drizzle 表结构定义使用 `schema.ts`。
- 只有当 `index.ts` 能明显简化导入时才使用它。

示例：

- `url-submit-form.tsx`
- `summary-result.tsx`
- `article-fetcher.ts`
- `article-parser.ts`
- `summarizer.ts`
- `user-key.ts`
- `validators.ts`

## 数据与隐私

- 只存储提供历史记录和摘要详情所必需的内容。
- 不要存储 OpenAI API key、请求头、cookies 或用户私密凭据。
- 如果存储提取后的文章正文，必须限制大小，并在 schema 中明确体现。
- 用户上传的图片和粘贴的文本都按用户内容处理。
- 不要抓取本地网络地址、私有 IP 段或 localhost URL。

## 稳定性规则

- URL 抓取必须设置超时。
- URL 抓取必须限制最大响应体大小。
- 拒绝非 HTTP 和非 HTTPS URL。
- 拒绝 localhost 和私有网络目标。
- 抓取、解析、AI、数据库错误需要有足够清晰的区分，以便给用户展示明确提示。
- 对难以抓取的平台，提供粘贴文本或上传图片兜底，不要添加脆弱的抓取逻辑。

## 完成前验证

实现类任务至少验证：

- TypeScript 检查通过。
- 如已配置 lint，则 lint 通过。
- 如果改动了数据库，确认 schema 和 migrations 一致。
- 普通公开文章 URL 的主摘要流程可用。
- 抓取失败时的兜底行为可用。

纯文档任务需要验证：

- 请求的文件存在。
- 文件内容符合请求范围。

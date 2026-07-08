# AGENTS.md

## 适用范围

本目录包含 Next.js App Router 的前端界面层：

- 路由。
- 布局。
- 页面。
- 加载态和错误态 UI。
- 与表单紧密相关的 Server Actions。
- 页面级 UI 组合。

持久业务逻辑应放在 `src/lib`，不要直接写在 route 组件里。

## 前端技术栈

- Next.js 15 App Router。
- 默认使用 React Server Components。
- 只有当交互状态需要浏览器 API 或 React hooks 时，才使用 Client Components。
- 使用 Tailwind CSS 编写样式。
- 所有文件使用 TypeScript。

## 路由约定

推荐路由：

- `/`：主摘要创建页，展示最近历史和最新结果状态。
- `/history`：摘要历史列表。
- `/summaries/[id]`：摘要详情页。

使用 App Router 文件约定：

- `page.tsx`：路由页面。
- `layout.tsx`：路由布局。
- `loading.tsx`：需要时提供加载态。
- `error.tsx`：需要时提供路由级错误边界。
- `actions.ts`：当前路由范围内的 Server Actions。

## UI 行为

主流程保持简单：

1. 用户选择输入模式。
2. 用户提交 URL、粘贴文本或上传图片。
3. 应用展示处理中状态。
4. 应用展示一句话摘要、短摘要和详细摘要。
5. 结果被保存，并出现在历史记录中。

针对微信公众号和小红书 URL：

- 表达为尽力提取，不承诺稳定支持。
- 如果提取失败，引导用户粘贴正文或上传截图。
- 不要暗示平台链接一定可以解析。

## 组件风格

- 静态 UI 或服务端加载数据的 UI 优先使用 Server Components。
- 只有确实需要时才添加 `"use client"`。
- 表单交互组件保持小而清晰。
- 输入框和按钮需要有可访问的 label。
- 优先使用语义化 HTML，再考虑自定义交互。
- 不要在 Client Components 中放置 OpenAI、数据库或依赖密钥的逻辑。

建议组件名：

- `UrlSubmitForm`
- `TextSubmitForm`
- `ImageUploadForm`
- `SummaryResult`
- `SummaryCard`
- `HistoryList`
- `EmptyState`
- `ErrorMessage`

## 样式

- 使用 Tailwind utility classes。
- 布局需要兼容移动端到桌面端。
- 优先做清晰的工具型界面，不做营销落地页式的大段展示。
- 卡片样式保持克制、实用。
- 除非 Tailwind 难以表达，否则避免新增一次性的全局 CSS。

## 文件命名

- 路由文件使用 Next.js 约定：`page.tsx`、`layout.tsx`、`loading.tsx`、`error.tsx`、`actions.ts`。
- 组件文件使用 kebab-case，例如 `summary-result.tsx`。
- 组件导出使用 PascalCase。
- 页面局部组件先靠近页面放置，等复用后再移动到共享组件目录。

## Server Actions

本目录中的 Server Actions 可以编排与 UI 相关的流程，但核心工作应委托给 `src/lib`。

推荐：

- 校验表单结构。
- 通过 helper 读取或设置用户身份 cookie。
- 调用 `createSummaryFromUrl` 或类似的库函数。
- 跳转到 `/summaries/[id]`。

避免：

- 在 `src/app` 中直接写 SQL。
- 在 page 文件里直接调用 OpenAI。
- 在 route 文件里实现文章解析。
- 在 UI 代码中添加平台专用抓取逻辑。

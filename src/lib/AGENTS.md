# AGENTS.md

## 适用范围

本目录包含后端、数据和业务逻辑：

- 文章抓取与解析。
- OpenAI 摘要生成。
- Drizzle 数据库访问。
- 输入校验。
- 用户历史身份 helper。
- 错误映射。
- 共享常量和仅服务端使用的工具。

这里的代码只在必要时感知框架。大多数函数应能被 Server Actions、Route Handlers 或测试复用。

## 后端技术栈

- TypeScript。
- Drizzle ORM。
- SQLite-compatible database。
- 面向 Vercel 部署时，使用 `@libsql/client` 兼容 Turso/libSQL。
- OpenAI API 用于文本摘要；如果已实现图片能力，也用于图片理解。
- 所有依赖密钥的逻辑都必须放在仅服务端模块中。

## 数据库约定

schema 定义放在 `src/db/schema.ts`，不要放在 `src/lib`。

推荐的摘要记录字段：

- `id`
- `userKey`
- `sourceType`：`url`、`text` 或 `image`
- `url`
- `canonicalUrl`
- `contentHash`
- `title`
- `siteName`
- `author`
- `publishedAt`
- `excerpt`
- `extractedText`
- `imageAnalysis`
- `oneSentenceSummary`
- `shortSummary`
- `detailedSummary`
- `model`
- `promptVersion`
- `inputTokens`
- `outputTokens`
- `status`
- `errorMessage`
- `createdAt`
- `updatedAt`

推荐索引：

- `userKey`、`createdAt`
- `url`
- `contentHash`

不要从 Client Components 访问数据库。

## 文章抓取

URL 抓取必须保守：

- 只允许 `http` 和 `https`。
- 阻止 localhost。
- 阻止私有 IP 和 link-local IP 段。
- 设置请求超时。
- 限制最大下载响应体大小。
- 跟随重定向时也必须继续执行安全 URL 规则。
- 只接受合适的内容类型，通常是 `text/html`。

不要实现：

- 登录态抓取。
- 复用用户 cookies/session。
- CAPTCHA 识别或破解。
- 反爬绕过。
- 批量采集。
- 私有内容提取。

微信公众号和小红书支持必须保持尽力支持。如果提取失败，返回类型化错误，让 UI 可以引导用户使用兜底输入。

## 摘要生成

OpenAI 调用必须：

- 只在服务端执行。
- 使用环境变量读取凭据。
- 尽可能请求结构化输出。
- 存储前校验模型响应。
- 准确生成三种摘要长度：
  - `oneSentenceSummary`
  - `shortSummary`
  - `detailedSummary`

提示词行为：

- 不编造来源中没有的事实。
- 保留关键观点、实体、日期和数字。
- 当提取内容不完整时，明确说明不确定性。
- 除非产品之后增加语言选择器，否则优先输出中文。

## 错误处理

对预期内失败使用类型化错误或可区分的 result 对象。

推荐错误类别：

- `INVALID_INPUT`
- `FETCH_BLOCKED`
- `FETCH_FAILED`
- `UNSUPPORTED_CONTENT`
- `EXTRACTION_FAILED`
- `AI_FAILED`
- `DB_FAILED`
- `RATE_LIMITED`

避免抛出泛泛的字符串错误。服务端日志保留足够细节，但返回给 UI 的信息必须安全。

## 文件命名

文件使用 kebab-case：

- `article-fetcher.ts`
- `article-parser.ts`
- `summarizer.ts`
- `summary-service.ts`
- `user-key.ts`
- `validators.ts`
- `errors.ts`
- `constants.ts`
- `rate-limit.ts`

函数和变量使用 camelCase。导出的类型和 class 使用 PascalCase。

## 边界约定

`src/lib` 可以导入：

- `src/db`
- 共享类型
- 服务端安全的包

`src/lib` 不应导入：

- `src/app`
- React 组件
- 仅浏览器可用的包

如果某个工具需要浏览器 API，它就不属于 `src/lib` 的后端代码。

## 测试建议

后端改动需要覆盖：

- URL 校验。
- 私有网络阻断。
- 文章提取成功和失败。
- OpenAI 响应校验。
- 数据库插入和历史记录查询行为。
- 不支持或被阻断来源的兜底行为。

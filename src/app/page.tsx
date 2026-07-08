const inputModes = [
  {
    title: "URL 摘要",
    description: "输入公开文章链接，后续会接入正文抓取和摘要生成。"
  },
  {
    title: "粘贴正文",
    description: "用于微信公众号、小红书等不稳定来源的兜底输入。"
  },
  {
    title: "上传截图",
    description: "预留给图片 OCR 或视觉解析能力。"
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50">
      <section className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center px-6 py-16">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-medium text-cyan-300">AI Article Summarizer</p>
          <h1 className="text-4xl font-semibold tracking-normal sm:text-5xl">
            AI 文章摘要工具骨架已就绪
          </h1>
          <p className="mt-6 text-base leading-7 text-zinc-300">
            当前只完成项目初始化、目录结构、Drizzle schema 和最小首页。具体的文章抓取、
            OpenAI 摘要生成和历史记录流程会在后续任务中实现。
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {inputModes.map((mode) => (
            <article key={mode.title} className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-5">
              <h2 className="text-lg font-medium text-zinc-50">{mode.title}</h2>
              <p className="mt-3 text-sm leading-6 text-zinc-400">{mode.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

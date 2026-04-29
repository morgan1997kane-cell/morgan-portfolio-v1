const experiments = [
  "Visual Briefing Assistant",
  "Shot Board Generator",
  "Motion Reference Archive",
  "HMI Motion Pattern Notes"
];

export default function LabPage() {
  return (
    <main className="pt-16">
      <section className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl content-center gap-10 px-5 py-16 md:grid-cols-[1fr_0.8fr] md:gap-12 md:px-8 md:py-20">
        <div>
          <p className="mb-6 text-xs uppercase tracking-[0.28em] text-steel">Lab / Experiments</p>
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-mist sm:text-5xl md:text-6xl lg:text-7xl">
            AI 辅助视觉流程与工具实验。
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-8 text-steel">
            这里记录面向真实创作流程的实验方向，包括视觉 briefing、镜头规划、参考系统与 HMI 动效方法的工具化探索。
          </p>
        </div>
        <div className="space-y-5 rounded-lg border hairline bg-graphite/60 p-5 md:p-6">
          <div className="border-b hairline pb-5">
            <p className="mb-3 text-xs uppercase tracking-[0.24em] text-steel">实验项目</p>
            <h2 className="text-2xl font-semibold leading-tight text-mist md:text-3xl">
              Visual Briefing Assistant 视觉简报助手
            </h2>
            <p className="mt-4 text-sm leading-7 text-steel md:text-base">
              面向视觉项目早期阶段的 AI 辅助整理工具方向，用于归纳 brief、镜头关键词、参考风格与画面目标，帮助创作判断更快进入可执行状态。
            </p>
          </div>
          <p className="mb-6 text-xs uppercase tracking-[0.24em] text-steel">探索方向</p>
          <div className="space-y-4">
            {experiments.map((item, index) => (
              <div className="flex items-center justify-between gap-4 border-t hairline pt-4" key={item}>
                <span className="text-sm leading-6 text-mist md:text-base">{item}</span>
                <span className="text-xs text-steel">0{index + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

const experiments = [
  "AI-assisted visual briefing",
  "Shot board generator",
  "Motion reference archive",
  "Downloadable production templates"
];

export default function LabPage() {
  return (
    <main className="pt-16">
      <section className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl content-center gap-12 px-5 py-20 md:grid-cols-[1fr_0.8fr] md:px-8">
        <div>
          <p className="mb-6 text-xs uppercase tracking-[0.28em] text-steel">Lab / Coming Soon</p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-tight text-mist md:text-7xl">
            未来的工具、资源和实验项目会从这里长出来。
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-8 text-steel">
            第一版先作为概念入口。这里会逐步容纳 AI 产品、Web Tool、可下载资源，以及围绕视觉生产流程的小型实验。
          </p>
        </div>
        <div className="rounded-lg border hairline bg-graphite/60 p-6">
          <p className="mb-6 text-xs uppercase tracking-[0.24em] text-steel">Reserved Slots</p>
          <div className="space-y-4">
            {experiments.map((item, index) => (
              <div className="flex items-center justify-between border-t hairline pt-4" key={item}>
                <span className="text-mist">{item}</span>
                <span className="text-xs text-steel">0{index + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

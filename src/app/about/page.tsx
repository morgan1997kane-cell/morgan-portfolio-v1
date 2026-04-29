const timeline = [
  {
    title: "过去",
    body: "长期围绕三维视觉、动效镜头、材质灯光和商业交付建立能力。关注的不只是画面，而是画面如何进入项目、服务节奏和判断。"
  },
  {
    title: "现在",
    body: "正在把三维动效能力和 AI 工具链结合，尝试把创意判断、视觉系统、原型效率和交互入口放进同一个工作流。"
  },
  {
    title: "未来",
    body: "希望成为能导演视觉系统的人：既能理解品牌、IP 和产品，也能用技术把想法快速落成可观看、可验证、可继续扩展的形态。"
  }
];

const focusAreas = [
  "商业三维动效",
  "车载 HMI 视觉表达",
  "IP 场景与氛围构建",
  "AI 辅助创作流程"
];

export default function AboutPage() {
  return (
    <main className="pt-16">
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24 lg:py-28">
        <p className="mb-6 text-xs uppercase tracking-[0.28em] text-steel">About</p>
        <h1 className="max-w-5xl text-4xl font-semibold leading-tight text-mist sm:text-5xl md:text-6xl lg:text-7xl">
          一个从三维动效出发，正在升级为导演型数字作者的人。
        </h1>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-20 md:grid-cols-[0.7fr_1fr] md:gap-12 md:px-8 md:pb-28 lg:pb-32">
        <div className="border-t hairline pt-7 md:pt-8">
          <p className="text-xl leading-snug text-mist sm:text-2xl">
            我关注高完成度视觉，也关注它背后的系统：节奏、镜头、信息层级、交付边界，以及一个作品如何被别人理解。
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {focusAreas.map((item) => (
              <span className="rounded-full bg-mist/7 px-3 py-1 text-xs text-steel" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="space-y-8 md:space-y-10">
          {timeline.map((item) => (
            <article className="border-t hairline pt-7 md:pt-8" key={item.title}>
              <h2 className="mb-4 text-xl font-semibold text-mist md:text-2xl">{item.title}</h2>
              <p className="text-base leading-8 text-steel">{item.body}</p>
            </article>
          ))}
          <article className="border-t hairline pt-7 md:pt-8">
            <h2 className="mb-4 text-xl font-semibold text-mist md:text-2xl">当前关注</h2>
            <p className="text-base leading-8 text-steel">
              当前阶段的重点，是把三维动效、界面视觉和 AI 辅助流程整合成更稳定的创作方法，让项目既能保持视觉完成度，也能更高效地进入真实协作与交付。
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}

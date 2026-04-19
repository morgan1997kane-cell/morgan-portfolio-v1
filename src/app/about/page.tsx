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

export default function AboutPage() {
  return (
    <main className="pt-16">
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-32">
        <p className="mb-6 text-xs uppercase tracking-[0.28em] text-steel">About</p>
        <h1 className="max-w-5xl text-5xl font-semibold leading-tight text-mist md:text-7xl">
          一个从三维动效出发，正在升级为导演型数字作者的人。
        </h1>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 md:grid-cols-[0.7fr_1fr] md:px-8 md:pb-32">
        <div className="border-t hairline pt-8">
          <p className="text-2xl leading-snug text-mist">
            我关注高完成度视觉，也关注它背后的系统：节奏、镜头、信息层级、交付边界，以及一个作品如何被别人理解。
          </p>
        </div>
        <div className="space-y-10">
          {timeline.map((item) => (
            <article className="border-t hairline pt-8" key={item.title}>
              <h2 className="mb-4 text-2xl font-semibold text-mist">{item.title}</h2>
              <p className="text-base leading-8 text-steel">{item.body}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

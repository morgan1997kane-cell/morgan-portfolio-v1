import Link from "next/link";
import { CategoryCard } from "@/components/CategoryCard";
import { CTA } from "@/components/CTA";
import { MediaFrame } from "@/components/MediaFrame";
import { SectionHeader } from "@/components/SectionHeader";
import { WorkCard } from "@/components/WorkCard";
import { categories, featuredWorks, site } from "@/data/site";

export default function Home() {
  return (
    <main className="pt-16">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col justify-between px-5 py-8 md:px-8 md:py-12">
        <div className="grid gap-8 lg:grid-cols-[0.72fr_1fr] lg:items-end">
          <div className="pb-2">
            <p className="mb-6 text-xs uppercase tracking-[0.28em] text-steel">{site.role}</p>
            <h1 className="text-5xl font-semibold leading-[0.95] text-mist md:text-7xl lg:text-8xl">
              Directed visual systems for moving images.
            </h1>
          </div>
          <MediaFrame alt="Morgan visual reel placeholder" ratio="aspect-[16/10]" src="/media/home-hero.svg" />
        </div>
        <div className="mt-10 grid gap-8 border-t hairline pt-8 md:grid-cols-[1fr_0.75fr] md:items-end">
          <p className="max-w-3xl text-2xl leading-snug text-mist md:text-4xl">{site.identity}</p>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link
              className="rounded-lg bg-mist px-5 py-3 text-xs uppercase tracking-[0.2em] text-ink"
              href="/works"
            >
              View Works
            </Link>
            <Link
              className="rounded-lg border hairline px-5 py-3 text-xs uppercase tracking-[0.2em] text-mist transition hover:bg-mist hover:text-ink"
              href="/lab"
            >
              Enter Lab
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeader
          eyebrow="Selected"
          title="先让结果说话，再留下足够的入口继续深入。"
          description="第一版以封面、成片、短循环和少量过程信息承载作品。"
        />
        <div className="grid gap-8 md:grid-cols-3">
          {featuredWorks.map((work) => (
            <WorkCard key={work.title} work={work} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeader
          eyebrow="Categories"
          title="四条作品线，分别承载训练、IP、商业和车企 HMI。"
        />
        <div>
          {categories.map((category, index) => (
            <CategoryCard category={category} index={index} key={category.slug} />
          ))}
        </div>
      </section>

      <section className="bg-graphite/70">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-20 md:grid-cols-[1fr_0.8fr] md:px-8 md:py-28">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.28em] text-steel">Lab / Future Projects</p>
            <h2 className="max-w-3xl text-4xl font-semibold leading-tight text-mist md:text-6xl">
              AI 工具、Web 实验和个人创作系统会在这里生长。
            </h2>
          </div>
          <div className="flex flex-col justify-between gap-8">
            <p className="text-base leading-8 text-steel">
              当前先保留概念入口。未来可以继续放可用工具、下载资源、创作流程实验和 AI 辅助视觉生产的尝试。
            </p>
            <Link
              className="w-fit rounded-lg border border-mist/35 px-5 py-3 text-xs uppercase tracking-[0.22em] text-mist transition hover:bg-mist hover:text-ink"
              href="/lab"
            >
              Preview Lab
            </Link>
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}

import Link from "next/link";
import { CategoryCard } from "@/components/CategoryCard";
import { CTA } from "@/components/CTA";
import { MediaFrame } from "@/components/MediaFrame";
import { SectionHeader } from "@/components/SectionHeader";
import { WorkCard } from "@/components/WorkCard";
import { featuredWorks, homeCategories, site } from "@/data/site";

export default function Home() {
  return (
    <main className="pt-16">
      <section className="hero-stage mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col justify-between px-5 py-9 sm:py-11 md:px-8 lg:py-14">
        <div className="grid gap-9 lg:grid-cols-[0.95fr_1fr] lg:items-end xl:grid-cols-[0.92fr_1fr] xl:gap-12">
          <div className="pb-1 lg:pb-4">
            <p className="mb-5 max-w-xl text-[11px] uppercase leading-6 tracking-[0.2em] text-steel/75 md:mb-7">{site.role}</p>
            <h1 className="max-w-4xl text-[2.75rem] font-semibold leading-[1.02] text-mist sm:text-6xl md:text-7xl lg:text-[4.85rem] xl:text-[6.1rem] xl:leading-[0.95]">
              以三维动效构建更精密的视觉叙事。
            </h1>
          </div>
          <MediaFrame
            alt={site.heroMedia.alt}
            className="hero-media-frame"
            mediaType="video"
            poster={site.heroMedia.poster}
            ratio="aspect-[16/9] lg:aspect-[16/10]"
            src={site.heroMedia.src}
          />
        </div>
        <div className="mt-9 grid gap-6 border-t hairline pt-7 md:mt-11 md:grid-cols-[1fr_0.68fr] md:items-end md:gap-8 md:pt-8">
          <p className="max-w-3xl text-lg leading-8 text-mist/90 sm:text-xl lg:text-2xl xl:text-3xl">{site.identity}</p>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link
              className="interactive-button rounded-lg bg-mist/90 px-5 py-3 text-xs uppercase tracking-[0.2em] text-ink hover:bg-mist"
              href="/works"
            >
              View Works
            </Link>
            <Link
              className="interactive-button rounded-lg border border-mist/20 px-5 py-3 text-xs uppercase tracking-[0.2em] text-mist/90 hover:border-mist/40 hover:bg-mist/10 hover:text-mist"
              href="/lab"
            >
              Enter Lab
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24 lg:py-28">
        <SectionHeader
          eyebrow="Selected Works"
          title="精选项目"
          description="聚焦商业动效、车载 HMI 与 IP 视觉表达，呈现视觉判断、三维执行与系统化表达能力。"
        />
        <div className="grid gap-7 md:grid-cols-2 md:gap-8 xl:grid-cols-3 xl:gap-9">
          {featuredWorks.map((work) => (
            <WorkCard className="home-surface-card home-selected-card" key={work.title} mediaRatio="aspect-[16/10]" work={work} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20 lg:py-24">
        <SectionHeader
          eyebrow="Work Categories"
          title="作品方向"
          description="从个人视觉训练到商业交付、IP 内容与车载 HMI，作品按不同创作场景与能力方向展开。"
        />
        <div className="space-y-4 md:space-y-5">
          {homeCategories.map((category, index) => (
            <CategoryCard
              className={`home-surface-card home-direction-card ${index < 2 ? "home-direction-card--primary" : ""}`}
              category={category}
              index={index}
              key={category.slug}
            />
          ))}
        </div>
      </section>

      <section className="bg-graphite/70">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 md:grid-cols-[1fr_0.8fr] md:px-8 md:py-24 lg:py-28">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.28em] text-steel">Lab / Experiments</p>
            <h2 className="max-w-3xl text-3xl font-semibold leading-tight text-mist md:text-5xl lg:text-6xl">
              AI 辅助视觉流程与工具实验。
            </h2>
          </div>
          <div className="flex flex-col justify-between gap-8">
            <p className="text-base leading-8 text-steel">
              这里记录面向真实创作流程的实验方向，包括视觉 briefing、镜头规划、参考系统与 HMI 动效方法的工具化探索。
            </p>
            <Link
              className="interactive-button w-fit rounded-lg border border-mist/35 px-5 py-3 text-xs uppercase tracking-[0.22em] text-mist hover:bg-mist hover:text-ink"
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

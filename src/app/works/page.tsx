import { CategoryCard } from "@/components/CategoryCard";
import { SectionHeader } from "@/components/SectionHeader";
import { categories } from "@/data/site";

export default function WorksPage() {
  return (
    <main className="pt-16">
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <p className="mb-6 text-xs uppercase tracking-[0.28em] text-steel">Works Index</p>
        <h1 className="max-w-5xl text-5xl font-semibold leading-tight text-mist md:text-7xl">
          A clean entry system for finished films, loops, covers and visual studies.
        </h1>
        <p className="mt-8 max-w-2xl text-base leading-8 text-steel">
          这里不是单个项目长文页，而是持续扩展的作品入口。每个分类都可以继续添加成片、视频缩略、封面和少量过程记录。
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8 md:pb-32">
        <SectionHeader eyebrow="Four Lines" title="作品按照能力场景分组，而不是按时间堆叠。" />
        {categories.map((category, index) => (
          <CategoryCard category={category} index={index} key={category.slug} />
        ))}
      </section>
    </main>
  );
}

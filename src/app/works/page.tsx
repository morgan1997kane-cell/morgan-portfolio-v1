import { CategoryCard } from "@/components/CategoryCard";
import { SectionHeader } from "@/components/SectionHeader";
import { categories } from "@/data/site";

export default function WorksPage() {
  return (
    <main className="pt-16">
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24 lg:py-28">
        <p className="mb-6 text-xs uppercase tracking-[0.28em] text-steel">作品总览</p>
        <h1 className="max-w-5xl text-4xl font-semibold leading-tight text-mist sm:text-5xl md:text-6xl lg:text-7xl">
          三维动效、车载 HMI 与 IP 视觉表达。
        </h1>
        <p className="mt-8 max-w-2xl text-base leading-8 text-steel">
          Curated visual work across commercial motion, interface-driven automotive content, IP scene studies and personal 3D exploration.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8 md:pb-28 lg:pb-32">
        <SectionHeader
          eyebrow="Collections"
          title="不同创作场景下的视觉能力结构。"
          description="四个方向分别对应商业动效交付、车载 HMI 系统视觉、IP 场景表达与个人视觉训练。"
        />
        {categories.map((category, index) => (
          <CategoryCard category={category} index={index} key={category.slug} />
        ))}
      </section>
    </main>
  );
}

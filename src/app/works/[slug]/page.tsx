import { notFound } from "next/navigation";
import { CTA } from "@/components/CTA";
import { MediaFrame } from "@/components/MediaFrame";
import { WorkCard } from "@/components/WorkCard";
import { categories, getCategory } from "@/data/site";

export function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug
  }));
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategory(slug);

  if (!category) {
    notFound();
  }

  return (
    <main className="pt-16">
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <p className="mb-6 text-xs uppercase tracking-[0.28em] text-steel">{category.titleCn}</p>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:items-end">
          <div>
            <h1 className="text-5xl font-semibold leading-tight text-mist md:text-7xl">{category.title}</h1>
            <p className="mt-8 max-w-2xl text-base leading-8 text-steel">{category.description}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {category.focus.map((item) => (
              <span
                className="rounded-lg border hairline px-4 py-4 text-xs uppercase tracking-[0.18em] text-steel"
                key={item}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8 md:pb-28">
        <MediaFrame alt={`${category.title} main visual`} ratio="aspect-[21/9]" src={category.hero} />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.28em] text-steel">Result First</p>
            <h2 className="max-w-3xl text-4xl font-semibold leading-tight text-mist md:text-6xl">
              Covers, clips and process traces.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-steel">
            卡片结构支持封面图、视频缩略、标题、描述和标签。后续增加真实素材时，只需要替换数据和媒体文件。
          </p>
        </div>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {category.works.map((work) => (
            <WorkCard key={work.title} work={work} />
          ))}
        </div>
      </section>

      <CTA />
    </main>
  );
}

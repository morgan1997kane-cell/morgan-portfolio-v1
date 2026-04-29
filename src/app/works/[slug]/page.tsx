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

  const heroImage = category.heroImage || category.coverImage;

  return (
    <main className="pt-16">
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24 lg:py-28">
        <p className="mb-6 text-xs uppercase tracking-[0.28em] text-steel">{category.subtitle}</p>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:items-end">
          <div>
            <h1 className="text-4xl font-semibold leading-tight text-mist sm:text-5xl md:text-6xl lg:text-7xl">{category.title}</h1>
            <p className="mt-8 max-w-2xl text-base leading-8 text-steel">{category.description}</p>
            {category.statusNote ? (
              <p className="mt-5 max-w-2xl text-sm leading-7 text-steel/90">{category.statusNote}</p>
            ) : null}
          </div>
          <div className="grid grid-cols-2 gap-3">
            {category.tags.map((item) => (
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

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8 md:pb-24 lg:pb-28">
        <MediaFrame alt={`${category.title} main visual`} ratio="aspect-[21/9]" src={heroImage} />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24 lg:py-28">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.28em] text-steel">Collection Items</p>
            <h2 className="max-w-3xl text-3xl font-semibold leading-tight text-mist md:text-5xl lg:text-6xl">
              Selected projects and visual studies.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-steel">
            A compact collection of finished pieces, visual studies and selected media that describe the direction, craft and production context of the work.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {category.works.map((work) => (
            <WorkCard key={work.title} work={work} />
          ))}
        </div>
      </section>

      <CTA />
    </main>
  );
}

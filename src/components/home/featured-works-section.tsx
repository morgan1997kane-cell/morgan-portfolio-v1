import { FeaturedWorkCard } from "@/components/home/featured-work-card";
import { HOME_FEATURED_WORKS } from "@/lib/home-featured-works";

export function FeaturedWorksSection() {
  return (
    <section className="interview-works-section mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24 lg:py-28">
      <div className="mb-8 grid gap-5 border-t hairline pt-8 md:grid-cols-[0.9fr_1.1fr] md:items-end">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.32em] text-sky-200/70">Selected Visual Works</p>
          <h2 className="max-w-3xl text-4xl font-semibold leading-tight text-mist md:text-6xl">
            Interview-ready panels for motion, automotive and AI+CG direction.
          </h2>
        </div>
        <p className="max-w-2xl text-sm leading-7 text-steel md:justify-self-end md:text-base">
          A compact exhibition layer for fast review: large visuals first, then role, workflow and status. Built so future curated assets can replace the current frames cleanly.
        </p>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {HOME_FEATURED_WORKS.map((work) => (
          <FeaturedWorkCard key={work.id} work={work} />
        ))}
      </div>
    </section>
  );
}

import { FeaturedWorkCard } from "@/components/home/featured-work-card";
import { HOME_FEATURED_WORKS } from "@/lib/home-featured-works";

export function FeaturedWorksSection() {
  const [leadWork, ...indexWorks] = HOME_FEATURED_WORKS;

  return (
    <section className="interview-works-section mx-auto max-w-[1700px] px-4 py-14 md:px-6 md:py-20 lg:px-8 lg:py-24">
      <div className="interview-works-heading mb-8 grid gap-5 border-t hairline pt-8 md:grid-cols-[0.72fr_1.28fr] md:items-end">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.32em] text-sky-200/70">Selected Visual Works</p>
          <h2 className="max-w-5xl text-5xl font-semibold leading-[0.94] text-mist md:text-7xl lg:text-8xl">
            Interview-ready panels for motion, automotive and AI+CG direction.
          </h2>
        </div>
        <p className="max-w-2xl text-sm leading-7 text-steel md:justify-self-end md:text-base">
          A visual index for fast review: one dominant feature frame, then compact direction rails with role, workflow and status.
        </p>
      </div>
      <div className="interview-works-board">
        <div className="interview-works-lead">
          <FeaturedWorkCard emphasis work={leadWork} />
        </div>
        <div className="interview-works-index">
          {indexWorks.map((work) => (
            <FeaturedWorkCard key={work.id} work={work} />
          ))}
        </div>
      </div>
    </section>
  );
}

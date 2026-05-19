import Link from "next/link";
import { FeaturedWorksSection } from "@/components/home/featured-works-section";
import { CategoryCard } from "@/components/CategoryCard";
import { CTA } from "@/components/CTA";
import { MediaFrame } from "@/components/MediaFrame";
import { SectionHeader } from "@/components/SectionHeader";
import { WorkCard } from "@/components/WorkCard";
import { featuredWorks, homeCategories, site } from "@/data/site";

const heroTags = ["3D Motion", "Automotive HMI", "AI + CG Workflow", "Visual Direction", "Product Film", "High-end CG"];

const sprintSignals = [
  { label: "Role", value: "AI-assisted 3D Motion / Visual Direction" },
  { label: "Tools", value: "Cinema 4D / Octane / Unreal / AI pipeline" },
  { label: "Focus", value: "Automotive interface visuals and premium CG storytelling" }
];

export default function Home() {
  return (
    <main className="pt-16">
      <section className="interview-hero mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl gap-8 px-5 py-8 md:px-8 lg:grid-cols-[0.76fr_1.24fr] lg:items-stretch lg:py-10 xl:gap-10">
        <div className="interview-hero-copy flex flex-col justify-between gap-8 border hairline bg-ink/35 p-5 sm:p-7 lg:min-h-[calc(100vh-9rem)]">
          <div>
            <div className="mb-8 flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-steel/80">
              <span>Morgan Kane / Chen Linfeng</span>
              <span className="h-px w-10 bg-mist/20" />
              <span>Interview Sprint v0.2.0</span>
            </div>
            <p className="mb-5 text-xs uppercase tracking-[0.32em] text-sky-200/70">Interactive Visual Portfolio</p>
            <h1 className="max-w-4xl text-[2.85rem] font-semibold leading-[0.96] text-mist sm:text-6xl md:text-7xl lg:text-[5.2rem] xl:text-[6.2rem]">
              AI-assisted 3D Motion & Automotive Visual Direction
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-mist/76 sm:text-lg">
              Cinematic CG visuals, automotive HMI concepts, and AI-assisted design systems for high-end product storytelling.
            </p>
          </div>

          <div className="space-y-7">
            <div className="grid gap-3 sm:grid-cols-3">
              {sprintSignals.map((item) => (
                <div className="border-t border-mist/12 pt-3" key={item.label}>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-steel/70">{item.label}</p>
                  <p className="mt-2 text-sm leading-6 text-mist/82">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {heroTags.map((tag) => (
                <span className="rounded-full border border-mist/12 bg-mist/[0.035] px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-steel/85" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                className="interactive-button rounded-lg bg-mist/90 px-5 py-3 text-xs uppercase tracking-[0.2em] text-ink hover:bg-mist"
                href="/works"
              >
                View Works
              </Link>
              <Link
                className="interactive-button rounded-lg border border-mist/20 px-5 py-3 text-xs uppercase tracking-[0.2em] text-mist/90 hover:border-mist/40 hover:bg-mist/10 hover:text-mist"
                href="/contact"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>

        <div className="featured-visual-panel" tabIndex={0}>
          <div className="featured-visual-topline">
            <span>Featured Visual Panel</span>
            <span>Hold to Inspect</span>
          </div>
          <MediaFrame
            alt={site.heroMedia.alt}
            className="featured-visual-media"
            mediaType="video"
            poster={site.heroMedia.poster}
            ratio="aspect-[4/5] sm:aspect-[16/10] lg:aspect-auto lg:h-full"
            src={site.heroMedia.src}
          />
          <div className="featured-visual-caption">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-steel/70">PANEL 001 / Automotive CG Direction</p>
              <h2 className="mt-2 text-2xl font-semibold leading-tight text-mist sm:text-4xl">Cinematic interface motion for premium product storytelling.</h2>
            </div>
            <div className="featured-visual-meta">
              <span>2026</span>
              <span>AI + CG Pipeline</span>
              <span>Status / Interview Cut</span>
            </div>
          </div>
          <div className="featured-inspect-hud">
            <p className="text-[10px] uppercase tracking-[0.28em] text-sky-100/70">Inspect Mode</p>
            <dl>
              <div>
                <dt>Role</dt>
                <dd>Motion Direction / 3D Visual System</dd>
              </div>
              <div>
                <dt>Tools</dt>
                <dd>Cinema 4D, Octane, Unreal, AI-assisted pipeline</dd>
              </div>
              <div>
                <dt>Workflow</dt>
                <dd>Brief interpretation, CG lookdev, interface motion, cinematic edit</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>High-end CG presence with automotive-grade visual clarity</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <FeaturedWorksSection />

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24 lg:py-28">
        <SectionHeader
          eyebrow="Selected Works"
          title="Selected visual systems"
          description="Commercial motion, automotive HMI, IP scene studies, and personal CG explorations framed around direction, execution, and visual judgment."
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
          title="Practice areas"
          description="A compact map of the portfolio across commercial CG, automotive interface visuals, IP-based scene work, and material-driven personal studies."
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
              AI-assisted visual workflow experiments.
            </h2>
          </div>
          <div className="flex flex-col justify-between gap-8">
            <p className="text-base leading-8 text-steel">
              Early workflow notes for brief parsing, shot planning, reference systems, and HMI motion methods that support faster visual decisions.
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

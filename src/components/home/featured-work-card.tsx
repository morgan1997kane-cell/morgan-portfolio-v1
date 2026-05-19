import Link from "next/link";
import type { HomeFeaturedWork } from "@/lib/home-featured-works";

type FeaturedWorkCardProps = {
  work: HomeFeaturedWork;
};

export function FeaturedWorkCard({ work }: FeaturedWorkCardProps) {
  return (
    <Link className="interview-work-card" href={work.href}>
      <div className="interview-work-visual">
        <img alt={work.imageAlt} src={work.image} />
        <div className="interview-work-number">{work.number}</div>
        <div className="interview-work-hud">
          <p>Role / {work.role}</p>
          <p>Tools / {work.tools.join(" · ")}</p>
          <p>Status / {work.status}</p>
        </div>
      </div>
      <div className="interview-work-body">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-steel/70">{work.status}</p>
            <h3 className="mt-2 text-2xl font-semibold leading-tight text-mist">{work.title}</h3>
          </div>
          <span className="shrink-0 text-xs uppercase tracking-[0.24em] text-mist/42">{work.number}</span>
        </div>
        <p className="mt-4 text-sm leading-7 text-steel">{work.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {work.tags.map((tag) => (
            <span className="rounded-full border border-mist/12 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-steel/82" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

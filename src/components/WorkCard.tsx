import Link from "next/link";
import { PortfolioEntry } from "@/data/site";
import { MediaFrame } from "./MediaFrame";

export function WorkCard({
  work,
  className = "",
  mediaRatio = "aspect-[16/11]"
}: {
  work: PortfolioEntry;
  className?: string;
  mediaRatio?: string;
}) {
  const isLive = work.status === "live";
  const hasDetailPage = isLive && Boolean(work.detailHref);

  const cardContent = (
    <>
      <MediaFrame alt={work.title} ratio={mediaRatio} src={work.coverImage} />
      <div className="flex flex-1 flex-col pt-5">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold leading-snug text-mist lg:text-xl">{work.title}</h3>
          <span className="rounded-full border hairline px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-steel">
            {isLive ? "Project" : "Study"}
          </span>
        </div>
        <p className="mb-5 text-sm leading-7 text-steel md:min-h-[5.25rem]">{work.description}</p>
        <div className="mt-auto flex flex-wrap gap-2">
          {work.tags.map((tag) => (
            <span className="rounded-full bg-mist/7 px-3 py-1 text-xs text-steel" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </>
  );

  if (hasDetailPage) {
    return (
      <Link className={`group flex h-full flex-col ${isLive ? "" : "opacity-90"} ${className}`} href={work.detailHref!}>
        {cardContent}
      </Link>
    );
  }

  return <article className={`group flex h-full flex-col ${isLive ? "" : "opacity-90"} ${className}`}>{cardContent}</article>;
}

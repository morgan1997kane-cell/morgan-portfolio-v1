import { WorkItem } from "@/data/site";
import { MediaFrame } from "./MediaFrame";

export function WorkCard({ work }: { work: WorkItem }) {
  return (
    <article className="group">
      <MediaFrame alt={work.title} ratio="aspect-[16/11]" src={work.cover} />
      <div className="pt-5">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h3 className="text-xl font-semibold text-mist">{work.title}</h3>
          <span className="rounded-full border hairline px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-steel">
            {work.type}
          </span>
        </div>
        <p className="mb-5 text-sm leading-7 text-steel">{work.description}</p>
        <div className="flex flex-wrap gap-2">
          {work.tags.map((tag) => (
            <span className="rounded-full bg-mist/7 px-3 py-1 text-xs text-steel" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

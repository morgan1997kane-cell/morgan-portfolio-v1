import Link from "next/link";
import { WorkCategory } from "@/data/site";
import { MediaFrame } from "./MediaFrame";

export function CategoryCard({
  category,
  index,
  className = ""
}: {
  category: WorkCategory;
  index: number;
  className?: string;
}) {
  return (
    <Link
      className={`group grid gap-5 border-t hairline py-7 transition hover:border-mist/40 md:py-9 lg:grid-cols-[0.68fr_1fr] lg:gap-8 lg:py-10 xl:grid-cols-[0.62fr_1fr] ${className}`}
      href={`/works/${category.slug}`}
    >
      <MediaFrame alt={category.title} ratio="aspect-[16/10]" src={category.coverImage} />
      <div className="flex flex-col justify-between">
        <div>
          <p className="mb-3 text-xs uppercase leading-6 tracking-[0.22em] text-steel md:mb-4">
            0{index + 1} / {category.subtitle}
          </p>
          <h3 className="mb-3 text-2xl font-semibold leading-tight text-mist md:text-3xl lg:mb-4 xl:text-4xl">{category.title}</h3>
          <p className="max-w-2xl text-sm leading-7 text-steel md:text-base">
            {category.shortDescription}
          </p>
          <p className="mt-4 text-sm leading-7 text-steel/90">{category.focusLine}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {category.tags.map((tag) => (
              <span className="rounded-full bg-mist/7 px-3 py-1 text-xs text-steel" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>
        <span className="mt-8 text-xs uppercase tracking-[0.24em] text-mist opacity-70 transition group-hover:opacity-100">
          View Works
        </span>
      </div>
    </Link>
  );
}

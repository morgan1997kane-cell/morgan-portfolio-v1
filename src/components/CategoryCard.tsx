import Link from "next/link";
import { WorkCategory } from "@/data/site";
import { MediaFrame } from "./MediaFrame";

export function CategoryCard({ category, index }: { category: WorkCategory; index: number }) {
  return (
    <Link
      className="group grid gap-5 border-t hairline py-8 transition hover:border-mist/40 md:grid-cols-[0.7fr_1fr] md:gap-8"
      href={`/works/${category.slug}`}
    >
      <MediaFrame alt={category.title} ratio="aspect-[4/3]" src={category.cover} />
      <div className="flex flex-col justify-between">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.28em] text-steel">
            0{index + 1} / {category.titleCn}
          </p>
          <h3 className="mb-4 text-2xl font-semibold text-mist md:text-4xl">{category.title}</h3>
          <p className="max-w-2xl text-sm leading-7 text-steel md:text-base">{category.deck}</p>
        </div>
        <span className="mt-8 text-xs uppercase tracking-[0.24em] text-mist opacity-70 transition group-hover:opacity-100">
          Enter Category
        </span>
      </div>
    </Link>
  );
}

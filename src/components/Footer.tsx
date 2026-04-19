import Link from "next/link";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t hairline bg-ink">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 text-sm text-steel md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="mb-3 text-mist">{site.role}</p>
          <p className="max-w-xl leading-7">{site.identity}</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link className="hover:text-mist" href="/works">
            Works
          </Link>
          <Link className="hover:text-mist" href="/lab">
            Lab
          </Link>
          <Link className="hover:text-mist" href="/contact">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { site } from "@/data/site";
import { SITE_VERSION } from "@/lib/site-version";

export function Footer() {
  return (
    <footer className="border-t hairline bg-ink">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 text-sm text-steel md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="mb-3 text-mist">{site.role}</p>
          <p className="max-w-xl leading-7">{site.identity}</p>
        </div>
        <div className="flex flex-col items-start gap-4 md:items-end">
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
          <p className="text-xs text-steel/60">{SITE_VERSION.label}</p>
        </div>
      </div>
    </footer>
  );
}

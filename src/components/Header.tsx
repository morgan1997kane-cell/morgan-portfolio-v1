import Link from "next/link";
import { site } from "@/data/site";

const nav = [
  { label: "Works", href: "/works" },
  { label: "About", href: "/about" },
  { label: "Lab", href: "/lab" },
  { label: "Contact", href: "/contact" }
];

export function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b hairline bg-ink/72 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-[4.5rem] md:px-8">
        <Link className="interactive-link text-xs font-semibold uppercase tracking-[0.24em] text-mist sm:text-sm" href="/">
          {site.name}
        </Link>
        <nav className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-steel sm:gap-4 sm:text-xs md:gap-7">
          {nav.map((item) => (
            <Link className="interactive-link" href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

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
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link className="text-sm font-semibold uppercase tracking-[0.28em] text-mist" href="/">
          {site.name}
        </Link>
        <nav className="flex items-center gap-4 text-xs uppercase tracking-[0.22em] text-steel md:gap-8">
          {nav.map((item) => (
            <Link className="transition hover:text-mist" href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

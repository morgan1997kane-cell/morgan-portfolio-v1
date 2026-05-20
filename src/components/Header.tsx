import Link from "next/link";

const nav = [
  { label: "Works", href: "/works" },
  { label: "About", href: "/about" },
  { label: "Lab", href: "/lab" },
  { label: "Contact", href: "/contact" }
];

const chineseName = "\u9648\u6797\u4e30";

export function Header() {
  return (
    <header className="site-header fixed left-0 right-0 top-0 z-[90] border-b hairline bg-ink/82 backdrop-blur-xl">
      <div className="mx-auto flex h-[80px] max-w-[1700px] items-center justify-between gap-4 px-5 md:px-8">
        <Link className="site-header__identity" href="/">
          <span className="site-header__name">MORGAN KANE</span>
          <span className="site-header__meta">{chineseName} / AI+CG VISUAL DIRECTION</span>
        </Link>
        <nav className="site-header__nav">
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

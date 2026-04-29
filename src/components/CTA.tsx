import Link from "next/link";

export function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24 lg:py-28">
      <div className="border-y hairline py-12 md:py-16 lg:py-20">
        <p className="mb-6 text-xs uppercase tracking-[0.28em] text-steel">Contact / Collaboration</p>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-3xl text-3xl font-semibold leading-tight text-mist md:text-5xl lg:text-6xl">
            开放视觉方向、动效系统与数字内容项目合作。
          </h2>
          <Link
            className="interactive-button inline-flex h-11 items-center justify-center rounded-lg border border-mist/35 px-5 text-[11px] uppercase tracking-[0.2em] text-mist hover:bg-mist hover:text-ink md:h-12 md:px-6 md:text-xs"
            href="/contact"
          >
            Start a Conversation
          </Link>
        </div>
      </div>
    </section>
  );
}

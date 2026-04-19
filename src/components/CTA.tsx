import Link from "next/link";

export function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="border-y hairline py-14 md:py-20">
        <p className="mb-6 text-xs uppercase tracking-[0.28em] text-steel">Contact</p>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-3xl text-4xl font-semibold leading-tight text-mist md:text-6xl">
            让视觉、技术和叙事在同一个项目里对齐。
          </h2>
          <Link
            className="inline-flex h-12 items-center justify-center rounded-lg border border-mist/35 px-6 text-xs uppercase tracking-[0.24em] text-mist transition hover:bg-mist hover:text-ink"
            href="/contact"
          >
            Start a Conversation
          </Link>
        </div>
      </div>
    </section>
  );
}

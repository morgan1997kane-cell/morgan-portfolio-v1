import Link from "next/link";
import { site } from "@/data/site";

export default function ContactPage() {
  return (
    <main className="pt-16">
      <section className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl content-center gap-12 px-5 py-20 md:grid-cols-[1fr_0.8fr] md:px-8">
        <div>
          <p className="mb-6 text-xs uppercase tracking-[0.28em] text-steel">Contact</p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-tight text-mist md:text-7xl">
            合作、招聘、视觉项目和实验计划，都可以从这里开始。
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-8 text-steel">
            适合联系的方向包括三维动效、IP 视觉内容、商业影片、汽车 HMI 三维视觉，以及 AI 赋能的视觉工具原型。
          </p>
        </div>
        <div className="space-y-8">
          <div className="border-t hairline pt-6">
            <p className="mb-3 text-xs uppercase tracking-[0.24em] text-steel">Email</p>
            <a className="text-2xl text-mist hover:text-signal" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
          <div className="border-t hairline pt-6">
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-steel">Links</p>
            <div className="flex flex-wrap gap-3">
              {site.socials.map((item) => (
                <Link className="rounded-lg border hairline px-4 py-3 text-sm text-mist hover:bg-mist hover:text-ink" href={item.href} key={item.label}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="border-t hairline pt-6">
            <p className="mb-3 text-xs uppercase tracking-[0.24em] text-steel">Resume</p>
            <p className="text-base leading-8 text-steel">这里预留简历下载或 Notion / PDF 外链入口。</p>
          </div>
        </div>
      </section>
    </main>
  );
}

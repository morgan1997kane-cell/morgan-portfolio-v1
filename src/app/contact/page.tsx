import Link from "next/link";
import { site } from "@/data/site";

const collaborationAreas = [
  "商业三维动效与视觉开场",
  "车载 HMI 与界面动效视觉",
  "IP 场景、氛围与镜头表达",
  "AI 辅助创作流程相关实验合作"
];

export default function ContactPage() {
  const availableSocials = site.socials.filter((item) => item.href);

  return (
    <main className="pt-16">
      <section className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl content-center gap-10 px-5 py-16 md:grid-cols-[1fr_0.8fr] md:gap-12 md:px-8 md:py-20">
        <div>
          <p className="mb-6 text-xs uppercase tracking-[0.28em] text-steel">Contact</p>
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-mist sm:text-5xl md:text-6xl lg:text-7xl">
            开放视觉方向、三维动效与车载 HMI 相关合作。
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-8 text-steel">
            Available for selected collaborations across 3D motion, automotive HMI, IP visual content and AI-assisted creative workflows.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {collaborationAreas.map((item) => (
              <span className="rounded-full bg-mist/7 px-3 py-1 text-xs text-steel" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="space-y-8">
          <div className="border-t hairline pt-6">
            <p className="mb-3 text-xs uppercase tracking-[0.24em] text-steel">Email</p>
            <a className="break-words text-xl text-mist hover:text-signal md:text-2xl" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <p className="mt-3 text-sm leading-7 text-steel">{site.location}</p>
          </div>
          <div className="border-t hairline pt-6">
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-steel">作品与资料</p>
            {availableSocials.length ? (
              <div className="flex flex-wrap gap-3">
                {availableSocials.map((item) => (
                  <Link
                    className="rounded-lg border hairline px-4 py-3 text-sm text-mist hover:bg-mist hover:text-ink"
                    href={item.href}
                    key={item.label}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-base leading-8 text-steel">
                更多项目材料、平台链接与简历信息可根据具体合作方向通过邮件提供。
              </p>
            )}
          </div>
          <div className="border-t hairline pt-6">
            <p className="mb-3 text-xs uppercase tracking-[0.24em] text-steel">合作说明</p>
            <p className="text-base leading-8 text-steel">
              简历、更多项目背景与补充案例可根据合作方向通过邮件提供。适合在有明确项目需求、岗位沟通或长期合作意向时进一步交流。
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

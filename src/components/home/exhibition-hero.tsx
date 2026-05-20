import Link from "next/link";
import { HOME_FEATURED_WORKS } from "@/lib/home-featured-works";

const heroTags = [
  "3D Motion",
  "Automotive HMI",
  "AI + CG Workflow",
  "Visual Direction",
  "Product Film",
  "High-end CG"
];

export function ExhibitionHero() {
  const lead = HOME_FEATURED_WORKS[0];

  return (
    <section className="exhibition-hero">
      <div className="exhibition-hero__media" aria-label="Cinematic automotive visual stage">
        <img alt={lead.imageAlt} src={lead.image} />
      </div>

      <div className="exhibition-hero__identity">
        <div className="identity-mark">
          <p className="identity-mark__name">MORGAN KANE</p>
          <p className="identity-mark__meta">陈林丰 / AI+CG VISUAL DIRECTION</p>
        </div>
        <p className="identity-mark__site">Portfolio / Interview Visual Sprint</p>
      </div>

      <div className="exhibition-hero__title">
        <p className="exhibition-hero__eyebrow">AI-assisted 3D Motion & Automotive Visual Direction</p>
        <h1>面向汽车 HMI、三维动效与 AI 辅助影像的视觉导演实践</h1>
      </div>

      <div className="exhibition-hero__statement">
        <p>
          专注于三维动效、汽车 HMI、产品影像与 AI 辅助创作流程，将视觉研究转化为可展示、可叙事、可执行的作品系统。
        </p>
        <small>Cinematic CG visuals / Automotive HMI / AI + CG workflow</small>
        <div className="exhibition-hero__actions">
          <Link href="/works">查看作品</Link>
          <Link href="/contact">联系 / Start a Conversation</Link>
        </div>
      </div>

      <div className="exhibition-hero__hud" aria-label="Hero visual system details">
        <div>
          <span>ROLE</span>
          <strong>Motion Direction / HMI Concept</strong>
        </div>
        <div>
          <span>TOOLS</span>
          <strong>Cinema 4D / Octane / AI-assisted pipeline</strong>
        </div>
        <div>
          <span>FOCUS</span>
          <strong>悬停查看视觉信息 / Hover to preview</strong>
        </div>
      </div>

      <div className="exhibition-hero__tags">
        {heroTags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </section>
  );
}

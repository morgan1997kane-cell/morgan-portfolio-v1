import Link from "next/link";
import { HOME_FEATURED_WORKS } from "@/lib/home-featured-works";

const heroTitle = "\u9762\u5411\u6c7d\u8f66 HMI\u3001\u4e09\u7ef4\u52a8\u6548\u4e0e AI \u8f85\u52a9\u5f71\u50cf\u7684\u89c6\u89c9\u5bfc\u6f14\u5b9e\u8df5";
const heroStatement =
  "\u4e13\u6ce8\u4e8e\u4e09\u7ef4\u52a8\u6548\u3001\u6c7d\u8f66 HMI\u3001\u4ea7\u54c1\u5f71\u50cf\u4e0e AI \u8f85\u52a9\u521b\u4f5c\u6d41\u7a0b\uff0c\u5c06\u89c6\u89c9\u7814\u7a76\u8f6c\u5316\u4e3a\u53ef\u5c55\u793a\u3001\u53ef\u53d9\u4e8b\u3001\u53ef\u6267\u884c\u7684\u4f5c\u54c1\u7cfb\u7edf\u3002";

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

      <div className="exhibition-hero__title">
        <p className="exhibition-hero__eyebrow">AI-assisted 3D Motion & Automotive Visual Direction</p>
        <h1>{heroTitle}</h1>
      </div>

      <div className="exhibition-hero__statement">
        <p>{heroStatement}</p>
        <small>Cinematic CG visuals / Automotive HMI / AI + CG workflow</small>
        <div className="exhibition-hero__actions">
          <Link href="/works">{"\u67e5\u770b\u4f5c\u54c1"}</Link>
          <Link href="/contact">{"\u8054\u7cfb"} / Start a Conversation</Link>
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
          <strong>{"\u60ac\u505c\u67e5\u770b\u89c6\u89c9\u4fe1\u606f"} / Hover to preview</strong>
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

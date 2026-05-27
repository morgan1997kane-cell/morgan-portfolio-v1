import Link from "next/link";
import { HOME_FEATURED_WORKS } from "@/lib/home-featured-works";

const heroTitle = "MORGAN KANE";
const heroStatement = "\u4e09\u7ef4\u52a8\u6548\u3001\u6c7d\u8f66 HMI\u3001\u4ea7\u54c1\u89c6\u89c9\u4e0e AI \u8f85\u52a9\u5f71\u50cf\u5b9e\u8df5\u3002";

const heroTags = [
  "AI",
  "HMI",
  "CG",
  "MOTION",
  "PRODUCT",
  "VISUAL DIRECTION"
];

export function ExhibitionHero() {
  const lead = HOME_FEATURED_WORKS[0];

  return (
    <section className="exhibition-hero">
      <div className="exhibition-hero__media" aria-label="Cinematic automotive visual stage">
        <img alt={lead.imageAlt} src={lead.image} />
      </div>

      <div className="exhibition-hero__title">
        <p className="exhibition-hero__eyebrow">AI + CG / Automotive HMI / Product Visual / Motion Direction</p>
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
          <span>KEYWORDS</span>
          <strong>AI / HMI / CG / Motion / Product</strong>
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

import Link from "next/link";
import { HOME_FEATURED_WORKS } from "@/lib/home-featured-works";

const heroTags = ["3D Motion", "Automotive HMI", "AI + CG Workflow", "Visual Direction", "Product Film", "High-end CG"];

export function ExhibitionHero() {
  const lead = HOME_FEATURED_WORKS[0];

  return (
    <section className="exhibition-hero">
      <div className="exhibition-hero__media" aria-label="Cinematic automotive visual stage">
        <img alt={lead.imageAlt} src={lead.image} />
      </div>

      <div className="exhibition-hero__identity">
        <p>Morgan Kane / Chen Linfeng</p>
        <p>AI + CG Motion Director personal site</p>
      </div>

      <div className="exhibition-hero__title">
        <p className="exhibition-hero__eyebrow">Interactive Visual Portfolio</p>
        <h1>AI-assisted 3D Motion & Automotive Visual Direction</h1>
      </div>

      <div className="exhibition-hero__statement">
        <p>Cinematic CG visuals, automotive HMI concepts, and AI-assisted design systems for high-end product storytelling.</p>
        <div className="exhibition-hero__actions">
          <Link href="/works">View Works</Link>
          <Link href="/contact">Start a Conversation</Link>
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
          <span>MODE</span>
          <strong>Hold visual surface to inspect</strong>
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

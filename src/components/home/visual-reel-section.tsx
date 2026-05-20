import Link from "next/link";
import { HOME_FEATURED_WORKS } from "@/lib/home-featured-works";

export function VisualReelSection() {
  const [lead, ...supporting] = HOME_FEATURED_WORKS;

  return (
    <section className="visual-reel" aria-label="Selected visual works reel">
      <div className="visual-reel__header">
        <p>Selected Visual Works / Reel Index</p>
        <h2>Cinematic studies for motion, automotive interfaces and AI-assisted CG direction.</h2>
      </div>

      <div className="visual-reel__stage">
        <Link className="visual-reel__lead" href={lead.href}>
          <img alt={lead.imageAlt} src={lead.image} />
          <div className="visual-reel__lead-info">
            <span>{lead.number}</span>
            <h3>{lead.title}</h3>
            <p>{lead.role}</p>
          </div>
          <div className="visual-reel__lead-hud">
            <span>{lead.year}</span>
            <span>{lead.format}</span>
            <span>{lead.status}</span>
          </div>
        </Link>

        <div className="visual-reel__rail">
          {supporting.map((work) => (
            <Link className="visual-reel__item" href={work.href} key={work.id}>
              <img alt={work.imageAlt} src={work.image} />
              <div>
                <span>{work.number}</span>
                <h3>{work.title}</h3>
                <p>{work.status} / {work.tools.slice(0, 2).join(" · ")}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

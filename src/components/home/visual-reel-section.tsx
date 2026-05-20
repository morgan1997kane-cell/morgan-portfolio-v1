import Link from "next/link";
import { HOME_FEATURED_WORKS } from "@/lib/home-featured-works";

function WorkTitle({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((line) => (
        <span className="work-title-line" key={line}>
          {line}
        </span>
      ))}
    </>
  );
}

export function VisualReelSection() {
  const [lead, ...supporting] = HOME_FEATURED_WORKS;

  return (
    <section className="visual-reel" aria-label="Selected visual works reel">
      <div className="visual-reel__header">
        <h2>{"\u7cbe\u9009\u89c6\u89c9\u9879\u76ee"}</h2>
        <p>Selected Visual Works / Reel Index</p>
      </div>

      <div className="visual-reel__stage">
        <Link className="visual-reel__lead" href={lead.href}>
          <img alt={lead.imageAlt} src={lead.image} />
          <div className="visual-reel__lead-info">
            <span>{lead.number}</span>
            <h3>
              <WorkTitle lines={lead.titleLines} />
            </h3>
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
                <h3>
                  <WorkTitle lines={work.titleLines} />
                </h3>
                <p>{work.status} / {work.tools.slice(0, 2).join(" / ")}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

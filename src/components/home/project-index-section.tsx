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

export function ProjectIndexSection() {
  return (
    <section className="project-index" aria-label="Project index">
      <div className="project-index__title">
        <p>Project Index / Work Directory</p>
        <h2>{"\u4f5c\u54c1\u7d22\u5f15"}</h2>
      </div>
      <div className="project-index__list">
        {HOME_FEATURED_WORKS.map((work) => (
          <Link className="project-index__row" href={work.href} key={work.id}>
            <span>{work.number}</span>
            <strong>
              <WorkTitle lines={work.titleLines} />
            </strong>
            <em>{work.role}</em>
            <small>{work.status}</small>
            <img alt="" src={work.image} />
          </Link>
        ))}
      </div>
    </section>
  );
}

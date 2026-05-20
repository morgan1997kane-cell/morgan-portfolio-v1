import Link from "next/link";
import { HOME_FEATURED_WORKS } from "@/lib/home-featured-works";

export function ProjectIndexSection() {
  return (
    <section className="project-index" aria-label="Project index">
      <div className="project-index__title">
        <p>Work Directory</p>
        <h2>Four directions for fast interview reading.</h2>
      </div>
      <div className="project-index__list">
        {HOME_FEATURED_WORKS.map((work) => (
          <Link className="project-index__row" href={work.href} key={work.id}>
            <span>{work.number}</span>
            <strong>{work.title}</strong>
            <em>{work.role}</em>
            <small>{work.status}</small>
            <img alt="" src={work.image} />
          </Link>
        ))}
      </div>
    </section>
  );
}

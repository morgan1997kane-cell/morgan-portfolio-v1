import { HOME_PROJECT_DIRECTORY } from "@/lib/home-project-directory";

function TitleLines({ lines }: { lines: string[] }) {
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

export function ProjectDirectorySection() {
  return (
    <section className="home-directory" aria-label="Project directory">
      <div className="home-section-heading">
        <h2>{"\u4f5c\u54c1\u7d22\u5f15"}</h2>
        <p>Project Directory</p>
      </div>

      <div className="home-directory__list">
        {HOME_PROJECT_DIRECTORY.map((item) => (
          <article className="home-directory__row" key={item.number}>
            <span className="home-directory__number">{item.number}</span>
            <div className="home-directory__main">
              <h3>
                <TitleLines lines={item.titleLines} />
              </h3>
              <p>{item.format}</p>
            </div>
            <p className="home-directory__description">{item.description}</p>
            <p className="home-directory__keywords">{item.keywords}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

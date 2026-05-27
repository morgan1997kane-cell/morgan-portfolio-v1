import Link from "next/link";

export function HomeClosingSection() {
  return (
    <section className="home-closing">
      <div className="home-section-heading">
        <h2>{"\u5408\u4f5c\u4e0e\u8054\u7cfb"}</h2>
        <p>Collaboration</p>
      </div>

      <div className="home-closing__body">
        <p>{"\u5f00\u653e\u89c6\u89c9\u65b9\u5411\u3001\u6c7d\u8f66 HMI\u3001\u4ea7\u54c1\u5f71\u50cf\u3001AI \u8f85\u52a9\u5f71\u50cf\u4e0e\u52a8\u6548\u7cfb\u7edf\u76f8\u5173\u5408\u4f5c\u3002"}</p>
        <div className="home-closing__contact">
          <small>Available for visual direction, motion design, automotive HMI and AI-assisted CG projects.</small>
          <div className="home-closing__actions">
            <Link href="/contact">{"\u8054\u7cfb\u6211"} / Contact</Link>
            <Link href="/works">{"\u67e5\u770b\u4f5c\u54c1"} / View Works</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

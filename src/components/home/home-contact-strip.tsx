import Link from "next/link";

export function HomeContactStrip() {
  return (
    <section className="home-contact-strip">
      <p>合作与联系</p>
      <span>面向汽车视觉、产品影像与 AI 辅助动效方向的精选合作。</span>
      <Link href="/contact">Contact / Start a Conversation</Link>
    </section>
  );
}

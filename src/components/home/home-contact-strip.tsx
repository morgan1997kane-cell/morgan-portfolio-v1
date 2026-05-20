import Link from "next/link";

export function HomeContactStrip() {
  return (
    <section className="home-contact-strip">
      <p>{"\u5408\u4f5c\u4e0e\u8054\u7cfb"}</p>
      <span>{"\u9762\u5411\u6c7d\u8f66\u89c6\u89c9\u3001\u4ea7\u54c1\u5f71\u50cf\u4e0e AI \u8f85\u52a9\u52a8\u6548\u65b9\u5411\u7684\u7cbe\u9009\u5408\u4f5c\u3002"}</span>
      <Link href="/contact">Contact / Start a Conversation</Link>
    </section>
  );
}

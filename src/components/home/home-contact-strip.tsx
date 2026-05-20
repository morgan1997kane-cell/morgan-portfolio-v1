import Link from "next/link";

export function HomeContactStrip() {
  return (
    <section className="home-contact-strip">
      <p>Available for selected collaborations across cinematic CG, automotive HMI and AI-assisted motion direction.</p>
      <Link href="/contact">Start a Conversation</Link>
    </section>
  );
}

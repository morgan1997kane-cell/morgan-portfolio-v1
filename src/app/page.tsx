import { ExhibitionHero } from "@/components/home/exhibition-hero";
import { HomeContactStrip } from "@/components/home/home-contact-strip";
import { ProjectIndexSection } from "@/components/home/project-index-section";
import { VisualReelSection } from "@/components/home/visual-reel-section";

export default function Home() {
  return (
    <main className="home-radical">
      <ExhibitionHero />
      <VisualReelSection />
      <ProjectIndexSection />
      <HomeContactStrip />
    </main>
  );
}

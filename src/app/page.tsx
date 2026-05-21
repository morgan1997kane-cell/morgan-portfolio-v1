import { ExhibitionHero } from "@/components/home/exhibition-hero";
import { HomeClosingSection } from "@/components/home/home-closing-section";
import { ProjectDirectorySection } from "@/components/home/project-directory-section";
import { VisualReelSection } from "@/components/home/visual-reel-section";
import { WorkflowSection } from "@/components/home/workflow-section";

export default function Home() {
  return (
    <main className="home-radical">
      <ExhibitionHero />
      <VisualReelSection />
      <ProjectDirectorySection />
      <WorkflowSection />
      <HomeClosingSection />
    </main>
  );
}

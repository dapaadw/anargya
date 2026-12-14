import { AboutScrollReveal } from "@/components/AboutScrollReveal";
import { ExperienceDeck } from "@/components/ExperienceDeck";
import { HeroInteractive } from "@/components/HeroInteractive";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { SkillsShowcase } from "@/components/SkillsShowcase";

export default function HomePage() {
  return (
    <div className="container-swiss">
      <HeroInteractive />
      <AboutScrollReveal />
      <ProjectsShowcase />
      <ExperienceDeck />
      <SkillsShowcase />
    </div>
  );
}

import { PillNav } from "@/components/portfolio/pill-nav";
import { Hero } from "@/components/portfolio/hero";
import { Projects } from "@/components/portfolio/projects";
import { Skills } from "@/components/portfolio/skills";
import { RibbonMarquee } from "@/components/portfolio/ribbon";
import { About } from "@/components/portfolio/about";
import { Voices } from "@/components/portfolio/voices";
import { LiveTouch } from "@/components/portfolio/livetouch";
import { Footer } from "@/components/portfolio/footer";
import { CommandMenu } from "@/components/portfolio/command-menu";

/* Section order mirrors parthh.in:
   hero → projects → about → "behind the curtains" bento → footer.
   (The adhivishnu-style 6-cell bento after the hero is not part of
   parthh.in and has been removed for the 1:1 copy.) */
export default function Home() {
  return (
    <div className="portfolio-page-shell" id="top">
      {/* diagonal edge railings (wide screens) */}
      <div className="portfolio-guardrails" aria-hidden="true" />

      <PillNav />
      <CommandMenu />

      <main>
        <Hero />
        <div className="bg-neutral-50 dark:bg-black">
          <Projects />
        </div>
        <Skills />
        <RibbonMarquee />
        <About />
        <Voices />
        <LiveTouch />
      </main>

      <Footer />
    </div>
  );
}

import { PillNav } from "@/components/portfolio/pill-nav";
import { Hero } from "@/components/portfolio/hero";
import { Bento } from "@/components/portfolio/bento";
import { Projects } from "@/components/portfolio/projects";
import { Skills } from "@/components/portfolio/skills";
import { RibbonMarquee } from "@/components/portfolio/ribbon";
import { About } from "@/components/portfolio/about";
import { DesignsGallery } from "@/components/portfolio/designs-gallery";
import { LiveTouch } from "@/components/portfolio/livetouch";
import { Footer } from "@/components/portfolio/footer";
import { CommandMenu } from "@/components/portfolio/command-menu";

/* Section order mirrors parthh.in's <main> exactly:
   hero → 6-cell bento grid (identity cube / philosophy / clock / globe /
   contact / founder) → venture showcase → skills flower → red ribbon
   marquee → about → designs gallery → live touch → footer. */
export default function Home() {
  return (
    <div className="portfolio-page-shell" id="top">
      {/* diagonal edge railings (wide screens) */}
      <div className="portfolio-guardrails" aria-hidden="true" />

      <PillNav />
      <CommandMenu />

      <main>
        <Hero />
        <Bento />
        <div className="bg-neutral-50 dark:bg-black">
          <Projects />
        </div>
        <Skills />
        <RibbonMarquee />
        <About />
        <DesignsGallery />
        <LiveTouch />
      </main>

      <Footer />
    </div>
  );
}

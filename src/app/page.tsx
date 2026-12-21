import { PillNav } from "@/components/portfolio/pill-nav";
import { Hero } from "@/components/portfolio/hero";
import { Bento } from "@/components/portfolio/bento";
import { RibbonMarquee } from "@/components/portfolio/ribbon";
import { About } from "@/components/portfolio/about";
import { DesignsGallery } from "@/components/portfolio/designs-gallery";
// import { Coverage } from "@/components/portfolio/coverage"; // hidden for now
import { Process } from "@/components/portfolio/process";
import { Faq } from "@/components/portfolio/faq";
import { Blog } from "@/components/portfolio/blog";
import { Footer } from "@/components/portfolio/footer";
import { CommandMenu } from "@/components/portfolio/command-menu";

/* Section order mirrors parthh.in's <main> exactly:
   hero → 6-cell bento grid (identity cube / philosophy / clock / globe /
   contact / founder) → designs gallery → red ribbon marquee → about
   (merged) → coverage → process → FAQ → blog → footer. */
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
        <DesignsGallery />
        <RibbonMarquee />
        <About />
        {/* <Coverage /> — "Every Emirate. And far beyond." hidden for now */}
        <Process />
        <Faq />
        <Blog />
      </main>

      <Footer />
    </div>
  );
}

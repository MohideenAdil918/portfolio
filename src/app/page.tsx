import { Header } from "@/components/portfolio/header";
import { Hero } from "@/components/portfolio/hero";
import { Showreel } from "@/components/portfolio/showreel";
import { Showcase } from "@/components/portfolio/showcase";
import { Skills } from "@/components/portfolio/skills";
import { Journey } from "@/components/portfolio/journey";
import { Honors } from "@/components/portfolio/honors";
import { WordMarquee } from "@/components/portfolio/word-marquee";
import { Voices } from "@/components/portfolio/voices";
import { Contact, Footer } from "@/components/portfolio/contact";
import { CommandMenu } from "@/components/portfolio/command-menu";

/* parthh.in-inspired one-pager:                                        */
/* Hero → Showreel (3D deck) → Venture Showcase → Skillset → Journey    */
/* → Honors → Qualities marquee → Voices → Contact → Footer             */

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Showreel />
        <Showcase />
        <Skills />
        <Journey />
        <Honors />
        <WordMarquee />
        <Voices />
        <Contact />
        <Footer />
      </main>
      <CommandMenu />
    </>
  );
}

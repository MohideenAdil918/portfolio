import { Header } from "@/components/portfolio/header";
import { Hero } from "@/components/portfolio/hero";
import { Showcase } from "@/components/portfolio/showcase";
import { Skills } from "@/components/portfolio/skills";
import { WordMarquee } from "@/components/portfolio/word-marquee";
import { Voices } from "@/components/portfolio/voices";
import { Contact, Footer } from "@/components/portfolio/contact";
import { CommandMenu } from "@/components/portfolio/command-menu";

/* One-pager mirroring the reference structure:                          */
/* Hero → scroll spacer → Venture Showcase → Skillset card               */
/* → qualities marquee → Voices → Contact → Footer                       */

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        {/* blank scroll spacer between hero and showcase (matches reference pacing) */}
        <div
          aria-hidden="true"
          className="relative w-full min-h-screen bg-transparent flex flex-col lg:justify-center lg:items-center overflow-visible lg:overflow-hidden"
        >
          <div className="relative w-full h-auto lg:h-0 lg:pb-[75%]">
            <div className="relative lg:absolute inset-0 bg-transparent flex flex-col gap-6 p-4 pb-20 lg:p-0 lg:pb-0 lg:block" />
          </div>
        </div>
        <div className="bg-neutral-50 dark:bg-black">
          <Showcase />
        </div>
        <Skills />
        <WordMarquee />
        <Voices />
        <Contact />
        <Footer />
      </main>
      <CommandMenu />
    </>
  );
}

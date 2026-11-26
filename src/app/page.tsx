import { Header } from "@/components/portfolio/header";
import { Hero } from "@/components/portfolio/hero";
import { Intro } from "@/components/portfolio/intro";
import { Method } from "@/components/portfolio/method";
import { Work } from "@/components/portfolio/work";
import { Spotlight } from "@/components/portfolio/spotlight";
import { Skills } from "@/components/portfolio/skills";
import { WordMarquee } from "@/components/portfolio/word-marquee";
import { Honors } from "@/components/portfolio/honors";
import { About } from "@/components/portfolio/about";
import { Contact, Footer } from "@/components/portfolio/contact";
import { CommandMenu } from "@/components/portfolio/command-menu";

/** Hand-off wave: cream band above, colored fill below. */
function Wave({ fill }: { fill: string }) {
  return (
    <svg
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="-mb-px block h-[clamp(40px,6vw,90px)] w-full bg-cream"
    >
      <path
        d="M0 90 L0 52 C 120 12 240 12 360 44 C 480 76 600 76 720 44 C 840 12 960 12 1080 44 C 1200 76 1320 76 1440 48 L1440 90 Z"
        fill={fill}
      />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <Header />
      <main className="relative">
        {/* sticky hero — later content scrolls over it */}
        <Hero />

        <div className="relative z-10">
          <Intro />
          <Wave fill="var(--color-night)" />
          <Method />
          <Work />
          <Spotlight />
          <Skills />
          <WordMarquee />
          <Honors />
          <About />
          <Contact />
          <Footer />
        </div>
      </main>
      <CommandMenu />
    </div>
  );
}

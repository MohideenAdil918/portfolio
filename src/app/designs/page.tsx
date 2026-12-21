import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getContent } from "@/lib/data.ar";
import { getLang } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { DesignCard, GRID_IMG_SIZES, SectionHeading } from "@/components/portfolio/designs-gallery";
import { ThemeToggle } from "@/components/portfolio/theme-toggle";
import { LangToggle } from "@/components/portfolio/lang-toggle";

export async function generateMetadata(): Promise<Metadata> {
  return { title: getUi(await getLang()).websiteDesigns };
}

export default async function DesignsPage() {
  const lang = await getLang();
  const t = getUi(lang);
  const { designs, designsIntro } = getContent(lang);
  return (
    <main className="min-h-screen bg-neutral-50 dark:bg-black">
      <div className="flex items-center justify-between px-4 pt-6 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 font-outfit text-sm text-neutral-600 transition-colors hover:text-black dark:text-neutral-300 dark:hover:text-white"
        >
          <ArrowLeft className="size-4 rtl:-scale-x-100" /> {t.backHome}
        </Link>
        <div className="flex items-center gap-2">
          <LangToggle />
          <ThemeToggle />
        </div>
      </div>
      <SectionHeading plain={t.websiteWord} accent={t.designsWord} />
      <div className="mx-auto grid max-w-[1800px] grid-cols-1 gap-6 px-4 pb-16 sm:px-6 md:grid-cols-2 xl:grid-cols-3 md:pb-24">
        {designs.map((d) => (
          <DesignCard key={d.slug} design={d} className="w-full" sizes={GRID_IMG_SIZES} />
        ))}
      </div>
    </main>
  );
}

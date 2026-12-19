import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { designs } from "@/lib/designs";
import { DesignCard, SectionHeading } from "@/components/portfolio/designs-gallery";
import { ThemeToggle } from "@/components/portfolio/theme-toggle";

export const metadata: Metadata = { title: "Website Designs" };

export default function DesignsPage() {
  return (
    <main className="min-h-screen bg-neutral-50 dark:bg-black">
      <div className="flex items-center justify-between px-4 pt-6 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 font-outfit text-sm text-neutral-600 transition-colors hover:text-black dark:text-neutral-300 dark:hover:text-white"
        >
          <ArrowLeft className="size-4" /> Back to home
        </Link>
        <ThemeToggle />
      </div>
      <SectionHeading plain="WEBSITE" accent="DESIGNS" />
      <div className="mx-auto grid max-w-[1800px] grid-cols-1 gap-6 px-4 pb-16 sm:px-6 md:grid-cols-2 xl:grid-cols-3 md:pb-24">
        {designs.map((d) => (
          <DesignCard key={d.slug} design={d} className="w-full" />
        ))}
      </div>
    </main>
  );
}

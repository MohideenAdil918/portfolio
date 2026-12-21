import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getBlogIntro, getPostsL } from "@/lib/blog.ar";
import { profile } from "@/lib/data";
import { getLang } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { PostCard } from "@/components/portfolio/blog";
import { SectionHeading } from "@/components/portfolio/designs-gallery";
import { ThemeToggle } from "@/components/portfolio/theme-toggle";
import { LangToggle } from "@/components/portfolio/lang-toggle";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return { title: getUi(lang).blog, description: getBlogIntro(lang).intro };
}

export default async function BlogPage() {
  const lang = await getLang();
  const t = getUi(lang);
  const blogIntro = getBlogIntro(lang);
  const sorted = [...getPostsL(lang)].sort((a, b) => b.date.localeCompare(a.date));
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
      <SectionHeading plain={blogIntro.headingPlain} accent={blogIntro.headingAccent} eyebrow={blogIntro.eyebrow} />
      <p className="mx-auto -mt-2 mb-10 max-w-2xl px-4 text-center font-outfit text-neutral-600 dark:text-neutral-300">
        {blogIntro.intro}
      </p>
      <div className="mx-auto grid max-w-[1800px] grid-cols-1 gap-6 px-4 pb-16 sm:px-6 md:grid-cols-2 xl:grid-cols-3">
        {sorted.map((p) => (
          <PostCard key={p.slug} post={p} lang={lang} />
        ))}
      </div>
      <section className="mx-auto mb-16 max-w-3xl px-4 text-center font-outfit md:mb-24">
        <div className="rounded-3xl border border-black/10 bg-neutral-100 px-6 py-12 dark:border-white/10 dark:bg-white/5">
          <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white sm:text-3xl">
            {t.blogCtaTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-neutral-600 dark:text-neutral-300">
            {t.blogCtaText}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-85 dark:bg-white dark:text-black"
            >
              {t.startProject}
            </a>
            <a
              href={`https://wa.me/${profile.phones[0].number.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-black/15 px-6 py-3 text-sm text-neutral-800 transition-colors hover:bg-black/5 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
            >
              WhatsApp {profile.phones[0].display}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

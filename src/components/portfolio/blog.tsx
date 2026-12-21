import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Post } from "@/lib/blog";
import { formatPostDateL, getLatestPostsL } from "@/lib/blog.ar";
import { getLang, type Lang } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { SectionHeading } from "./designs-gallery";
import { ShowAllLink } from "./show-all-link";

export function PostCard({ post, lang }: { post: Post; lang: Lang }) {
  const t = getUi(lang);
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col gap-3 rounded-3xl border border-black/10 bg-neutral-100 p-6 font-outfit transition-all duration-300 hover:-translate-y-1 hover:border-black/25 dark:border-white/10 dark:bg-white/5 dark:hover:border-white/25"
    >
      <span className="text-[11px] uppercase tracking-wider text-neutral-500 dark:text-gray-400">
        {post.category} · {formatPostDateL(post.date, lang)}
      </span>
      <h3 className="text-xl font-semibold leading-snug text-neutral-900 dark:text-white sm:text-2xl">{post.title}</h3>
      <p className="text-sm leading-relaxed text-neutral-600 dark:text-gray-300">{post.excerpt}</p>
      <span className="mt-auto flex items-center gap-2 pt-3 text-sm text-neutral-700 dark:text-neutral-200">
        {t.readArticle}
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}

export async function Blog() {
  const lang = await getLang();
  const t = getUi(lang);
  return (
    <section id="blog" className="cv-auto bg-neutral-50 pb-16 dark:bg-black md:pb-24">
      <SectionHeading plain={t.latest} accent={t.notes} eyebrow={t.journal} />
      <div className="mx-auto grid max-w-[1800px] grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 xl:grid-cols-3">
        {getLatestPostsL(3, lang).map((p) => (
          <PostCard key={p.slug} post={p} lang={lang} />
        ))}
      </div>
      <div className="flex justify-center pt-10">
        <ShowAllLink href="/blog">{t.showAll}</ShowAllLink>
      </div>
    </section>
  );
}

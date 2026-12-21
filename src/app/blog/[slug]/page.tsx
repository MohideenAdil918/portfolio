import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { posts } from "@/lib/blog";
import { formatPostDateL, getPostL, getPostsL } from "@/lib/blog.ar";
import { getLang } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { PostCard } from "@/components/portfolio/blog";
import { ThemeToggle } from "@/components/portfolio/theme-toggle";
import { LangToggle } from "@/components/portfolio/lang-toggle";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostL((await params).slug, await getLang());
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({ params }: Props) {
  const lang = await getLang();
  const t = getUi(lang);
  const post = getPostL((await params).slug, lang);
  if (!post) notFound();
  const more = getPostsL(lang).filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main className="min-h-screen bg-neutral-50 font-outfit dark:bg-black">
      <div className="flex items-center justify-between px-4 pt-6 sm:px-6">
        <Link
          href="/blog"
          className="flex items-center gap-2 text-sm text-neutral-600 transition-colors hover:text-black dark:text-neutral-300 dark:hover:text-white"
        >
          <ArrowLeft className="size-4 rtl:-scale-x-100" /> {t.backBlog}
        </Link>
        <div className="flex items-center gap-2">
          <LangToggle />
          <ThemeToggle />
        </div>
      </div>

      <article className="mx-auto max-w-3xl px-4 pb-16 pt-10 sm:px-6 md:pt-16">
        <nav aria-label={t.breadcrumb} className="mb-6 text-sm text-neutral-500 dark:text-gray-400">
          <Link href="/" className="hover:text-black dark:hover:text-white">{t.home}</Link>
          {" / "}
          <Link href="/blog" className="hover:text-black dark:hover:text-white">{t.blog}</Link>
          {" / "}
          <span className="text-neutral-800 dark:text-neutral-200">{post.title}</span>
        </nav>
        <p className="text-xs uppercase tracking-wider text-neutral-500 dark:text-gray-400">
          {post.category} · {formatPostDateL(post.date, lang)} · {t.minRead(post.readingMinutes)}
        </p>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-neutral-900 dark:text-white sm:text-4xl md:text-5xl">
          {post.title}
        </h1>
        <div className="mt-10 max-w-prose space-y-10">
          {post.body.map((s, i) => (
            <section key={i}>
              {s.heading && (
                <h2 className="mb-4 text-xl font-semibold text-neutral-900 dark:text-white sm:text-2xl">{s.heading}</h2>
              )}
              <div className="space-y-4 text-base leading-8 text-neutral-700 dark:text-neutral-300">
                {s.paragraphs.map((t, j) => (
                  <p key={j}>{t}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>

      {more.length > 0 && (
        <section className="mx-auto max-w-[1800px] px-4 pb-16 sm:px-6 md:pb-24">
          <h2 className="mb-6 text-2xl font-semibold text-neutral-900 dark:text-white">{t.moreNotes}</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {more.map((p) => (
              <PostCard key={p.slug} post={p} lang={lang} />
            ))}
          </div>
          <Link
            href="/blog"
            className="mt-8 inline-flex items-center gap-2 text-sm text-neutral-600 transition-colors hover:text-black dark:text-neutral-300 dark:hover:text-white"
          >
            <ArrowLeft className="size-4 rtl:-scale-x-100" /> {t.allNotes}
          </Link>
        </section>
      )}
    </main>
  );
}

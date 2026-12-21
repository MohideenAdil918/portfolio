import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getContent } from "@/lib/data.ar";
import { designs } from "@/lib/designs";
import { getLang } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { PhoneMock } from "@/components/portfolio/phone-mock";
import { ThemeToggle } from "@/components/portfolio/theme-toggle";
import { LangToggle } from "@/components/portfolio/lang-toggle";

type Params = { params: Promise<{ slug: string }> };

const apps = designs.filter((d) => d.kind === "app");

// Apps whose Expo web export is mirrored into public/<slug>/ and runs live; the rest show a screenshot.
const LIVE_APPS = new Set(["padelo", "homora", "trimly", "dentiva", "parcely", "roamly", "brewly", "bitely", "kicksy", "fundly", "nutrio", "examora"]);


export const generateStaticParams = () => apps.map((d) => ({ slug: d.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const app = apps.find((d) => d.slug === slug);
  return { title: app?.name };
}

export default async function AppPage({ params }: Params) {
  const { slug } = await params;
  const lang = await getLang();
  const t = getUi(lang);
  const app = getContent(lang).designs.find((d) => d.slug === slug && d.kind === "app");
  if (!app) notFound();
  const live = LIVE_APPS.has(slug);
  return (
    <main className="flex h-dvh min-h-[560px] flex-col bg-neutral-50 dark:bg-black">
      <div className="flex items-center justify-between px-4 pt-6 sm:px-6">
        <Link
          href="/designs"
          className="flex items-center gap-2 font-outfit text-sm text-neutral-600 transition-colors hover:text-black dark:text-neutral-300 dark:hover:text-white"
        >
          <ArrowLeft className="size-4 rtl:-scale-x-100" /> {t.backDesigns}
        </Link>
        <div className="flex items-center gap-2">
          <LangToggle />
          <ThemeToggle />
        </div>
      </div>
      <div className="px-4 pt-6 text-center font-outfit sm:px-6">
        <h1 className="text-3xl font-semibold text-neutral-900 dark:text-white sm:text-4xl">{app.name}</h1>
        <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400 sm:text-base">{app.tagline}</p>
      </div>
      <div className="flex min-h-0 flex-1 justify-center px-4 py-4 sm:px-6 sm:py-6">
        <PhoneMock
          hover={false}
          image={app.image}
          className="h-full w-full max-w-[420px] sm:aspect-[390/844] sm:max-h-[844px] sm:w-auto sm:max-w-full"
        >
          {live && <iframe src={`/${slug}/`} title={app.name} className="size-full border-0 bg-white" />}
        </PhoneMock>
      </div>
      {live && (
        <a href={`/${slug}/`} className="pb-4 text-center text-sm text-neutral-500 underline-offset-4 hover:text-black hover:underline dark:text-neutral-400 dark:hover:text-white sm:hidden">
          {t.openFullScreen}
        </a>
      )}
    </main>
  );
}

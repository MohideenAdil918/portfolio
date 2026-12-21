import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ShowAllLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      className="group flex h-12 md:h-14 w-fit items-center justify-center gap-3 rounded-full bg-neutral-900 px-6 md:px-7 font-outfit text-base md:text-lg font-medium text-white shadow-lg shadow-black/15 dark:bg-white dark:text-black dark:shadow-white/10 motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-[1.03] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-white dark:focus-visible:ring-offset-black"
      href={href}
    >
      {children}
      <div dir="ltr" className="size-8 md:size-9 shrink-0 overflow-hidden rounded-full bg-white text-neutral-900 dark:bg-neutral-900 dark:text-white">
        <div className="flex w-16 md:w-[4.5rem] -translate-x-1/2 motion-safe:transition-transform duration-500 ease-in-out group-hover:translate-x-0">
          <span className="flex size-8 md:size-9">
            <ArrowRight className="m-auto size-4 md:size-5 rtl:-scale-x-100" />
          </span>
          <span className="flex size-8 md:size-9">
            <ArrowRight className="m-auto size-4 md:size-5 rtl:-scale-x-100" />
          </span>
        </div>
      </div>
    </Link>
  );
}

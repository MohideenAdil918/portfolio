import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ShowAllLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      className="group flex w-fit items-center justify-center gap-2 text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors duration-300 font-outfit"
      href={href}
    >
      {children}
      <div className="size-6 overflow-hidden rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 transition-colors duration-500 group-hover:bg-black/10 dark:group-hover:bg-white/10">
        <div className="flex w-12 -translate-x-1/2 transition-transform duration-500 ease-in-out group-hover:translate-x-0">
          <span className="flex size-6">
            <ArrowRight className="m-auto size-3.5" />
          </span>
          <span className="flex size-6">
            <ArrowRight className="m-auto size-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

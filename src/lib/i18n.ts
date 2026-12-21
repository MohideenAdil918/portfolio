import { cookies } from "next/headers";

export type Lang = "en" | "ar";

export const LANG_COOKIE = "lang";

/** Server-side read of the `lang` cookie (English by default). */
export async function getLang(): Promise<Lang> {
  return (await cookies()).get(LANG_COOKIE)?.value === "ar" ? "ar" : "en";
}

export const pick = <T,>(lang: Lang, en: T, ar: T): T => (lang === "ar" ? ar : en);

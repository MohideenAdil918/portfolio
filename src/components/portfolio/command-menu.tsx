"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ArrowDownRight,
  Copy,
  FolderGit2,
  Mail,
  Map,
  User,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { useContent, useUi } from "./lang-provider";

/**
 * Command menu (borrowed from parthh.in) — a ⌘K / Ctrl-K palette with
 * navigation, projects, and contact actions. Floating trigger bottom-right.
 */
export function CommandMenu() {
  const { nav, navMore, profile, showcase } = useContent();
  const t = useUi();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const viaEvent = () => setOpen(true);
    document.addEventListener("keydown", down);
    window.addEventListener("open-command-menu", viaEvent);
    return () => {
      document.removeEventListener("keydown", down);
      window.removeEventListener("open-command-menu", viaEvent);
    };
  }, []);

  const go = useCallback((id: string) => {
    setOpen(false);
    if (id.startsWith("#")) {
      document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.open(id, "_blank", "noopener,noreferrer");
    }
  }, []);

  const copyEmail = useCallback(() => {
    navigator.clipboard.writeText(profile.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }, []);

  return (
    <>
      <CommandDialog open={open} onOpenChange={setOpen} title={t.commandTitle} description={t.commandDesc}>
        <CommandInput placeholder={t.searchSite} />
        <CommandList className="nice-scroll">
          <CommandEmpty>{t.noResults}</CommandEmpty>

          <CommandGroup heading={t.navigate}>
            {[...nav, ...navMore].map((item) => (
              <CommandItem key={`${item.label}-${item.href}`} onSelect={() => go(item.href)}>
                <Map aria-hidden="true" className="me-2 h-4 w-4" />
                {item.label}
                <span className="ms-auto t-micro text-neutral-400">{item.href}</span>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />

          <CommandGroup heading={t.projects}>
            {showcase.map((p) => (
              <CommandItem key={p.name} onSelect={() => go("#designs")}>
                <FolderGit2 aria-hidden="true" className="me-2 h-4 w-4" />
                {p.name}
                <span className="ms-auto t-micro text-neutral-400">{p.id}</span>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />

          <CommandGroup heading={t.contact}>
            <CommandItem
              onSelect={() => {
                copyEmail();
                setOpen(false);
              }}
            >
              <Copy aria-hidden="true" className="me-2 h-4 w-4" />
              {copied ? t.copied : t.copyEmail}
              <span className="ms-auto t-micro text-neutral-400">{profile.email}</span>
            </CommandItem>
            <CommandItem
              onSelect={() => {
                setOpen(false);
                window.location.href = `mailto:${profile.email}`;
              }}
            >
              <Mail aria-hidden="true" className="me-2 h-4 w-4" />
              {t.sendEmail}
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}

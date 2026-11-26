"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ArrowDownRight,
  Command as CommandIcon,
  Copy,
  FolderGit2,
  Mail,
  Map,
  MessageCircle,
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
import { nav, profile, projects, socials } from "@/lib/data";

/**
 * Command menu (borrowed from parthh.in) — a ⌘K / Ctrl-K palette with
 * navigation, projects, and contact actions. Floating trigger bottom-right.
 */
export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const go = useCallback((id: string) => {
    setOpen(false);
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const copyEmail = useCallback(() => {
    navigator.clipboard.writeText(profile.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open Command Menu"
        className="pillow fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full shadow-[0_12px_28px_-10px_rgba(30,32,27,0.45)] transition-transform duration-300 hover:-translate-y-1"
      >
        <CommandIcon size={18} strokeWidth={1.75} aria-hidden="true" />
        <span className="sr-only">⌘K</span>
      </button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search the site…" />
        <CommandList className="nice-scroll">
          <CommandEmpty>No results.</CommandEmpty>

          <CommandGroup heading="Navigate">
            {nav.map((item) => (
              <CommandItem key={item.href} onSelect={() => go(item.href)}>
                <Map aria-hidden="true" className="mr-2 h-4 w-4" />
                {item.label}
                <span className="ml-auto t-micro text-stone">{item.href}</span>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />

          <CommandGroup heading="Projects">
            {projects.slice(0, 6).map((p) => (
              <CommandItem key={p.name} onSelect={() => go("#work")}>
                <FolderGit2 aria-hidden="true" className="mr-2 h-4 w-4" />
                {p.name}
                <span
                  className="ml-auto t-micro"
                  style={{ color: p.accent }}
                >
                  {p.status}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />

          <CommandGroup heading="Contact">
            <CommandItem
              onSelect={() => {
                copyEmail();
                setOpen(false);
              }}
            >
              <Copy aria-hidden="true" className="mr-2 h-4 w-4" />
              {copied ? "Copied!" : "Copy email"}
              <span className="ml-auto t-micro text-stone">{profile.email}</span>
            </CommandItem>
            <CommandItem
              onSelect={() => {
                setOpen(false);
                window.location.href = `mailto:${profile.email}`;
              }}
            >
              <Mail aria-hidden="true" className="mr-2 h-4 w-4" />
              Send email
            </CommandItem>
            {socials.map((s) => (
              <CommandItem
                key={s.label}
                onSelect={() => {
                  setOpen(false);
                  window.open(s.href, "_blank", "noopener,noreferrer");
                }}
              >
                {s.icon === "whatsapp" ? (
                  <MessageCircle aria-hidden="true" className="mr-2 h-4 w-4" />
                ) : (
                  <User aria-hidden="true" className="mr-2 h-4 w-4" />
                )}
                {s.label}
                <ArrowDownRight
                  aria-hidden="true"
                  className="ml-auto h-3.5 w-3.5 text-stone"
                />
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}

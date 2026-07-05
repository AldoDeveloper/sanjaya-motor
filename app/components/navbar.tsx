"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Phone, Sun, X } from "lucide-react";
import { Button, ButtonLink } from "@/app/components/ui/button";
import { cn } from "@/app/lib/utils";
import Image from 'next/image'
const links = [
  ["Tentang", "#tentang"],
  ["Teams", "#teams"],
  ["Layanan", "#layanan"],
  ["Alur", "#alur"],
  ["Galeri", "#galeri"],
  ["FAQ", "#faq"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const enabled = stored ? stored === "dark" : prefersDark;
    requestAnimationFrame(() => {
      setDark(enabled);
      document.documentElement.classList.toggle("dark", enabled);
    });
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem("theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition",
        scrolled
          ? "border-b border-white/10 bg-zinc-950/90 shadow-xl shadow-black/20 backdrop-blur"
          : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        <a href="#home" className="flex min-w-0 items-center gap-2 text-white sm:gap-3">
          <Image
            src={"/logo.png"}
            alt="Dump truck sedang diservis di bengkel modern"
            fill={false}
            priority
            // sizes="100vw"
            width={50}
            height={50}
            className="rounded-full"
          />
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-black tracking-wide sm:text-base">
              SANJAYA MOTOR
            </span>
            <span className="hidden text-xs font-medium text-blue-100 sm:block">
              Dump Truck Specialist
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="rounded-md px-3 py-2 text-sm font-semibold text-zinc-200 transition hover:bg-white/10 hover:text-white"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            aria-label="Toggle dark mode"
            size="icon"
            variant="outline"
            onClick={toggleTheme}
            title="Dark mode"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <ButtonLink href="https://wa.me/+6282246048716" size="md">
            <Phone className="h-4 w-4" />
            WhatsApp
          </ButtonLink>
        </div>

        <button
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/20 text-white lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-white/10 bg-zinc-950 px-4 py-4 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm font-semibold text-zinc-200 hover:bg-white/10"
              >
                {label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-[auto_1fr] gap-3">
              <Button size="icon" variant="outline" onClick={toggleTheme}>
                {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
              <ButtonLink href="https://wa.me/+6282246048716" className="flex-1">
                Hubungi Kami
              </ButtonLink>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

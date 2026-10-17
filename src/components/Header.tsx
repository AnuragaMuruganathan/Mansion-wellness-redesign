"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { links, nav } from "@/content/site";
import { Chevron, SmartLink } from "./ui";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [submenu, setSubmenu] = useState<string | null>(null); // desktop dropdown opened by tap or click

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Close an open desktop dropdown on outside click or Escape
  useEffect(() => {
    if (!submenu) return;
    const onDown = (e: PointerEvent) => !(e.target as Element).closest("[data-submenu]") && setSubmenu(null);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSubmenu(null);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [submenu]);

  const close = () => {
    setOpen(false);
    setExpanded(null);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? "bg-night/92 shadow-[0_1px_0_rgba(228,195,139,0.14)] backdrop-blur-md" : "bg-gradient-to-b from-night/60 to-transparent"
      }`}
    >
      <div className={`wrap flex max-w-[96rem] items-center justify-between gap-4 transition-[height] duration-300 ${scrolled ? "h-16 lg:h-[4.5rem]" : "h-16 lg:h-24"}`}>
        <Link href="/" onClick={close} className="flex shrink-0 items-center gap-3" aria-label="Mansion Wellness Centre, home">
          <Image
            src="/images/mansion-emblem.webp"
            alt=""
            width={333}
            height={340}
            preload
            className="h-10 w-auto lg:h-12"
          />
          <span className="leading-none">
            <span className="block text-[1.125rem] font-normal tracking-[0.32em] uppercase">Mansion</span>
            <span className="mt-1.5 block text-[0.625rem] font-semibold tracking-[0.3em] text-champagne uppercase">Wellness Centre</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center">
            {nav.map((item) => {
              const isOpen = submenu === item.label;
              return (
              <li key={item.label} className="group relative flex items-center" data-submenu={item.children ? "" : undefined}>
                <SmartLink
                  href={item.href}
                  onClick={() => setSubmenu(null)}
                  className={`nav-label relative flex items-center py-2 whitespace-nowrap text-white/85 transition-colors after:absolute after:bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-champagne after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100 ${item.children ? "pl-2.5 after:right-0 after:left-2.5 2xl:pl-3.5 2xl:after:left-3.5" : "px-2.5 after:inset-x-2.5 2xl:px-3.5 2xl:after:inset-x-3.5"}`}
                >
                  {item.label}
                </SmartLink>
                {item.children && (
                  <button
                    type="button"
                    onClick={() => setSubmenu(isOpen ? null : item.label)}
                    aria-expanded={isOpen}
                    aria-controls={`submenu-${item.href.slice(1)}`}
                    aria-label={`${item.label} pages`}
                    className="grid h-9 w-7 place-items-center pr-1.5 text-white/85 hover:text-white 2xl:pr-2.5"
                  >
                    <Chevron className={`size-3 transition-transform group-hover:rotate-180 ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                )}
                {item.children && (
                  <div
                    id={`submenu-${item.href.slice(1)}`}
                    className={`absolute top-full left-0 pt-2 transition-[opacity,visibility] duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 ${isOpen ? "visible opacity-100" : "invisible opacity-0"}`}
                  >
                    <ul className="min-w-64 border-t border-champagne/60 bg-night/96 py-3 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.6)] backdrop-blur-md">
                      {item.children.map((c) => (
                        <li key={c.label}>
                          <SmartLink
                            href={c.href}
                            onClick={() => setSubmenu(null)}
                            className="block px-6 py-2.5 text-[0.875rem] text-white/75 transition-[color,padding] duration-300 hover:pl-7 hover:text-champagne"
                          >
                            {c.label}
                          </SmartLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <SmartLink
            href={links.bookSpa}
            className="hidden min-h-11 items-center rounded-full border border-champagne/70 px-6 text-[0.75rem] font-semibold tracking-[0.2em] whitespace-nowrap text-champagne uppercase transition-colors duration-300 hover:bg-champagne hover:text-night sm:inline-flex"
          >
            Book Spa
          </SmartLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full transition-colors hover:bg-white/10 xl:hidden"
          >
            <span className="relative block h-3.5 w-6" aria-hidden>
              <span className={`absolute left-0 h-0.5 w-6 bg-current transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute top-1.5 left-0 h-0.5 w-6 bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-0.5 w-6 bg-current transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-16 bottom-0 overflow-y-auto overscroll-contain bg-night transition-[opacity,visibility] duration-300 xl:hidden ${scrolled ? "lg:top-[4.5rem]" : "lg:top-24"} ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="wrap pt-4 pb-10">
          <ul className="divide-y divide-white/10">
            {nav.map((item) => (
              <li key={item.label}>
                <div className="flex items-center justify-between">
                  <SmartLink href={item.href} onClick={close} className="flex-1 py-4 text-[1.375rem] font-normal text-white">
                    {item.label}
                  </SmartLink>
                  {item.children && (
                    <button
                      type="button"
                      onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                      aria-expanded={expanded === item.label}
                      aria-label={`Show ${item.label} pages`}
                      className="grid size-11 place-items-center"
                    >
                      <Chevron className={`size-4 transition-transform ${expanded === item.label ? "rotate-180" : ""}`} />
                    </button>
                  )}
                </div>
                {item.children && expanded === item.label && (
                  <ul className="mb-4 border-l border-champagne/50 pl-5">
                    {item.children.map((c) => (
                      <li key={c.label}>
                        <SmartLink href={c.href} onClick={close} className="block py-2.5 text-white/70 transition-colors hover:text-champagne">
                          {c.label}
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <SmartLink
            href={links.bookSpa}
            className="mt-8 flex min-h-12 items-center justify-center rounded-full bg-champagne text-[0.75rem] font-semibold tracking-[0.2em] text-night uppercase transition-colors hover:bg-champagne-deep"
          >
            Book Spa Treatment
          </SmartLink>
        </nav>
      </div>
    </header>
  );
}

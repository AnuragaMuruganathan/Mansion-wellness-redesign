import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { isExternal } from "@/content/site";
import type { Action, Tone } from "@/content/types";

type SmartLinkProps = Omit<ComponentProps<"a">, "href"> & { href: string; children: ReactNode };

export function SmartLink({ href, children, ...rest }: SmartLinkProps) {
  if (isExternal(href)) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}

const variants = {
  primary: "bg-champagne text-night hover:bg-champagne-deep",
  dark: "bg-night text-ivory hover:bg-night-2",
  light: "border border-white/70 text-white backdrop-blur-[2px] hover:border-champagne hover:bg-champagne hover:text-night",
  /* secondary action on light surfaces, so a pair never shows two filled buttons */
  outline: "border border-night/40 text-ink hover:border-night hover:bg-night hover:text-ivory",
} as const;

export function Button({ label, href, variant = "primary", className = "" }: Action & { className?: string }) {
  return (
    <SmartLink
      href={href}
      className={`group/btn inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-7 whitespace-nowrap text-[0.75rem] font-semibold tracking-[0.2em] uppercase transition-[background-color,border-color,color,scale] duration-300 ease-(--ease-soft) active:scale-[0.98] ${variants[variant]} ${className}`}
    >
      {label}
      <Arrow className="size-4 transition-transform duration-300 ease-(--ease-soft) group-hover/btn:translate-x-1" />
    </SmartLink>
  );
}

export function Actions({ actions, className = "" }: { actions?: Action[]; className?: string }) {
  if (!actions?.length) return null;
  // On phones a pair of buttons stacks at equal full width instead of two ragged widths.
  const paired = actions.length > 1 ? "flex-col sm:flex-row [&>a]:w-full sm:[&>a]:w-auto" : "";
  return (
    <div className={`flex flex-wrap gap-3 ${paired} ${className}`}>
      {actions.map((a) => (
        <Button key={a.label} {...a} />
      ))}
    </div>
  );
}

/* Quiet text link with a growing underline, for tertiary actions */
export function TextLink({ href, children, dark }: { href: string; children: ReactNode; dark?: boolean }) {
  return (
    <SmartLink
      href={href}
      className={`group/link inline-flex items-center gap-2 text-[0.75rem] font-semibold tracking-[0.2em] uppercase ${dark ? "text-champagne" : "text-bronze"}`}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 ease-(--ease-soft) group-hover/link:bg-[length:100%_1px]">
        {children}
      </span>
      <Arrow className="size-4 transition-transform duration-300 group-hover/link:translate-x-1" />
    </SmartLink>
  );
}

export const toneClass: Record<Tone, string> = {
  white: "bg-ivory text-body",
  mist: "bg-sand text-body",
  ink: "bg-night text-white/80",
  slate: "bg-night-2 text-white/80",
};

export const isDark = (tone?: Tone) => tone === "ink" || tone === "slate";

export function SectionTitle({
  title,
  intro,
  dark,
  center,
}: {
  title?: string;
  intro?: string;
  dark?: boolean;
  center?: boolean;
}) {
  if (!title && !intro) return null;
  return (
    <div className={`reveal mb-10 max-w-3xl md:mb-12 ${center ? "mx-auto text-center" : ""}`}>
      <Ornament dark={dark} center={center} />
      {title && <h2 className={`text-[2rem] leading-[1.15] sm:text-[2.5rem] md:text-[3rem] ${dark ? "text-white" : "text-ink"}`}>{title}</h2>}
      {intro && <p className={`mt-5 max-w-2xl text-[1.0625rem] ${center ? "mx-auto" : ""} ${dark ? "text-white/75" : "text-muted"}`}>{intro}</p>}
    </div>
  );
}

/* Hairline with a small diamond: the section marker used across the site */
export function Ornament({ dark, center, className = "mb-6" }: { dark?: boolean; center?: boolean; className?: string }) {
  return (
    <span aria-hidden className={`flex items-center gap-2 ${center ? "justify-center" : ""} ${dark ? "text-champagne" : "text-bronze"} ${className}`}>
      <span className="h-px w-10 bg-current opacity-60" />
      <span className="size-1.5 rotate-45 border border-current" />
      {center && <span className="h-px w-10 bg-current opacity-60" />}
    </span>
  );
}

/* Gold sun over the horizon, from the footer wave */
export function SunMark({ className, bold }: { className?: string; bold?: boolean }) {
  const k = bold ? 2.2 : 1;
  const rays = Array.from({ length: 24 }, (_, i) => {
    const a = (i * Math.PI * 2) / 24;
    const r2 = i % 2 === 0 ? 40 : 32;
    return { x1: 42 + Math.cos(a) * 21, y1: 42 + Math.sin(a) * 21, x2: 42 + Math.cos(a) * r2, y2: 42 + Math.sin(a) * r2 };
  });
  return (
    <svg viewBox="0 0 84 84" fill="none" stroke="currentColor" className={className} aria-hidden>
      {rays.map((r, i) => (
        <line key={i} x1={r.x1.toFixed(2)} y1={r.y1.toFixed(2)} x2={r.x2.toFixed(2)} y2={r.y2.toFixed(2)} strokeWidth={1 * k} strokeLinecap="round" />
      ))}
      <circle cx="42" cy="42" r="15" strokeWidth={1.4 * k} />
      <circle cx="42" cy="42" r="10.5" strokeWidth={0.8 * k} />
      <path d="M27 42h30" strokeWidth={1 * k} />
      <path d="M33 47.5h18" strokeWidth={0.8 * k} />
    </svg>
  );
}

export function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Check({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden>
      <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Chevron({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className={className} aria-hidden>
      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FacebookIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden>
      <path d="M4.5 19.5l1.1-3.9A8 8 0 1 1 8.6 18.6z" strokeLinejoin="round" />
      <path
        d="M9.2 8.4c.2-.4.4-.4.7-.4h.5c.2 0 .3.1.4.3l.7 1.6c.1.2 0 .4-.1.5l-.5.6c-.1.1-.1.3 0 .4.3.6.8 1.2 1.3 1.6.5.4 1 .7 1.6 1 .2.1.3 0 .4-.1l.6-.7c.1-.2.3-.2.5-.1l1.6.7c.2.1.3.2.3.4 0 .4-.1 1-.6 1.4-.5.4-1.3.6-2.3.3-1.3-.4-2.6-1.2-3.6-2.3-1-1-1.7-2.2-2-3.3-.2-.8 0-1.5.5-1.9z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export function InstagramIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

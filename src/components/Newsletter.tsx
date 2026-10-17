"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { contact } from "@/content/site";
import { Arrow } from "./ui";

const fieldClass =
  "peer min-h-[3.5rem] w-full short:min-h-12 rounded-[4px] border border-white/85 bg-white/5 pr-4 pl-14 text-base text-white backdrop-blur-[2px] transition-colors placeholder:text-white/85 hover:border-white focus:border-champagne focus:bg-white/10 focus:outline-none";

export function Newsletter() {
  const [done, setDone] = useState(false);

  // No mailing-list provider is connected yet, so the sign-up goes to the centre's inbox through the
  // visitor's email app, and the confirmation says exactly that.
  // TODO: connect to the mailing list provider (e.g. Mailchimp) when available.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `Please add me to the Mansion Wellness newsletter.\n\nName: ${d.get("firstName")}\nEmail: ${d.get("email")}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent("Newsletter sign-up")}&body=${encodeURIComponent(body)}`;
    setDone(true);
  };

  return (
    <section className="relative isolate overflow-hidden text-white" aria-labelledby="newsletter-title">
      <Image
        src="/images/mansion-wellness-bali-experiences.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-[center_60%]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(16,34,40,0.86)_0%,rgba(16,34,40,0.66)_45%,rgba(16,34,40,0.35)_100%)]"
      />

      <div className="mx-auto grid w-full max-w-[104rem] items-center gap-8 px-4 py-10 md:px-8 lg:grid-cols-[minmax(0,27rem)_1fr] lg:gap-16 lg:px-[7.8%] lg:py-[clamp(1.5rem,5vh,3rem)]">
        <div>
          <h2
            id="newsletter-title"
            className="max-w-[25rem] text-[1.625rem] leading-[1.3] font-normal tracking-normal md:text-[1.875rem] short:text-[1.5rem]"
          >
            Get <span className="text-champagne">10% off</span> your next spa appointment, plus news and upcoming events.
          </h2>
          <BrushStroke className="mt-2 h-4 w-[15.5rem] text-champagne" />
        </div>

        {done ? (
          <p
            role="status"
            className="rounded-full border border-white/40 bg-white/10 px-6 py-4 text-center text-lg"
          >
            Your email app should open with your sign-up ready to send. If it doesn&apos;t, write to {contact.email}.
          </p>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-[1fr_1fr_auto] xl:gap-5">
            <div className="relative">
              <label className="sr-only" htmlFor="nl-name">First name</label>
              <input id="nl-name" name="firstName" autoComplete="given-name" required placeholder="First name" className={fieldClass} />
              <UserIcon className="pointer-events-none absolute top-1/2 left-5 size-6 -translate-y-1/2 text-white/85 peer-focus:text-champagne" />
            </div>
            <div className="relative">
              <label className="sr-only" htmlFor="nl-email">Email</label>
              <input id="nl-email" name="email" type="email" autoComplete="email" required placeholder="Email" className={fieldClass} />
              <MailIcon className="pointer-events-none absolute top-1/2 left-5 size-6 -translate-y-1/2 text-white/85 peer-focus:text-champagne" />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-[3.5rem] items-center short:min-h-12 justify-center gap-3 rounded-full bg-champagne px-8 text-[0.75rem] font-semibold tracking-[0.2em] text-night uppercase transition-colors duration-200 ease-(--ease-soft) hover:bg-champagne-deep focus-visible:outline-champagne sm:col-span-2 xl:col-span-1"
            >
              Sign up now
              <Arrow className="size-5" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function BrushStroke({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 250 16" fill="none" className={className} aria-hidden>
      <path d="M1 12.5C28 14.8 52 9.6 82 7.4c26-2 44 4.6 70 2.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M118 5.2c38-2.8 80-3.6 131-1.8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.75" />
    </svg>
  );
}

function UserIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden>
      <circle cx="12" cy="8" r="3.75" />
      <path d="M4.75 20.25c.6-3.7 3.6-6 7.25-6s6.65 2.3 7.25 6z" strokeLinejoin="round" />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden>
      <rect x="3" y="5.25" width="18" height="13.5" rx="1" />
      <path d="M3.5 6l8.5 7 8.5-7" strokeLinejoin="round" />
    </svg>
  );
}

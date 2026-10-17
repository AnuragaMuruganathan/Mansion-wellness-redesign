"use client";

import { useState, type FormEvent } from "react";
import { contact, links } from "@/content/site";
import { Arrow, Ornament } from "./ui";

const field =
  "min-h-12 w-full border-0 border-b border-ink/25 bg-transparent px-0 text-ink transition-colors placeholder:text-muted/70 hover:border-ink/50 focus:border-bronze focus:outline-none";
const label = "block text-[0.75rem] font-semibold tracking-[0.2em] text-muted uppercase";

export function ContactSection() {
  const [sent, setSent] = useState(false);

  // No backend yet: hand the enquiry to the visitor's email app, addressed to the centre.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = [
      `Name: ${d.get("name")}`,
      `Email: ${d.get("email")}`,
      d.get("date") ? `Requested appointment: ${d.get("date")}` : "",
      "",
      String(d.get("message") ?? ""),
    ]
      .filter((l, i) => l !== "" || i === 3)
      .join("\n");
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const rows = [
    { label: "Visit", value: contact.address, href: links.directions },
    { label: "Call", value: contact.phone, href: contact.phoneHref },
    { label: "Mobile", value: `${contact.mobile} (${contact.mobileNote})`, href: contact.mobileHref },
    { label: "WhatsApp", value: contact.whatsapp, href: contact.whatsappHref },
    { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  ];

  return (
    <section className="grid lg:grid-cols-2">
      <div className="grain bg-sand px-5 py-20 sm:px-10 md:px-14 md:py-24 lg:px-20">
        <Ornament />
        <h2 className="text-[2.25rem] text-ink md:text-[3rem]">
          Get in touch
        </h2>
        <dl className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {rows.map((r) => (
            <div key={r.label} className={r.label === "Visit" ? "sm:col-span-2" : ""}>
              <dt className="text-[0.75rem] font-semibold tracking-[0.22em] text-bronze uppercase">{r.label}</dt>
              <dd className="mt-1.5 text-ink">
                <a href={r.href} {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="transition-colors hover:text-bronze">
                  {r.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>

        <form onSubmit={onSubmit} className="mt-14 grid gap-x-8 gap-y-7 border-t border-sand-2 pt-12 sm:grid-cols-2">
          <div>
            <label htmlFor="c-name" className={label}>Name</label>
            <input id="c-name" name="name" required autoComplete="name" className={field} />
          </div>
          <div>
            <label htmlFor="c-email" className={label}>Email</label>
            <input id="c-email" name="email" type="email" required autoComplete="email" className={field} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="c-date" className={label}>
              Appointment request <span className="tracking-normal normal-case">(optional)</span>
            </label>
            <input id="c-date" name="date" type="datetime-local" className={field} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="c-msg" className={label}>Message</label>
            <textarea id="c-msg" name="message" required rows={4} className={`${field} resize-y py-3`} />
          </div>
          <button
            type="submit"
            className="group/btn mt-2 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-night px-8 text-[0.75rem] font-semibold tracking-[0.2em] text-ivory uppercase transition-[background-color,scale] duration-300 hover:bg-night-2 active:scale-[0.98] sm:w-fit"
          >
            Send message
            <Arrow className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
          </button>
          {sent && (
            <p role="status" className="text-sm text-muted sm:col-span-2">
              Your email app should open with the message ready to send. If it doesn&apos;t, write to {contact.email}.
            </p>
          )}
        </form>
      </div>
      {/* Sand placeholder shows until (or if) Google's embed loads; the link below always works. */}
      <div className="relative min-h-96 bg-sand-2 lg:min-h-full">
        <p className="absolute inset-0 grid place-items-center text-sm text-muted" aria-hidden>Loading map…</p>
        <iframe
          title="Map to Mansion Wellness Centre"
          src={links.map}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0 grayscale-[0.6] sepia-[0.15]"
        />
        <a
          href={links.directions}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-4 left-4 inline-flex min-h-11 items-center rounded-full bg-night px-5 text-[0.75rem] font-semibold tracking-[0.2em] text-ivory uppercase shadow-lg transition-colors hover:bg-night-2"
        >
          Open in Google Maps
        </a>
      </div>
    </section>
  );
}

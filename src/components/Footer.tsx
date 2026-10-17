import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { contact, footerNav, links } from "@/content/site";
import { Newsletter } from "./Newsletter";
import { FacebookIcon, InstagramIcon, SmartLink, SunMark, WhatsAppIcon } from "./ui";

const heading = "mb-6 short:mb-3 text-[0.75rem] font-semibold tracking-[0.24em] text-champagne uppercase";
const column = "lg:border-l lg:border-white/15 lg:pl-10 xl:pl-12";

export function Footer() {
  return (
    /* On desktop the newsletter and footer together fill exactly the screen below the fixed header (4.5rem when scrolled). */
    <footer className="flex flex-col lg:h-[calc(100svh-4.5rem)] lg:min-h-fit">
      <Newsletter />

      <div className="relative isolate flex flex-1 flex-col overflow-hidden bg-night text-white">
        <LeafSprig className="pointer-events-none absolute -top-2 right-0 -z-10 hidden h-[22rem] w-auto text-white/[0.09] lg:block" />

        <div className="mx-auto flex w-full max-w-[104rem] flex-1 flex-col px-4 pt-10 md:px-8 lg:px-[6.75%] lg:pt-[clamp(1.5rem,4vh,2.75rem)]">
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:my-auto lg:grid-cols-[1.15fr_1.4fr_0.85fr_1fr_0.6fr] lg:gap-0">
            {/* Brand */}
            <div className="col-span-2 lg:col-span-1 lg:pr-10">
              <Link href="/" className="flex w-fit items-center gap-4" aria-label="Mansion Wellness Centre, home">
                <Image src="/images/mansion-emblem.webp" alt="" width={333} height={340} className="h-[4.5rem] w-auto short:h-14" />
                <span className="leading-none" aria-hidden>
                  <span className="block text-[1.375rem] font-normal tracking-[0.26em]">MANSION</span>
                  <span className="mt-2.5 block text-[0.6875rem] font-semibold tracking-[0.3em] whitespace-nowrap text-champagne">WELLNESS CENTRE</span>
                </span>
              </Link>
              <span className="mt-4 block h-0.5 short:mt-3 w-[3.25rem] bg-champagne" aria-hidden />
              <p className="mt-4 max-w-[15rem] text-[0.9375rem] leading-[1.7] short:mt-3 short:leading-[1.55] text-white/70">
                Holistic wellness, movement and community in the heart of Bali.
              </p>
              <div className="mt-7 flex gap-4 short:mt-4">
                <SocialLink href={links.facebook} label="Facebook" ring="border-champagne/55"><FacebookIcon /></SocialLink>
                <SocialLink href={links.instagram} label="Instagram" ring="border-champagne/55"><InstagramIcon /></SocialLink>
                <SocialLink href={contact.whatsappHref} label="WhatsApp" ring="border-champagne/55"><WhatsAppIcon /></SocialLink>
              </div>
            </div>

            {/* Contact */}
            <div className={`col-span-2 lg:col-span-1 ${column}`}>
              <h2 className={heading}>Contact</h2>
              <address className="space-y-4 text-[0.9375rem] leading-[1.6] short:space-y-2 short:leading-[1.5] text-white/80 not-italic">
                <ContactRow icon={<PinIcon />}>
                  {contact.addressLines.map((line) => (
                    <span key={line} className="block">{line}</span>
                  ))}
                </ContactRow>
                <ContactRow icon={<PhoneIcon />}>
                  <a href={contact.phoneHref} className="transition-colors hover:text-champagne">{contact.phone}</a>
                </ContactRow>
                <ContactRow icon={<MobileIcon />}>
                  <a href={contact.mobileHref} className="transition-colors hover:text-champagne">
                    {contact.mobile}
                    <span className="block">({contact.mobileNote})</span>
                  </a>
                </ContactRow>
                <ContactRow icon={<MailIcon />}>
                  <a href={`mailto:${contact.email}`} className="break-words transition-colors hover:text-champagne">{contact.email}</a>
                </ContactRow>
              </address>
            </div>

            {/* Explore + Experiences */}
            {footerNav.map((col) => (
              <nav key={col.title} aria-label={col.title} className={column}>
                <h2 className={heading}>{col.title}</h2>
                <ul className="space-y-3 text-[0.9375rem] text-white/80 short:space-y-1.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <SmartLink href={l.href} className="transition-colors hover:text-champagne">{l.label}</SmartLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            {/* Social */}
            <div className={`col-span-2 lg:col-span-1 ${column}`}>
              <h2 className={heading}>Social</h2>
              <div className="flex gap-4">
                <SocialLink href={links.facebook} label="Facebook"><FacebookIcon /></SocialLink>
                <SocialLink href={links.instagram} label="Instagram"><InstagramIcon /></SocialLink>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t lg:mt-[clamp(1rem,3vh,2rem)] border-white/15 py-4 text-[0.8125rem] text-white/60 short:py-3 sm:flex-row sm:items-center sm:justify-between">
            <p>© The Mansion Wellness Centre, Ubud, Bali</p>
            <p className="flex items-center gap-4">
              <Link href="/privacy-policy" className="transition-colors hover:text-champagne">Privacy Policy</Link>
              <span className="h-4 w-px bg-white/30" aria-hidden />
              <Link href="/terms" className="transition-colors hover:text-champagne">Terms</Link>
            </p>
          </div>
        </div>

        <FooterWave />
      </div>
    </footer>
  );
}

function SocialLink({ href, label, ring = "border-white/45", children }: { href: string; label: string; ring?: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`grid size-12 place-items-center rounded-full border ${ring} text-white transition-colors duration-200 hover:border-champagne hover:bg-champagne hover:text-night`}
    >
      {children}
    </a>
  );
}

function ContactRow({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[1.5rem_1fr] items-start gap-4">
      <span className="mt-0.5 text-champagne">{icon}</span>
      <div>{children}</div>
    </div>
  );
}

/* Cream wave with a gold sun, closing the page */
function FooterWave() {
  return (
    <>
      <div className="relative h-12 md:h-16 short:h-11" aria-hidden>
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-0 size-full">
          <path d="M0 47C140 31 300 35 470 51s340 30 520 10 300-38 450-24V120H0z" fill="#e6d2b0" />
          <path d="M0 60C150 44 310 50 480 66s330 26 510 6 300-34 450-20V120H0z" fill="var(--color-cream)" />
          <path d="M0 47C140 31 300 35 470 51s340 30 520 10 300-38 450-24" stroke="var(--color-champagne)" strokeWidth="1.2" fill="none" opacity="0.75" vectorEffect="non-scaling-stroke" />
          <path d="M0 72C160 58 320 64 490 78s330 22 500 4 300-30 450-16" stroke="var(--color-champagne)" strokeWidth="1" fill="none" opacity="0.45" vectorEffect="non-scaling-stroke" />
        </svg>
        <SunMark className="absolute top-[48%] left-1/2 size-11 -translate-x-1/2 -translate-y-1/2 text-champagne md:size-14" />
      </div>
      <div className="h-8 bg-cream md:h-12 short:h-4" aria-hidden />
    </>
  );
}

/* Faint line-art palm fronds, top right */
function LeafSprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 360" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" className={className} aria-hidden>
      <path d="M150 10C120 70 98 150 92 250" />
      <path d="M150 10c-40 30-62 80-60 128 28-28 52-76 60-128z" />
      <path d="M128 60c-46 18-72 60-80 110 34-18 66-56 80-110z" />
      <path d="M112 120c-40 10-68 44-82 90 34-10 62-40 82-90z" />
      <path d="M100 180c-34 6-58 32-72 70 30-6 54-30 72-70z" />
      <path d="M160 90c-24 20-40 60-40 100 22-24 36-62 40-100z" />
      <path d="M160 170c-20 16-32 46-34 80 18-18 30-48 34-80z" />
      <path d="M150 10c-14 50-34 100-60 128M128 60c-28 34-56 74-80 110M112 120c-26 30-54 58-82 90" strokeWidth="0.8" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-6" aria-hidden>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-6" aria-hidden>
      <path
        d="M6.6 3.75h2.6l1.4 4-1.9 1.3a11 11 0 0 0 6.2 6.2l1.3-1.9 4 1.4v2.6a2 2 0 0 1-2.1 2A16.5 16.5 0 0 1 4.6 5.85a2 2 0 0 1 2-2.1z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MobileIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-6" aria-hidden>
      <rect x="6.75" y="2.75" width="10.5" height="18.5" rx="1.75" />
      <path d="M10.5 18h3" strokeLinecap="round" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-6" aria-hidden>
      <rect x="3" y="5.25" width="18" height="13.5" rx="1" />
      <path d="M3.5 6l8.5 7 8.5-7" strokeLinejoin="round" />
    </svg>
  );
}

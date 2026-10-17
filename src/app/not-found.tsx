import Image from "next/image";
import { Actions, SunMark } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[85svh] items-center justify-center overflow-hidden text-center text-white">
      <Image src="/images/buddha-flowers.webp" alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <span className="absolute inset-0 -z-10 bg-night/70" aria-hidden />
      <span className="absolute inset-4 -z-10 border border-champagne/30 md:inset-8" aria-hidden />
      <div className="wrap pt-24 pb-16">
        <SunMark className="mx-auto size-14 text-champagne" />
        <p className="mt-6 text-[0.75rem] font-semibold tracking-[0.36em] text-champagne uppercase">Page not found</p>
        <h1 className="mt-5 text-[2.5rem] leading-[1.1] font-normal md:text-[4rem]">
          This page has drifted away
        </h1>
        <p className="mt-5 text-[1.0625rem] text-white/80">The page you are looking for could not be found.</p>
        <Actions
          className="mt-10 justify-center"
          actions={[
            { label: "Back to home", href: "/" },
            { label: "Contact us", href: "/contact", variant: "light" },
          ]}
        />
      </div>
    </section>
  );
}

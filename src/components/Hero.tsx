import Image from "next/image";
import { links } from "@/content/site";
import type { Page } from "@/content/types";
import { Actions, Ornament, SunMark } from "./ui";

/* Inner-page hero: most of the screen, title bottom-left, so the first section peeks above the fold.
   Compact pages (contact, legal, price menus) get a short dark header with no photo. */
export function Hero({ title, subtitle, image, actions, compact }: Page["hero"]) {
  if (compact || !image) {
    return (
      <section className="bg-night text-white">
        <div className="wrap pt-32 pb-12 md:pt-40 md:pb-16">
          <Ornament dark />
          <h1 className="max-w-4xl text-[2.25rem] leading-[1.08] font-normal sm:text-[3rem] md:text-[3.5rem]">{title}</h1>
          {subtitle && <p className="mt-5 max-w-2xl text-[1.0625rem] text-white/80 md:text-lg">{subtitle}</p>}
          <Actions actions={actions} className="mt-8" />
        </div>
      </section>
    );
  }
  return (
    <section className="relative isolate flex min-h-[70svh] items-end overflow-hidden text-white lg:min-h-[78svh]">
      <Image src={image.src} alt={image.alt} fill preload sizes="100vw" className="-z-10 object-cover" />
      <span className="absolute inset-0 -z-10 bg-gradient-to-t from-night/90 via-night/45 to-night/50" aria-hidden />
      <div className="wrap pt-32 pb-14 md:pb-20">
        <h1 className="max-w-4xl text-[2.5rem] leading-[1.08] font-normal sm:text-[3.25rem] md:text-[4.25rem]">{title}</h1>
        {subtitle && <p className="mt-6 max-w-2xl text-[1.0625rem] text-white/80 md:text-lg">{subtitle}</p>}
        <Actions actions={actions} className="mt-9" />
      </div>
    </section>
  );
}

export function HomeHero() {
  return (
    <section className="relative isolate flex min-h-svh items-center justify-center overflow-hidden text-center text-white">
      <Image
        src="/images/ubud-bali-nature-resort-retreat-outdoor-dining-sky-shala-rooftop-pool.webp"
        alt="Rooftop pool and Sky Shala at sunset, Mansion Wellness Centre, Ubud"
        fill
        preload
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <span className="absolute inset-0 -z-10 bg-gradient-to-b from-night/55 via-night/25 to-night/70" aria-hidden />
      <span className="absolute inset-x-4 top-20 bottom-4 -z-10 border border-champagne/30 md:inset-x-8 md:top-28 md:bottom-8" aria-hidden />

      <div className="wrap pt-24 pb-20">
        <SunMark bold className="mx-auto size-16 text-champagne md:size-[4.5rem]" />
        <h1 className="mt-6 text-[2.5rem] leading-[1.08] font-normal tracking-[0.04em] sm:text-6xl md:text-7xl lg:text-[5.25rem]">
          Mansion Wellness Centre
        </h1>
        <p className="mt-5 text-lg font-normal tracking-[0.3em] text-white/90 uppercase md:text-[1.5rem]">The Art of Healing</p>
        <Actions
          className="mt-11 justify-center"
          actions={[
            { label: "Book spa treatment", href: links.bookSpa },
            { label: "Host a retreat", href: "/venues", variant: "light" },
          ]}
        />
      </div>
    </section>
  );
}


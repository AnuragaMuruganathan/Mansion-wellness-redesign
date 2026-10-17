import Image from "next/image";
import Link from "next/link";
import { Awards, Cta, Split, Tiles } from "@/components/Blocks";
import { HomeHero } from "@/components/Hero";
import { Actions, Ornament, SunMark } from "@/components/ui";
import { links } from "@/content/site";

const elements = [
  { name: "Water", note: "Crystal Pool, ice bath", src: "/images/water-element-bali-ubud-health-retreat.webp" },
  { name: "Air", note: "Breathwork, ozone", src: "/images/air-bali-ubud-health-retreat.webp" },
  { name: "Wood", note: "Yoga, osteopathy", src: "/images/wood-bali-ubud-health-retreat.webp" },
  { name: "Earth", note: "Nutrition, Ayurveda", src: "/images/earth-element-bali-ubud-health-retreat.webp" },
  { name: "Fire", note: "Dance, sound, ceremony", src: "/images/fire-bali-ubud-health-retreat.webp" },
];

export default function Home() {
  return (
    <>
      <HomeHero />

      {/* Intro: heading beside the story, then arch, wide photo and a stats panel filling one row */}
      <section id="intro" className="section grain scroll-mt-16 overflow-hidden">
        <div className="wrap">
          <div className="reveal grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <Ornament />
              <h2 className="text-[2rem] leading-[1.12] text-ink sm:text-[2.75rem] xl:text-[3.5rem]">
                An all-encompassing whole health and holistic space
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-2">
              <p className="text-lg text-ink">Escape the intensity of life for a complete internal and external transformation.</p>
              <p className="mt-4 text-[1.0625rem] text-muted">
                Set on the Sayan Ridge in Ubud, the centre brings spa, medicine, movement and community together in one art-filled sanctuary.
              </p>
              <Actions className="mt-7" actions={[{ label: "Discover the centre", href: "/the-centre", variant: "dark" }]} />
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-12 lg:grid-cols-12 lg:gap-5">
            <div className="reveal arch relative aspect-[4/5] overflow-hidden lg:col-span-4">
              <Image src="/images/the-mansion27-2-scaled.webp" alt="Bamboo dome of an open-air shala" fill sizes="(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="reveal relative aspect-[4/5] overflow-hidden sm:aspect-auto lg:col-span-5">
              <Image src="/images/mansion-wellness-home-1.webp" alt="Gardens and pools of the Mansion Wellness Centre" fill sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              <p className="absolute bottom-4 left-4 bg-ivory/90 px-3 py-1.5 text-[0.75rem] font-semibold tracking-[0.2em] text-ink uppercase">Penestanan, Ubud</p>
            </div>
            <div className="reveal flex flex-col gap-8 bg-sand p-7 sm:col-span-2 md:p-8 lg:col-span-3 lg:justify-center lg:gap-10">
              <SunMark bold className="size-14 text-bronze" />
              <dl className="grid grid-cols-3 gap-4 sm:gap-6 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-sand-2">
                {[
                  { v: "5", l: "Healing elements" },
                  { v: "20+", l: "Holistic therapies" },
                  { v: "6", l: "Pools" },
                ].map((f) => (
                  <div key={f.l} className="flex flex-col-reverse justify-end lg:py-5 lg:first:pt-0 lg:last:pb-0">
                    <dt className="mt-2 text-[0.75rem] font-semibold tracking-[0.16em] text-muted uppercase">{f.l}</dt>
                    <dd className="text-[2.75rem] leading-none text-bronze tabular-nums">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Five elements: the centre's philosophy, as a row of arches */}
      <section className="section grain bg-sand">
        <div className="wrap">
          <div className="reveal mx-auto mb-10 max-w-2xl text-center md:mb-12">
            <Ornament center />
            <h2 className="text-[2rem] leading-[1.15] text-ink sm:text-[2.5rem] md:text-[3rem]">
              The art of healing through the five elements
            </h2>
            <p className="mt-5 text-[1.0625rem] text-muted">
              Every therapy, class and treatment is rooted in one of five elements, so body, mind, spirit and heart are cared for together.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:gap-x-6 lg:grid-cols-5">
            {elements.map((e, i) => (
              <li key={e.name} className={`reveal text-center ${i === 4 ? "col-span-2 mx-auto w-1/2 sm:col-span-1 sm:mx-0 sm:w-full" : ""}`}>
                <Link href="/the-centre" className="group block">
                  <div className="arch relative aspect-[3/4] overflow-hidden bg-sand-2">
                    <Image
                      src={e.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 50vw"
                      className="object-cover transition-transform duration-[1.2s] ease-(--ease-soft) group-hover:scale-[1.07]"
                    />
                  </div>
                  <h3 className="mt-5 text-[1.375rem] text-ink transition-colors group-hover:text-bronze">{e.name}</h3>
                  <p className="mt-1 min-h-[2lh] text-[0.75rem] font-semibold tracking-[0.16em] text-muted uppercase sm:min-h-0">{e.note}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Split
        type="split"
        title="A place for total rejuvenation"
        text={["Full body and mind healing, disease prevention, inspiration and fun, so you can take your health into your own hands."]}
        bullets={["Certified practitioners", "Yoga instructors", "Doctors & dentists", "Therapists"]}
        image={{ src: "/images/savitri-talahatu.webp", alt: "Savitri Devi meditating beside the pool" }}
        flip
        actions={[{ label: "Meet our practitioners", href: "/practitioners", variant: "dark" }]}
      />

      <Tiles
        type="tiles"
        title="Delight your senses, relax into your true essence"
        cols={3}
        tone="mist"
        items={[
          { title: "Holistic Treatments", text: "Self-care with our holistic therapies.", image: { src: "/images/holistic-treatments.webp", alt: "Holistic massage" }, href: "/holistic" },
          { title: "Crystal Blue Pool 432Hz", text: "Ozone-cleaned, 432Hz-infused healing pool.", image: { src: "/images/crystal-blue-pool-mansion-wellness-centre-bali-1.webp", alt: "Crystal Blue Pool from above" }, href: "/crystal-blue-pool" },
          { title: "Dental & Medical", text: "A full range of dental and aesthetic care.", image: { src: "/images/medical-and-dental-spa-mansion-wellness-centre-bali.webp", alt: "Bright smile" }, href: "/sayan-aesthetic" },
          { title: "Classes & Workshops", text: "Learn, grow and connect with world-class teachers.", image: { src: "/images/ytt.webp", alt: "Yoga teacher training circle" }, href: "/classes" },
          { title: "Heaven & Earth Spa", text: "Treatments by our best therapists.", image: { src: "/images/heaven-earth-spa-1.webp", alt: "Flower bath at the spa" }, href: "/heaven-earth-spa" },
          { title: "Plumeria Restaurant", text: "Healthy cuisine with a rooftop terrace.", image: { src: "/images/plumeria-1.webp", alt: "Plumeria Restaurant" }, href: "/plumeria-restaurant" },
        ]}
      />

      {/* Stay: layered photographs on night */}
      <section className="section overflow-hidden bg-night text-white/80">
        <div className="wrap grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="reveal lg:col-span-5">
            <Ornament dark />
            <h2 className="text-[2rem] leading-[1.15] text-white sm:text-[2.5rem] lg:text-[2.75rem]">
              Rest at our boutique Mansion resort
            </h2>
            <p className="mt-6 text-[1.0625rem] text-white/75">
              A rare nature, wellness and eco resort in the artist village of Penestanan on the Sayan Ridge, minutes from central Ubud.
            </p>
            <dl className="mt-9 grid grid-cols-3 gap-6 border-t border-white/15 pt-8">
              {[
                { v: "150", l: "Rooms & suites" },
                { v: "6", l: "Pools" },
                { v: "15 min", l: "To Ubud centre" },
              ].map((f) => (
                <div key={f.l} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-[0.75rem] font-semibold tracking-[0.18em] text-white/55 uppercase">{f.l}</dt>
                  <dd className="text-[1.75rem] leading-none font-normal whitespace-nowrap text-champagne tabular-nums sm:text-[2.25rem]">{f.v}</dd>
                </div>
              ))}
            </dl>
            <Actions className="mt-10" actions={[{ label: "Explore the rooms", href: links.rooms }]} />
          </div>

          <div className="relative lg:col-span-7 lg:col-start-6">
            <div className="grid grid-cols-12 items-stretch gap-4">
              <div className="reveal arch relative col-span-7 min-h-[22rem] overflow-hidden">
                <Image src="/images/bali-ubud-luxury-eco-nature-retreat-mansion-wellness.webp" alt="Suite overlooking the gardens" fill sizes="(min-width: 1024px) 32vw, 58vw" className="object-cover" />
              </div>
              <div className="col-span-5 space-y-4">
                <div className="reveal relative aspect-square overflow-hidden">
                  <Image src="/images/bathroom-beautiful-bathtub-luxury-eco-wellness-retreat-ubud-bali-mansion-web.webp" alt="Bathroom with freestanding bathtub" fill sizes="(min-width: 1024px) 22vw, 40vw" className="object-cover" />
                </div>
                <div className="reveal relative aspect-[4/5] overflow-hidden">
                  <Image src="/images/bali-mansion-hotel-grand-deluxe-luxury-eco-wellness-resort.webp" alt="Grand Deluxe room" fill sizes="(min-width: 1024px) 22vw, 40vw" className="object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Split
        type="split"
        title="Host your retreat, workshop or gathering"
        text={["Yoga retreats, masterminds, conferences or teacher trainings, with a venue to wow every guest."]}
        image={{ src: "/images/mansion-wellness-aerial-arts-fly-shala.webp", alt: "Aerial arts in the Fly Shala" }}
        facts={[
          { value: "10+", label: "Open-air shalas" },
          { value: "10", label: "Indoor venues" },
          { value: "5–300", label: "Guests" },
          { value: "150", label: "Rooms" },
        ]}
        actions={[
          { label: "Explore venues", href: "/venues", variant: "dark" },
          { label: "Request availability", href: links.retreatInquiry, variant: "outline" },
        ]}
      />

      <Cta
        type="cta"
        title="Give yourself the gift of stillness"
        text="Treatments by our most experienced therapists, in a garden sanctuary on the Sayan Ridge."
        image={{ src: "/images/mansion-wellness-holsitic-treatments.webp", alt: "Oil massage at Heaven & Earth Spa" }}
        actions={[{ label: "Book spa treatment", href: links.bookSpa }]}
      />

      <Awards />
    </>
  );
}

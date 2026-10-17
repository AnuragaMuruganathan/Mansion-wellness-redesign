import Image from "next/image";
import type { Block, Tile } from "@/content/types";
import { ContactSection } from "./ContactSection";
import { Actions, Arrow, Ornament, SectionTitle, SmartLink, SunMark, TextLink, isDark, toneClass } from "./ui";

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}
    </>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "split":
      return <Split {...block} />;
    case "tiles":
      return <Tiles {...block} />;
    case "people":
      return <People {...block} />;
    case "venues":
      return <Venues {...block} />;
    case "priceList":
      return <PriceList {...block} />;
    case "pricing":
      return <Pricing {...block} />;
    case "schedule":
      return <Schedule {...block} />;
    case "steps":
      return <Steps {...block} />;
    case "stats":
      return <Stats {...block} />;
    case "quotes":
      return <Quotes {...block} />;
    case "gallery":
      return <Gallery {...block} />;
    case "cta":
      return <Cta {...block} />;
    case "prose":
      return <Prose {...block} />;
    case "contact":
      return <ContactSection />;
    case "awards":
      return <Awards />;
  }
}

/* Small diamond bullet, shared by every list */
function Diamond({ dark }: { dark?: boolean }) {
  return <span className={`mt-[0.6rem] size-1.5 shrink-0 rotate-45 ${dark ? "bg-champagne" : "bg-bronze"}`} aria-hidden />;
}

/* ---------- Split: photo filling one half, text in the other ---------- */
export function Split({
  title,
  text,
  bullets,
  image,
  flip,
  tone = "white",
  actions,
  facts,
}: Extract<Block, { type: "split" }>) {
  const dark = isDark(tone);
  return (
    <section className={`section overflow-hidden ${toneClass[tone]} ${dark ? "" : "grain"}`}>
      <div className="wrap grid gap-10 md:grid-cols-2 md:items-stretch lg:gap-16">
        <div className={`reveal relative min-h-[20rem] overflow-hidden sm:min-h-[26rem] lg:min-h-[30rem] ${flip ? "md:order-2" : "arch-wide"}`}>
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 48vw, 100vw" className="object-cover" />
        </div>

        <div className={`reveal flex flex-col justify-center md:py-4 ${flip ? "md:order-1" : ""}`}>
          <Ornament dark={dark} />
          <h2 className={`text-[2rem] leading-[1.15] sm:text-[2.5rem] lg:text-[2.75rem] ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
          {text?.map((p) => (
            <p key={p} className={`mt-6 max-w-2xl text-[1.0625rem] ${dark ? "text-white/75" : "text-body"}`}>
              {p}
            </p>
          ))}
          {bullets && (
            <ul className="mt-7 grid max-w-2xl gap-x-8 gap-y-3 sm:grid-cols-2">
              {bullets.map((b) => (
                <li key={b} className={`flex gap-3 ${dark ? "text-white/85" : "text-ink"}`}>
                  <Diamond dark={dark} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
          {facts && (
            <dl className={`mt-9 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-6 border-t pt-8 ${facts.length > 2 ? "sm:grid-cols-4" : ""} ${dark ? "border-white/15" : "border-sand-2"}`}>
              {facts.map((f) => (
                <div key={f.label} className="flex flex-col-reverse justify-end">
                  <dt className={`mt-1 text-[0.75rem] font-semibold tracking-[0.16em] uppercase ${dark ? "text-white/60" : "text-muted"}`}>{f.label}</dt>
                  <dd className={`text-[2.25rem] leading-none font-normal tabular-nums ${dark ? "text-champagne" : "text-ink"}`}>{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <Actions actions={actions} className="mt-10" />
        </div>
      </div>
    </section>
  );
}

/* ---------- Tiles ----------
   Overlay tiles: flex rows that always fill the width (cards in a short last row grow); two per row on phones.
   Caption tiles: a plain grid, so every image in a row is the same size. */
const tileBasis = {
  2: "basis-full md:basis-[calc(50%-0.75rem)]",
  3: "basis-[calc(50%-0.5rem)] md:basis-[calc(50%-0.75rem)] lg:basis-[calc(33.333%-1rem)]",
  4: "basis-[calc(50%-0.5rem)] lg:basis-[calc(25%-1.125rem)]",
} as const;

const tileHeight = {
  2: "h-72 md:h-[26rem]",
  3: "h-64 md:h-[28rem]",
  4: "h-56 md:h-80",
} as const;

const captionCols = (n: number, cols: 2 | 3 | 4) =>
  n === 5 ? "sm:grid-cols-2 lg:grid-cols-5" : cols === 2 ? "md:grid-cols-2" : cols === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";

export function Tiles({ title, intro, items, cols = 3, tone = "white", style = "overlay" }: Extract<Block, { type: "tiles" }>) {
  const dark = isDark(tone);
  return (
    <section className={`section ${toneClass[tone]}`}>
      <div className="wrap">
        <SectionTitle title={title} intro={intro} dark={dark} />
        {style === "overlay" ? (
          <div className="flex flex-wrap gap-4 md:gap-6">
            {items.map((t) => (
              <OverlayTile key={t.title} tile={t} cols={cols} />
            ))}
          </div>
        ) : (
          <div className={`grid gap-x-6 gap-y-12 ${captionCols(items.length, cols)}`}>
            {items.map((t) => (
              <CaptionTile key={t.title} tile={t} dark={dark} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function OverlayTile({ tile, cols }: { tile: Tile; cols: 2 | 3 | 4 }) {
  const small = cols === 4;
  const linked = Boolean(tile.href);
  const inner = (
    <>
      <Image
        src={tile.image.src}
        alt={tile.image.alt}
        fill
        sizes={small ? "(min-width: 1024px) 25vw, 50vw" : cols === 2 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 1024px) 34vw, 50vw"}
        className={`object-cover ${linked ? "transition-transform duration-[1.2s] ease-(--ease-soft) group-hover:scale-[1.06]" : ""}`}
      />
      {/* Scrim strong enough for white type on pale photos */}
      <span className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/45 via-35% to-transparent to-75%" aria-hidden />
      <span className={`absolute inset-x-0 bottom-0 text-white ${small ? "p-4 md:p-6" : "p-4 md:p-8"}`}>
        <span className={`block leading-tight font-normal ${small ? "text-lg md:text-xl" : "text-lg md:text-[1.625rem]"}`}>{tile.title}</span>
        {tile.text && (
          // Phones show title + Discover only; wider screens add one or two lines of copy at a fixed height so rows align
          <span className={`mt-2 hidden text-white/80 md:line-clamp-2 ${small ? "text-[0.8125rem]" : "md:min-h-[2lh] md:text-[0.9375rem]"}`}>{tile.text}</span>
        )}
        {linked && (
          <span className="mt-3 flex items-center gap-2 text-[0.75rem] font-semibold tracking-[0.2em] text-champagne uppercase md:mt-4">
            Discover
            <Arrow className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        )}
      </span>
    </>
  );
  const cls = `reveal group relative block grow overflow-hidden bg-night ${tileBasis[cols]} ${tileHeight[cols]}`;
  return linked ? (
    <SmartLink href={tile.href!} className={cls}>{inner}</SmartLink>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

function CaptionTile({ tile, dark }: { tile: Tile; dark: boolean }) {
  const linked = Boolean(tile.href);
  const body = (
    <>
      <div className="relative h-60 overflow-hidden md:h-72">
        <Image
          src={tile.image.src}
          alt={tile.image.alt}
          fill
          sizes="(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 100vw"
          className={`object-cover ${linked ? "transition-transform duration-[1.2s] ease-(--ease-soft) group-hover:scale-[1.05]" : ""}`}
        />
      </div>
      <h3 className={`mt-6 flex items-center gap-3 text-[1.5rem] ${dark ? "text-white" : "text-ink"}`}>
        {tile.title}
        {linked && <Arrow className={`size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 ${dark ? "text-champagne" : "text-bronze"}`} />}
      </h3>
      {tile.text && <p className={`mt-2 ${dark ? "text-white/70" : "text-muted"}`}>{tile.text}</p>}
      {tile.bullets && (
        <ul className="mt-4 space-y-2 text-[0.9375rem]">
          {tile.bullets.map((b) => (
            <li key={b} className="flex gap-3">
              <Diamond dark={dark} />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
  const cls = "reveal group block";
  return linked ? (
    <SmartLink href={tile.href!} className={cls}>{body}</SmartLink>
  ) : (
    <div className={cls}>{body}</div>
  );
}

/* ---------- People: column count follows the number of people, so no row is left half empty ---------- */
const peopleCols = { 1: "", 2: "grid-cols-2", 3: "grid-cols-2 md:grid-cols-3", 4: "grid-cols-2 lg:grid-cols-4" } as const;

const initials = (name: string) =>
  name.replace(/^Dr\.?\s+/, "").split(/\s+/).map((w) => w[0]).slice(0, 2).join("");

function People({ title, items }: Extract<Block, { type: "people" }>) {
  const n = items.length;
  const cols: 1 | 2 | 3 | 4 = n % 4 === 0 ? 4 : n % 3 === 0 ? 3 : n < 4 ? (n as 1 | 2 | 3) : 4;
  return (
    <section className="section grain bg-sand">
      <div className="wrap">
        <SectionTitle title={title} />
        <ul className={`grid gap-x-4 gap-y-10 sm:gap-x-6 md:gap-x-8 md:gap-y-12 ${peopleCols[cols]}`}>
          {items.map((p) => (
            <li key={p.name} className="reveal">
              <div className="arch relative aspect-[5/6] overflow-hidden bg-sand-2">
                {p.image ? (
                  <Image src={p.image.src} alt={p.image.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" className="object-cover object-top" />
                ) : (
                  /* No portrait yet: a monogram rather than an unrelated photo */
                  <span className="absolute inset-0 grid place-items-center text-[2.5rem] tracking-[0.12em] text-bronze/70 md:text-[3.5rem]" aria-hidden>
                    {initials(p.name)}
                  </span>
                )}
              </div>
              <p className="mt-5 text-[0.75rem] font-semibold tracking-[0.2em] text-bronze uppercase md:mt-6">{p.role}</p>
              <h3 className="mt-2 text-[1.25rem] leading-snug text-ink md:text-[1.5rem]">{p.name}</h3>
              <p className="mt-2 text-sm text-muted md:mt-3 md:text-[0.9375rem]">{p.bio}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Venues: cards grow so the last row fills the width ---------- */
function Venues({ title, intro, items, tone = "white" }: Extract<Block, { type: "venues" }>) {
  return (
    <section className={`section ${toneClass[tone]}`}>
      <div className="wrap">
        <SectionTitle title={title} intro={intro} />
        <ul className="flex flex-wrap gap-x-6 gap-y-12">
          {items.map((v) => (
            <li key={v.name} className="reveal group relative grow basis-full sm:basis-[calc(50%-0.75rem)] lg:basis-[calc(33.333%-1rem)]">
              <div className="relative h-60 overflow-hidden md:h-72">
                <Image
                  src={v.image.src}
                  alt={v.image.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-(--ease-soft) group-hover:scale-[1.05]"
                />
              </div>
              <h3 className="mt-6 text-[1.5rem] text-ink">{v.name}</h3>
              <p className="mt-2 text-[0.75rem] font-semibold tracking-[0.18em] text-bronze uppercase">{v.specs.join("  ·  ")}</p>
              {v.uses && <p className="mt-3 text-[0.9375rem] text-muted">{v.uses}</p>}
              {v.href && (
                <span className="mt-4 block [&_a]:after:absolute [&_a]:after:inset-0">
                  <TextLink href={v.href}>View venue</TextLink>
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Price list: a spa menu with dotted leaders ---------- */
function PriceList({ title, intro, items, tone = "white" }: Extract<Block, { type: "priceList" }>) {
  return (
    <section className={`section ${toneClass[tone]}`}>
      <div className="wrap">
        <SectionTitle title={title} intro={intro} />
        <ul className="grid gap-x-16 gap-y-10 md:grid-cols-2">
          {items.map((t) => (
            <li key={t.name} className="reveal">
              {/* Phones: price under the name. Wider: name, dotted leader, price on one line. */}
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                <h3 className="min-w-0 text-[1.375rem] leading-snug text-ink">{t.name}</h3>
                <span className="hidden min-w-6 flex-1 translate-y-[-0.3rem] border-b border-dotted border-bronze/50 sm:block" aria-hidden />
                <p className="text-[1.0625rem] font-semibold text-bronze tabular-nums sm:shrink-0 sm:whitespace-nowrap">{t.price}</p>
              </div>
              {t.duration && <p className="mt-1 text-[0.75rem] font-semibold tracking-[0.2em] text-muted uppercase">{t.duration}</p>}
              <p className="mt-3 text-[0.9375rem] text-muted">{t.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Pricing cards ---------- */
function Pricing({ title, intro, plans, tone = "white" }: Extract<Block, { type: "pricing" }>) {
  const cols = plans.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  const priced = plans.some((p) => p.price);
  return (
    <section className={`section ${toneClass[tone]}`}>
      <div className="wrap">
        <SectionTitle title={title} intro={intro} />
        <ul className={`grid gap-5 sm:grid-cols-2 ${cols}`}>
          {plans.map((p) => (
            <li
              key={p.name}
              className="reveal group flex flex-col border border-sand-2 bg-ivory p-8 transition-[border-color,translate] duration-500 ease-(--ease-soft) hover:-translate-y-1 hover:border-champagne"
            >
              <h3 className="text-[0.75rem] font-semibold tracking-[0.22em] text-bronze uppercase">{p.name}</h3>
              <div className={priced ? "min-h-[5.5rem]" : ""}>
                {p.price && <p className="mt-4 text-[2.25rem] leading-none font-normal text-ink tabular-nums">{p.price}</p>}
                {p.note && <p className="mt-2 text-sm text-muted">{p.note}</p>}
              </div>
              <ul className="mt-4 mb-8 space-y-2.5 border-t border-sand-2 pt-6 text-[0.9375rem]">
                {p.perks.map((k) => (
                  <li key={k} className="flex gap-3">
                    <Diamond />
                    <span>{k}</span>
                  </li>
                ))}
              </ul>
              <Actions actions={[{ ...p.action, variant: p.action.variant ?? "dark" }]} className="mt-auto [&_a]:w-full" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Schedule ---------- */
function Schedule({ title, days, tone = "mist" }: Extract<Block, { type: "schedule" }>) {
  return (
    <section className={`section grain ${toneClass[tone]}`}>
      <div className="wrap">
        <SectionTitle title={title} />
        <ol className={`grid gap-px border border-sand-2 bg-sand-2 sm:grid-cols-2 ${days.length === 4 ? "lg:grid-cols-4" : days.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-5"}`}>
          {days.map((d) => (
            <li key={d.day} className="reveal bg-ivory p-6 md:p-7">
              <h3 className="text-[0.75rem] font-semibold tracking-[0.22em] text-bronze uppercase">{d.day}</h3>
              <ul className="mt-5 space-y-3 text-[0.9375rem]">
                {d.items.map((it) => {
                  const [time, ...rest] = it.split(" – ");
                  return (
                    <li key={it}>
                      <span className="block font-semibold text-ink tabular-nums">{time}</span>
                      <span className="text-muted">{rest.join(" – ")}</span>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Steps ---------- */
function Steps({ title, items, tone = "white", actions }: Extract<Block, { type: "steps" }>) {
  return (
    <section className={`section ${toneClass[tone]}`}>
      <div className="wrap">
        <SectionTitle title={title} />
        <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((s, i) => (
            <li key={s} className="reveal border-t border-sand-2 pt-6">
              <span className="text-[2.75rem] leading-none font-normal text-bronze tabular-nums" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-4 text-ink">{s}</p>
            </li>
          ))}
        </ol>
        <Actions actions={actions} className="mt-12" />
      </div>
    </section>
  );
}

/* ---------- Stats ---------- */
function Stats({ items, tone = "ink" }: Extract<Block, { type: "stats" }>) {
  const dark = isDark(tone);
  return (
    <section className={toneClass[tone]}>
      <dl className={`wrap grid grid-cols-2 py-14 md:grid-cols-3 md:py-16 lg:grid-cols-6 [&>div]:border-l [&>div]:px-5 [&>div]:py-3 ${dark ? "[&>div]:border-white/10" : "[&>div]:border-sand-2"}`}>
        {items.map((s) => (
          <div key={s.label} className="reveal flex flex-col-reverse justify-end">
            <dt className={`mt-2 text-[0.75rem] font-semibold tracking-[0.18em] uppercase ${dark ? "text-white/60" : "text-muted"}`}>{s.label}</dt>
            <dd className={`text-[2.75rem] leading-none font-normal tabular-nums ${dark ? "text-champagne" : "text-ink"}`}>{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ---------- Quotes: equal-height cards ---------- */
function Quotes({ title, items, tone = "mist" }: Extract<Block, { type: "quotes" }>) {
  const cols = items.length >= 4 ? "lg:grid-cols-4" : items.length === 3 ? "lg:grid-cols-3" : "";
  return (
    <section className={`section grain ${toneClass[tone]}`}>
      <div className="wrap">
        <SectionTitle title={title} center />
        <ul className={`grid gap-6 md:grid-cols-2 ${cols}`}>
          {items.map((q) => (
            <li key={q.title} className="reveal flex flex-col bg-ivory p-8">
              <span className="block text-[3.5rem] leading-[0.7] font-normal text-champagne-deep" aria-hidden>
                &ldquo;
              </span>
              <h3 className="mt-4 text-[1.25rem] leading-snug text-ink md:min-h-[2lh]">{q.title}</h3>
              <p className="mt-3 mb-6 text-[0.9375rem] text-muted">{q.text}</p>
              <p className="mt-auto flex items-center gap-3 border-t border-sand-2 pt-5 text-[0.75rem] font-semibold tracking-[0.2em] text-bronze uppercase">
                <span aria-label="5 out of 5 stars">★★★★★</span>
                {q.source && <span className="text-muted">{q.source}</span>}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Gallery: editorial mosaic ---------- */
function Gallery({ title, images }: Extract<Block, { type: "gallery" }>) {
  return (
    <section className="section">
      <div className="wrap">
        {title && <SectionTitle title={title} />}
        {/* Rows always fill the full width: every photo grows, so the last row never leaves a hole */}
        <div className="flex flex-wrap gap-3 md:gap-4">
          {images.map((img, i) => (
            <div
              key={img.src}
              className={`reveal relative h-44 grow overflow-hidden md:h-64 ${i % 5 === 0 ? "basis-full sm:basis-[45%]" : "basis-[40%] sm:basis-[22%]"}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes={i % 5 === 0 ? "(min-width: 640px) 50vw, 100vw" : "(min-width: 640px) 30vw, 50vw"}
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA band ---------- */
export function Cta({ title, text, image, actions }: Extract<Block, { type: "cta" }>) {
  return (
    <section className="relative isolate overflow-hidden text-white">
      <Image src={image.src} alt={image.alt} fill sizes="100vw" className="-z-10 object-cover" />
      <span className="absolute inset-0 -z-10 bg-night/65" aria-hidden />
      <div className="wrap reveal flex flex-col items-center py-20 text-center md:py-32">
        <SunMark className="size-12 text-champagne md:size-14" />
        <h2 className="mt-6 max-w-3xl text-[1.875rem] leading-[1.15] sm:text-[2.25rem] md:text-[3.5rem]">{title}</h2>
        {text && <p className="mt-5 max-w-xl text-[1.0625rem] text-white/80">{text}</p>}
        <Actions actions={actions} className="mt-10 justify-center" />
      </div>
    </section>
  );
}

/* ---------- Prose (legal pages): sticky contents beside the text ---------- */
const anchor = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function Prose({ sections, note }: Extract<Block, { type: "prose" }>) {
  const headings = sections.map((s) => s.heading).filter((h): h is string => Boolean(h));
  const withNav = headings.length > 1;
  return (
    <section className="section">
      <div className={`wrap grid gap-12 ${withNav ? "lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-20" : ""}`}>
        {withNav && (
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-28 border-l border-sand-2 pl-6">
              <p className="text-[0.75rem] font-semibold tracking-[0.22em] text-bronze uppercase">On this page</p>
              <ol className="mt-5 space-y-3 text-[0.9375rem]">
                {headings.map((h) => (
                  <li key={h}>
                    <a href={`#${anchor(h)}`} className="text-muted transition-colors hover:text-bronze">{h}</a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
        )}
        <div className={`max-w-3xl ${withNav ? "" : "mx-auto"}`}>
          {sections.map((s, i) => (
            <div key={i} id={s.heading ? anchor(s.heading) : undefined} className="mb-12 scroll-mt-28 last:mb-0">
              {s.heading && <h2 className="mb-4 text-[1.75rem] text-ink">{s.heading}</h2>}
              {s.paragraphs?.map((p) => (
                <p key={p} className="mb-4">{p}</p>
              ))}
              {s.bullets && (
                <ul className="space-y-2.5">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <Diamond />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          {note && <p className="mt-12 border-t border-sand-2 pt-6 text-sm text-muted">{note}</p>}
        </div>
      </div>
    </section>
  );
}

/* ---------- Awards ---------- */
export function Awards() {
  // Heights are tuned per logo so a square badge and two wide wordmarks carry the same visual weight.
  const logos = [
    { src: "/images/ng.webp", alt: "National Geographic Traveler", w: 300, h: 120, cls: "h-9 md:h-14" },
    { src: "/images/logo.webp", alt: "Luxury Group", w: 180, h: 180, cls: "h-12 md:h-[4.5rem]" },
    { src: "/images/conde-nast.webp", alt: "Condé Nast Traveler", w: 300, h: 110, cls: "h-8 md:h-12" },
  ];
  return (
    <section className="section grain bg-sand">
      <div className="wrap">
        <div className="reveal mx-auto mb-10 max-w-2xl text-center md:mb-12">
          <Ornament center />
          <h2 className="text-[2rem] leading-[1.15] text-ink sm:text-[2.5rem] md:text-[3rem]">Awards &amp; mentions</h2>
          <p className="mt-5 text-[1.0625rem] text-muted">Featured by leading travel publications and luxury hospitality groups.</p>
        </div>
        <ul className="grid grid-cols-3 gap-3 md:gap-6">
          {logos.map((l) => (
            <li key={l.src} className="reveal flex h-24 items-center justify-center border border-sand-2 bg-ivory px-3 md:h-40 md:px-6">
              <Image src={l.src} alt={l.alt} width={l.w} height={l.h} className={`${l.cls} w-auto max-w-full object-contain opacity-90 mix-blend-multiply grayscale`} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

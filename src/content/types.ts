export type Img = { src: string; alt: string };
export type Action = { label: string; href: string; variant?: "primary" | "light" | "dark" | "outline" };
export type Tone = "white" | "mist" | "ink" | "slate";

export type Tile = {
  title: string;
  image: Img;
  text?: string;
  href?: string;
  bullets?: string[];
};

export type Block =
  | {
      type: "split";
      title: string;
      text?: string[];
      bullets?: string[];
      image: Img;
      flip?: boolean;
      tone?: Tone;
      actions?: Action[];
      facts?: { value: string; label: string }[];
    }
  | {
      type: "tiles";
      title?: string;
      intro?: string;
      items: Tile[];
      cols?: 2 | 3 | 4;
      tone?: Tone;
      style?: "overlay" | "caption";
    }
  | {
      type: "people";
      title?: string;
      items: { name: string; role: string; bio: string; image?: Img }[];
    }
  | {
      type: "venues";
      title?: string;
      intro?: string;
      items: { name: string; image: Img; specs: string[]; uses?: string; href?: string }[];
      tone?: Tone;
    }
  | {
      type: "priceList";
      title?: string;
      intro?: string;
      items: { name: string; duration?: string; price: string; text: string }[];
      tone?: Tone;
    }
  | {
      type: "pricing";
      title: string;
      intro?: string;
      plans: { name: string; price?: string; note?: string; perks: string[]; action: Action }[];
      tone?: Tone;
    }
  | {
      type: "schedule";
      title: string;
      days: { day: string; items: string[] }[];
      tone?: Tone;
    }
  | {
      type: "steps";
      title: string;
      items: string[];
      tone?: Tone;
      actions?: Action[];
    }
  | {
      type: "stats";
      items: { value: string; label: string }[];
      tone?: Tone;
    }
  | {
      type: "quotes";
      title: string;
      items: { title: string; text: string; source?: string }[];
      tone?: Tone;
    }
  | {
      type: "gallery";
      title?: string;
      images: Img[];
    }
  | {
      type: "cta";
      title: string;
      text?: string;
      image: Img;
      actions: Action[];
    }
  | {
      type: "prose";
      sections: { heading?: string; paragraphs?: string[]; bullets?: string[] }[];
      note?: string;
    }
  | { type: "contact" }
  | { type: "awards" };

export type Page = {
  slug: string;
  title: string;
  description: string;
  /* compact: a short text header with no photo, for utility, menu and legal pages */
  hero: { title: string; subtitle?: string; actions?: Action[] } & ({ image: Img; compact?: false } | { image?: Img; compact: true });
  blocks: Block[];
};

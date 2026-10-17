export type NavLink = { label: string; href: string };
export type NavItem = NavLink & { children?: NavLink[] };

export const links = {
  bookSpa: "https://themansionbali.reserveonline.id/book/399/activities?category=374",
  rooms: "https://themansionbali.com/accommodation/",
  retreatInquiry: "https://www.jotform.com/info_info215/retreat-inquiry-form",
  plumeriaWhatsapp: "https://wa.me/6288987000988",
  reikiWhatsapp: "https://wa.me/6282146478030",
  acroYoga: "https://www.acroyoga.org/bali-tt",
  aerialSilks: "https://silksubud.com/",
  facebook: "https://www.facebook.com/mansionwellness/",
  instagram: "https://www.instagram.com/mansionwellness/",
  map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3945.9485529631124!2d115.24295861403351!3d-8.504376493885836!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd23d173c9b8ac5%3A0xfd43055e4cf6bcd2!2sMansion+Wellness!5e0!3m2!1sen!2sid!4v1556423319591!5m2!1sen!2sid",
  directions: "https://maps.google.com/?q=Mansion+Wellness+Penestanan+Ubud",
};

export const contact = {
  address: "Jl. Penestanan, Sayan, Ubud, Kabupaten Gianyar, Bali 80571",
  addressLines: ["Jl. Penestanan, Sayan, Ubud,", "Kabupaten Gianyar,", "Bali 80571"],
  phone: "+62-361-972616",
  phoneHref: "tel:+62361972616",
  mobile: "+62 889 626 7466",
  mobileNote: "+62889MANSION",
  mobileHref: "tel:+628896267466",
  whatsapp: "+62 812 3700 5559",
  whatsappHref: "https://wa.me/6281237005559",
  email: "info@mansionwellness.com",
};

export const nav: NavItem[] = [
  {
    label: "The Centre",
    href: "/the-centre",
    children: [
      { label: "Philosophy", href: "/the-centre" },
      { label: "Practitioners", href: "/practitioners" },
    ],
  },
  { label: "Plumeria Restaurant", href: "/plumeria-restaurant" },
  {
    label: "Experiences",
    href: "/experiences",
    children: [
      { label: "Heaven & Earth Spa", href: "/heaven-earth-spa" },
      { label: "Holistic Experiences", href: "/holistic" },
      { label: "Crystal Blue Pool", href: "/crystal-blue-pool" },
      { label: "Classes", href: "/classes" },
      { label: "Access Bars®", href: "/accessbars" },
      { label: "Reiki Practitioner Training", href: "/reiki" },
      { label: "AcroYoga Teacher Training", href: links.acroYoga },
      { label: "Aerial Silks Classes", href: links.aerialSilks },
    ],
  },
  {
    label: "Retreats",
    href: "/retreats",
    children: [
      { label: "Return to Balance", href: "/return-to-balance" },
      { label: "Return to Sacredness", href: "/return-to-sacredness" },
    ],
  },
  {
    label: "Sayan Aesthetic",
    href: "/sayan-aesthetic",
    children: [
      { label: "Dental", href: "/dental" },
      { label: "Aesthetic", href: "/aesthetic" },
    ],
  },
  {
    label: "Venues",
    href: "/venues",
    children: [
      { label: "Ballrooms & Indoor Halls", href: "/ballrooms" },
      { label: "Shalas / Open-Air Venues", href: "/shalas" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "The Centre", href: "/the-centre" },
      { label: "Experiences", href: "/experiences" },
      { label: "Host Your Retreat", href: "/venues" },
      { label: "Membership", href: "/membership" },
      { label: "Practitioners", href: "/practitioners" },
    ],
  },
  {
    title: "Experiences",
    links: [
      { label: "Holistic Treatments", href: "/holistic" },
      { label: "Classes", href: "/classes" },
      { label: "Heaven & Earth Spa", href: "/heaven-earth-spa" },
      { label: "Dental & Medical Spa", href: "/sayan-aesthetic" },
      { label: "Plumeria Restaurant", href: "/plumeria-restaurant" },
      { label: "Crystal Blue Pool", href: "/crystal-blue-pool" },
    ],
  },
];

export const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);

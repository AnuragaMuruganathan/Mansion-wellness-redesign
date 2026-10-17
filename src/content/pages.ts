import { links } from "./site";
import type { Img, Page } from "./types";

const img = (file: string, alt: string): Img => ({ src: `/images/${file}`, alt });

const bookSpa = { label: "Book spa treatment", href: links.bookSpa };
const enquire = { label: "Request availability", href: links.retreatInquiry };

export const pages: Page[] = [
  /* ------------------------------ The Centre ------------------------------ */
  {
    slug: "the-centre",
    title: "The Centre",
    description: "A whole health and holistic space in Ubud, Bali, built around the art of healing through the five elements.",
    hero: {
      title: "The Centre",
      subtitle: "A whole health and holistic space to escape the intensity of life, for a complete inner and outer transformation.",
      image: img("mansion-wellness-home-1.webp", "Garden and pools at the Mansion Wellness Centre"),
    },
    blocks: [
      {
        type: "split",
        title: "The Art of Healing through the five elements",
        text: [
          "We nurture body, mind, spirit and heart, so every guest leaves inspired, ignited and empowered to live a healthy, happy life.",
          "A team of certified practitioners, yoga teachers, doctors, dentists and therapists runs a balanced programme of activities, therapies and treatments.",
        ],
        image: img("untitled-design-2-1.webp", "Healing session at Mansion Wellness"),
        actions: [{ label: "Meet our practitioners", href: "/practitioners", variant: "dark" }],
      },
      {
        type: "tiles",
        title: "Five elements, one experience",
        tone: "mist",
        style: "caption",
        cols: 3,
        items: [
          { title: "Water", image: img("water-element-bali-ubud-health-retreat.webp", "Crystal pool, water element"), bullets: ["Crystal Pool 432Hz", "Ice bath", "Cleansing treatments", "Injections & infusions"] },
          { title: "Air", image: img("air-bali-ubud-health-retreat.webp", "Breathwork, air element"), bullets: ["Breathwork", "Art exhibitions", "Ozone treatments"] },
          { title: "Wood", image: img("wood-bali-ubud-health-retreat.webp", "Yoga, wood element"), bullets: ["Yoga", "Fitness classes", "Osteopathy", "Gym & fitness centre"] },
          { title: "Earth", image: img("earth-element-bali-ubud-health-retreat.webp", "Healing food, earth element"), bullets: ["Healing food & nutrition", "Body scrubs", "Ayurveda"] },
          { title: "Fire", image: img("fire-bali-ubud-health-retreat.webp", "Fire ceremony, fire element"), bullets: ["Dance classes", "Fire ceremonies", "Music & sound"] },
        ],
      },
      {
        type: "split",
        title: "State-of-the-art facilities",
        text: ["An art-filled boutique resort for a personal reset, or for hosting your yoga retreat, mastermind or teacher training."],
        image: img("mansion-wellness-aerial-arts-fly-shala.webp", "Aerial arts in the Fly Shala"),
        flip: true,
        tone: "ink",
        facts: [
          { value: "6", label: "Pools" },
          { value: "10+", label: "Open-air shalas" },
          { value: "10", label: "Indoor venues" },
          { value: "1", label: "Rooftop jacuzzi" },
        ],
        actions: [{ label: "Explore venues", href: "/venues" }],
      },
    ],
  },

  /* ----------------------------- Practitioners ---------------------------- */
  {
    slug: "practitioners",
    title: "Practitioners",
    description: "Meet the holistic practitioners, therapists and doctors of Mansion Wellness Centre, Ubud.",
    hero: {
      title: "Our Practitioners",
      subtitle: "Certified healers, therapists and doctors, all under one roof.",
      image: img("bali-nature-retreat-luxury-magical-health-wellness-mansion-1.webp", "Lantern-lit garden at the Mansion Wellness Centre"),
    },
    blocks: [
      {
        type: "people",
        title: "Meet the team",
        items: [
          { name: "Savitri Devi", role: "Reiki & chakra healing", bio: "Holistic health practitioner, life coach and Reiki Master Teacher, trained in Toronto.", image: img("savitri-talahatu.webp", "Savitri Devi") },
          { name: "Frederique Nault", role: "Naturopathy", bio: "Licensed naturopath and herbalist with over 40 years of practice. Speaks French, English and Indonesian.", image: img("frederique-nault-naturopathy-mansion-wellness-bali-ubud-web.webp", "Frederique Nault") },
          { name: "Pablo Castro", role: "Breathwork", bio: "Certified breathwork practitioner and teacher (Alchemy of Breath), with a gentle approach to transformation.", image: img("pablo-castro-wellness-ubud-bali-health.webp", "Pablo Castro") },
          { name: "Justin Robertshaw", role: "Ayurveda", bio: "Ayurvedic Lifestyle Consultant (American Institute of Vedic Studies) with Panchakarma clinic experience.", image: img("justin-practitioner-holistic-treatment-ayurveda-bali-web.webp", "Justin Robertshaw") },
          { name: "Gary Nemmers", role: "Sound healing", bio: "Sound healing sessions to relax the nervous system and restore balance." },
          { name: "Alexandre Tsuk", role: "Breathing & cold", bio: "Trained with Wim Hof in Poland. Founder of BGreener and RefillMyBottle.", image: img("alex-web.webp", "Alexandre Tsuk") },
          { name: "Raden Andre", role: "Spiritual healing", bio: "Healing since age 15 through sound, mantras, guided meditation and purification.", image: img("raden-spiritual-healer-bali-ubud-mansion-wellness.webp", "Raden Andre") },
          { name: "Petra Haluskova", role: "Holistic life coach", bio: "Best-selling author and international speaker who helps you up-level your life.", image: img("petra-ubud-detox-health-retreat-mansion.webp", "Petra Haluskova") },
          { name: "Rachel Ellery", role: "Osteopathy", bio: "UK-trained osteopath practising since 2000, teaching anatomy to yoga teachers worldwide.", image: img("rachel-practitioner-osteopathy-bali-ubud-mansion-wellness-web.webp", "Rachel Ellery") },
          { name: "Dr. Henrietta Rahayu", role: "Aesthetic dental", bio: "Specialist endodontist trained in CEREC® crowns, veneers and inlays.", image: img("henrietta.webp", "Dr. Henrietta Rahayu") },
          { name: "Dr. Diana Wardhana", role: "Aesthetic dental", bio: "Specialist endodontist trained in CEREC® porcelain restorations.", image: img("diana.webp", "Dr. Diana Wardhana") },
          { name: "Dr. Anthony Wicak", role: "Aesthetic medicine", bio: "Body contouring, injectables, skin, acne, scar and hair regrowth treatments.", image: img("dr-wicak.webp", "Dr. Anthony Wicak") },
        ],
      },
      {
        type: "cta",
        title: "Book a session with our practitioners",
        image: img("mansion-wellness-holsitic-treatments.webp", "Holistic treatment room"),
        actions: [bookSpa, { label: "Contact us", href: "/contact", variant: "light" }],
      },
    ],
  },

  /* ------------------------------- Plumeria ------------------------------- */
  {
    slug: "plumeria-restaurant",
    title: "Plumeria Restaurant",
    description: "Plant-based and pescatarian artisan cuisine by the crystal pool at The Mansion, Ubud.",
    hero: {
      title: "Plumeria Restaurant",
      subtitle: "Artisan plant-based and pescatarian cuisine, served by the crystal pool.",
      image: img("restaurant-hero-03.webp", "Plumeria Restaurant dining room"),
      actions: [{ label: "Make a reservation", href: links.plumeriaWhatsapp }],
    },
    blocks: [
      {
        type: "split",
        title: "Welcome to Plumeria",
        text: [
          "Named after our sacred Plumeria tree, a symbol of rebirth that blooms in rain or shine.",
          "A strict no-chemicals, no-additives kitchen, cooking with fresh local produce, much of it from our own organic and aquaponic farm.",
        ],
        bullets: ["Vegetarian", "Pescatarian", "Gluten-free", "Rooftop terrace"],
        image: img("plumeria-at-dusk.webp", "Plumeria Restaurant at dusk"),
        facts: [
          { value: "9am – 11pm", label: "Open every day" },
          { value: "Poolside", label: "Crystal pool dining" },
        ],
        actions: [{ label: "Reserve on WhatsApp", href: links.plumeriaWhatsapp }],
      },
      {
        type: "gallery",
        images: [
          img("plumeria-45.webp", "Plumeria dining room"),
          img("food-plumeria01-scaled.webp", "Plated dish at Plumeria"),
          img("food-plumeria24-scaled.webp", "Healthy dish at Plumeria"),
          img("plumeria-39.webp", "Plumeria interior"),
          img("food-plumeria06-scaled.webp", "Fresh dish at Plumeria"),
          img("plumeria-60.webp", "Plumeria terrace"),
          img("78715726-515373312409372-7757073766823231488-o.webp", "Plumeria Restaurant"),
          img("plumeria.webp", "Plumeria Restaurant interior"),
        ],
      },
      {
        type: "quotes",
        title: "What guests say",
        items: [
          { title: "Excellent plant-based food", text: "Plant-based canapés, each more delicious than the last. Service on point. Never disappoints.", source: "Tripadvisor" },
          { title: "Delicious food", text: "Dinner on the rooftop, then a soak in the jacuzzi. Great food and a beautiful setting.", source: "Tripadvisor" },
          { title: "Superb plant-based menu", text: "We're not vegetarian, but the menu was so inspiring we had to try it. Not disappointed.", source: "Tripadvisor" },
          { title: "Great restaurant!", text: "Beautiful restaurant, tasty fish dinners, lovely presentation and lovely staff.", source: "Tripadvisor" },
        ],
      },
    ],
  },

  /* ------------------------------ Experiences ----------------------------- */
  {
    slug: "experiences",
    title: "Experiences",
    description: "Spa, crystal pool, holistic treatments, classes, aesthetic clinic and healthy dining at Mansion Wellness, Ubud.",
    hero: {
      title: "Experiences",
      subtitle: "Delight your senses and relax into your true essence.",
      image: img("mansion-wellness-bali-experiences.webp", "Pool and gardens at Mansion Wellness"),
    },
    blocks: [
      {
        type: "tiles",
        cols: 3,
        items: [
          { title: "Heaven & Earth Spa", text: "A world-class spa fit for royalty.", image: img("bali-ubud-luxury-spa.webp", "Heaven & Earth Spa"), href: "/heaven-earth-spa" },
          { title: "Crystal Blue Pool", text: "432Hz pool, ice bath, steam and IV.", image: img("crystal-1-1.webp", "Crystal Blue Pool"), href: "/crystal-blue-pool" },
          { title: "Holistic Treatments", text: "Deep healing with expert practitioners.", image: img("holistic-treatments.webp", "Holistic massage treatment"), href: "/holistic" },
          { title: "Sayan Aesthetic Clinic", text: "Aesthetic and dental care, done well.", image: img("medical-and-dental-spa-mansion-wellness-centre-bali.webp", "Smiling woman, aesthetic clinic"), href: "/sayan-aesthetic" },
          { title: "Classes", text: "Weekly classes and workshops.", image: img("movement.webp", "Movement class"), href: "/classes" },
          { title: "Plumeria Restaurant", text: "Healthy cuisine in a stunning setting.", image: img("plumeria-1.webp", "Plumeria Restaurant"), href: "/plumeria-restaurant" },
        ],
      },
      {
        type: "tiles",
        cols: 4,
        tone: "ink",
        items: [
          { title: "Access Bars®", image: img("t440x300.webp", "Access Bars session"), href: "/accessbars" },
          { title: "Reiki Training", image: img("craniosacral.webp", "Hands-on energy healing"), href: "/reiki" },
          { title: "AcroYoga Teacher Training", image: img("ytt.webp", "Yoga teacher training circle"), href: links.acroYoga },
          { title: "Aerial Silks", image: img("aerial-yoga-retreat-ubud-bali-circus-mansion.webp", "Aerial silks class"), href: links.aerialSilks },
        ],
      },
    ],
  },

  /* --------------------------- Heaven & Earth Spa -------------------------- */
  {
    slug: "heaven-earth-spa",
    title: "Heaven & Earth Spa",
    description: "Relaxing, youthening and energising spa treatments at Heaven & Earth Spa, Mansion Wellness, Ubud.",
    hero: {
      title: "Heaven & Earth Spa",
      subtitle: "Deeply relaxing, youthening and energising treatments.",
      image: img("mansion-wellness-holsitic-treatments.webp", "Heaven & Earth Spa"),
      actions: [bookSpa],
    },
    blocks: [
      {
        type: "split",
        title: "A haven for total rejuvenation",
        text: ["Our world-class spa is fit for royalty and designed for luxurious nourishment, led by our best therapists."],
        bullets: ["Massage", "Body scrubs", "Flower baths", "Aromatherapy steam"],
        image: img("heaven-earth-spa-1.webp", "Flower bath at Heaven & Earth Spa"),
        actions: [{ label: "Holistic treatments", href: "/holistic", variant: "outline" }],
      },
      {
        type: "tiles",
        cols: 3,
        tone: "mist",
        items: [
          { title: "Holistic Treatments", text: "Ayurveda, osteopathy, sound healing and more.", image: img("holistic-treatments.webp", "Holistic massage treatment"), href: "/holistic" },
          { title: "Crystal Blue Pool", text: "Infrared sauna, jacuzzi and steam.", image: img("crystal-blue-pool-mansion-wellness-centre-bali-1.webp", "Crystal Blue Pool"), href: "/crystal-blue-pool" },
          { title: "Membership & Day Pass", text: "Save 20% on spa treatments.", image: img("bali-nature-retreat-luxury-magical-health-wellness-mansion-1.webp", "Resort gardens"), href: "/membership" },
        ],
      },
    ],
  },

  /* ------------------------------- Holistic ------------------------------- */
  {
    slug: "holistic",
    title: "Whole Health & Holistic Experiences",
    description: "Ayurveda, breathwork, naturopathy, osteopathy, sound healing, detox and more at Mansion Wellness, Ubud.",
    hero: {
      title: "Whole Health & Holistic Experiences",
      subtitle: "Mental, physical and spiritual clarity, guided by expert practitioners.",
      image: img("buddha-flowers.webp", "Stone Buddha hands holding flower petals"),
      actions: [bookSpa],
    },
    blocks: [
      {
        type: "tiles",
        cols: 4,
        items: [
          { title: "Yoga Teacher Training", image: img("ytt.webp", "Yoga teacher training"), href: links.acroYoga },
          { title: "Access Bars®", image: img("t440x300.webp", "Access Bars"), href: "/accessbars" },
          { title: "Breathing Cold", image: img("breathing-cold-ice-bath-holistic-ubud-mansion-wellness.webp", "Ice bath breathing") },
          { title: "Breathwork", image: img("breathwork.webp", "Breathwork session") },
          { title: "Immune Boosters", image: img("14559758392205myers-cocktail-what-is-it.webp", "Vitamin infusion") },
          { title: "Ayurveda", image: img("ayurveda.webp", "Ayurveda treatment") },
          { title: "Osteopathy", image: img("osteopathy-1.webp", "Osteopathy treatment") },
          { title: "Raindrop Therapy", image: img("naturopathy-1.webp", "Raindrop therapy") },
          { title: "Colon Hydrotherapy", image: img("woman-forming-heart-shape-belly-9904421.webp", "Gut health") },
          { title: "Wataflow Aquatic Bodywork", image: img("crystal-1-1.webp", "Aquatic bodywork in the crystal pool") },
          { title: "Alfa Thermodiagnostics", image: img("whole-body-screening.webp", "Whole body screening") },
          { title: "Functional Medicine", image: img("functional-medicine-health-retreat-bali-ubud-mansion.webp", "Functional medicine") },
          { title: "Naturopathy", image: img("frederique-nault-naturopathy-mansion-wellness-bali-ubud-web.webp", "Naturopathy consultation") },
          { title: "Iridology", image: img("iridology-1.webp", "Iridology") },
          { title: "Anti Ageing", image: img("medical-and-dental-spa-mansion-wellness-centre-bali.webp", "Anti-ageing treatment") },
          { title: "Cleansing & Detox", image: img("detox-1.webp", "Detox") },
          { title: "Craniosacral", image: img("craniosacral.webp", "Craniosacral therapy") },
          { title: "Coaching", image: img("mansion-ubud-entrepreneurship-bali-women-sisterhood.webp", "Coaching circle") },
          { title: "Nutrition & Herbal", image: img("nutrition-1.webp", "Nutrition and herbs") },
          { title: "Sound Healing", image: img("sound-healing-bali-ubud-wellness-retreat-mansion.webp", "Sound healing") },
        ],
      },
      {
        type: "cta",
        title: "Not sure where to start?",
        text: "Tell us how you feel and we'll match you with the right practitioner.",
        image: img("raden-spiritual-healer-bali-ubud-mansion-wellness.webp", "Healer Raden Andre by the river"),
        actions: [{ label: "Contact us", href: "/contact" }, { label: "Meet practitioners", href: "/practitioners", variant: "light" }],
      },
    ],
  },

  /* --------------------------- Crystal Blue Pool -------------------------- */
  {
    slug: "crystal-blue-pool",
    title: "Crystal Blue Pool",
    description: "Ozone-cleaned crystal pool vortexed at 432Hz, with infrared sauna, hot & cold jacuzzi and steam at Mansion Wellness.",
    hero: {
      title: "Crystal Blue Pool",
      subtitle: "Melt into crystal healing waters.",
      image: img("mansion-wellness-centre-crystal-pool.webp", "Crystal Blue Pool"),
      actions: [{ label: "Become a member", href: "/membership" }],
    },
    blocks: [
      {
        type: "split",
        title: "Water that revives your whole self",
        text: ["Filtered by crystal blue structure units, cleaned with ozone and vortexed at 432Hz, the frequency of the heart."],
        bullets: ["Healthier skin & hair", "Natural high-energy water", "No harsh chemicals", "Whole body & mind healing"],
        image: img("crystal-blue-pool-mansion-wellness-centre-bali-1.webp", "Aerial view of the Crystal Blue Pool"),
        actions: [{ label: "Get a day pass", href: "/membership" }],
      },
      {
        type: "tiles",
        title: "Members also enjoy",
        tone: "mist",
        style: "caption",
        cols: 3,
        items: [
          { title: "Infrared Sauna", text: "Heat from the inside out. Better sleep, detox, circulation and stress relief.", image: img("infrared-sauna-1.webp", "Infrared sauna") },
          { title: "Hot & Cold Jacuzzi", text: "Structured, ionised water using vortex and scalar energy.", image: img("jacuzzi-1.webp", "Hot and cold jacuzzi") },
          { title: "Steam & Sauna", text: "Open your pores, clear your lungs and look out over the pond.", image: img("steam-and-sauna-1.webp", "Steam room") },
        ],
      },
    ],
  },

  /* -------------------------------- Classes ------------------------------- */
  {
    slug: "classes",
    title: "Classes",
    description: "Aerial arts, dance, yoga, martial arts, fitness, entrepreneurship and community events at Mansion Wellness, Ubud.",
    hero: {
      title: "Classes",
      subtitle: "Strengthen your body and connect with a vibrant community.",
      image: img("mansion-wellness-aerial-arts-fly-shala.webp", "Aerial hoop in the bamboo Fly Shala"),
      actions: [{ label: "Class passes", href: "/membership" }],
    },
    blocks: [
      {
        type: "tiles",
        cols: 3,
        items: [
          { title: "Aerial Arts", image: img("aerial-yoga-retreat-ubud-bali-circus-mansion.webp", "Aerial arts"), href: links.aerialSilks },
          { title: "Dance + Yoga", image: img("yoga-class-ubud-bali-mansion-retreat.webp", "Yoga class") },
          { title: "Transformation", image: img("vinyasa-flow-1.webp", "Vinyasa flow") },
          { title: "Martial Arts + Fitness", image: img("martial-arts-studio-ubud-bali-wellness-retreat-mansion-web.webp", "Martial arts studio") },
          { title: "Entrepreneurship", image: img("mansion-ubud-entrepreneurship-bali-women-sisterhood.webp", "Women's entrepreneurship circle") },
          { title: "Community Events", image: img("farmers-market-craft-art-local-ubud-bali-wellness-retreat-mansion-crop.webp", "Farmers market") },
        ],
      },
      {
        type: "cta",
        title: "Drop in for a class",
        text: "From IDR 130K per class, or save with a class pass.",
        image: img("aerial-silks-wide-ubud-mansion-bali.webp", "Aerial silks"),
        actions: [{ label: "See class passes", href: "/membership" }],
      },
    ],
  },

  /* ------------------------------ Access Bars ----------------------------- */
  {
    slug: "accessbars",
    title: "Access Bars®",
    description: "Access Bars® therapy at Mansion Wellness, Ubud: release limitations and shift your energy.",
    hero: {
      title: "Access Bars®",
      subtitle: "Relax, receive, release negativity and shift your energy.",
      image: img("ubud-bali-beautiful-pool-spa-wellness-1-1.webp", "Spa pool in the gardens"),
    },
    blocks: [
      {
        type: "split",
        title: "Clear the clutter of the mind",
        text: [
          "A gentle touch on 32 points of the head releases stored thoughts, beliefs and emotions that stop you feeling joy and ease.",
          "Make space for fresh, positive energy and wellbeing.",
        ],
        bullets: ["Releases limitations", "Calms the mind", "Eases aches & pains", "Deep relaxation"],
        image: img("t440x300.webp", "Access Bars session"),
        actions: [bookSpa, { label: "Ask a question", href: "/contact", variant: "outline" }],
      },
    ],
  },

  /* --------------------------------- Reiki -------------------------------- */
  {
    slug: "reiki",
    title: "Reiki Practitioner Training",
    description: "Monthly Reiki 1 & 2 practitioner trainings with Reiki Master Teacher Savitri Devi at Mansion Wellness, Ubud.",
    hero: {
      title: "Reiki Practitioner Training",
      subtitle: "Monthly Reiki 1 & 2 trainings with Reiki Master Teacher Savitri Devi.",
      image: img("maharaja-mansion-meditation-retreat-bali-ubud.webp", "Maharaja meditation hall"),
    },
    blocks: [
      {
        type: "split",
        title: "Learn to heal with your hands",
        text: ["Two-day Reiki 1 & 2 trainings run every month. Learn to channel life-force energy for yourself and others."],
        bullets: ["Reiki level 1 & 2", "Two-day format", "Monthly dates", "Certified teacher"],
        image: img("craniosacral.webp", "Hands-on energy healing"),
        actions: [{ label: "Reserve on WhatsApp", href: links.reikiWhatsapp }],
      },
      {
        type: "split",
        title: "Your teacher, Savitri Devi",
        text: ["Born in Bali and trained in Toronto, Savitri is a holistic health practitioner, life coach, doula and Reiki Master Teacher."],
        image: img("savitri-talahatu.webp", "Savitri Devi"),
        flip: true,
        tone: "mist",
        actions: [{ label: "All practitioners", href: "/practitioners", variant: "dark" }],
      },
    ],
  },

  /* ------------------------------- Retreats ------------------------------- */
  {
    slug: "retreats",
    title: "Retreats",
    description: "Ayurveda, yoga and self-healing retreats in Ubud: Return to Balance and Return to Sacredness.",
    hero: {
      title: "Retreats",
      subtitle: "A few days away to reset body, mind and spirit.",
      image: img("untitled-design-2-1.webp", "Pools and bamboo shalas at dusk"),
    },
    blocks: [
      {
        type: "split",
        title: "Return to Balance",
        text: ["An Ayurveda retreat to return to your natural rhythm. Learn simple tools to decompress, relax the body and calm the mind."],
        facts: [
          { value: "4D / 3N", label: "Duration" },
          { value: "Ayurveda", label: "Focus" },
        ],
        image: img("earth-element-bali-ubud-health-retreat.webp", "Ayurveda retreat"),
        actions: [{ label: "Learn more", href: "/return-to-balance", variant: "dark" }],
      },
      {
        type: "split",
        title: "Return to Sacredness",
        text: ["A yoga and self-healing retreat with Kundalini yoga, Reiki, Balinese massage and a Melukat water purification ceremony."],
        bullets: ["Take charge of your life", "Deepen your practice", "Master self-regulation"],
        image: img("water-element-bali-ubud-health-retreat.webp", "Yoga and self-healing retreat"),
        flip: true,
        tone: "mist",
        actions: [{ label: "See the programme", href: "/return-to-sacredness", variant: "dark" }],
      },
      {
        type: "cta",
        title: "Host your own retreat",
        text: "Shalas, ballrooms, 150 rooms and full support for your group.",
        image: img("bali-nature-resort-retreat-pool-ubud-mansion-1.webp", "Resort pool"),
        actions: [{ label: "Explore venues", href: "/venues" }, { ...enquire, variant: "light" }],
      },
    ],
  },

  {
    slug: "return-to-balance",
    title: "Return to Balance",
    description: "Return to Balance: a 4-day, 3-night Ayurveda retreat in Ubud for a complete reset.",
    hero: {
      title: "Return to Balance",
      subtitle: "4 days, 3 nights. A complete reset.",
      image: img("plumeria-at-dusk.webp", "Bamboo shala above the pool at sunset"),
    },
    blocks: [
      {
        type: "split",
        title: "Come back to your natural rhythm",
        text: [
          "Leave everything behind for a few days. Learn valuable tools to decompress daily, relax the body and calm the mind.",
          "Go home with the renewed vitality that comes from deep relaxation and total balance.",
        ],
        facts: [
          { value: "4D / 3N", label: "Duration" },
          { value: "Custom", label: "Programmes available" },
        ],
        image: img("earth-element-bali-ubud-health-retreat.webp", "Ayurvedic treatment"),
        actions: [
          { label: "Email to book", href: "mailto:kundaliniyogabali@gmail.com" },
          { label: "Watch the video", href: "https://www.youtube.com/watch?v=fg_z9RrKai4", variant: "outline" },
        ],
      },
      {
        type: "schedule",
        title: "The programme",
        days: [
          { day: "Day 1 · Arrival", items: ["3pm – Welcome to The Mansion", "3:30pm – Back & head massage", "4pm – Practice for emotional balance", "5:30pm – Welcome dinner", "7pm – Meditation for deep sleep"] },
          { day: "Day 2 · Yogic lifestyle", items: ["6:30am – Practice for radiant living", "8:30am – Breakfast", "9:30am – Kundalini yoga lifestyle", "12:30pm – Lunch", "2pm – Journaling, swimming, siesta", "2:30pm – Balinese massage", "5:30pm – Dinner", "7pm – Practice to alleviate stress"] },
          { day: "Day 3 · Purification", items: ["6:30am – Practice for intuition", "8:30am – Breakfast", "9:30am – Melukat", "12:30pm – Lunch", "2pm – Foot acupressure & reflexology", "3pm – Stress management workshop", "5:30pm – Dinner", "7pm – Practice for sleep and relaxation"] },
          { day: "Day 4 · Departure", items: ["6:30am – Practice for elevation", "8:30am – Breakfast", "9:30am – Health & wellbeing workshop", "12:30pm – Farewell lunch"] },
        ],
      },
      {
        type: "cta",
        title: "Looking for something deeper?",
        image: img("bali-retreat-aerial-silks-bamboo-yoga-nature-luxury-health-mansionb.webp", "Bamboo yoga shala"),
        actions: [{ label: "Return to Sacredness", href: "/return-to-sacredness" }],
      },
    ],
  },

  {
    slug: "return-to-sacredness",
    title: "Return to Sacredness",
    description: "Return to Sacredness: a 5-day yoga and self-healing retreat in Ubud with Kundalini yoga, Reiki and Balinese ceremony.",
    hero: {
      title: "Return to Sacredness",
      subtitle: "Yoga & self-healing retreat.",
      image: img("bali-retreat-aerial-silks-bamboo-yoga-nature-luxury-health-mansionb.webp", "Bamboo yoga shala"),
    },
    blocks: [
      {
        type: "split",
        title: "Five days to come home to yourself",
        bullets: ["Take charge of your life", "Deepen your practice", "Master tools for self-regulation", "Balinese purification"],
        text: ["Kundalini yoga, meditation, Reiki, massage, rice-field walks and a Melukat water ceremony."],
        image: img("dsc06266.webp", "Yoga class in a bamboo shala"),
        actions: [{ label: "Email to book", href: "mailto:kundaliniyogabali@gmail.com" }],
      },
      {
        type: "schedule",
        title: "The programme",
        days: [
          { day: "Day 1 · Wed", items: ["2pm – Arrival & overview", "3pm – Head & shoulder massage", "4:30pm – Yin-Reiki", "6pm – Dinner"] },
          { day: "Day 2 · Thu", items: ["6am – Meditation", "6:30am – Sayan rice-field walk", "11am – Kundalini yoga", "2pm – Reflexology", "3:30pm – Reiki workshop"] },
          { day: "Day 3 · Fri", items: ["6am – Kundalini yoga", "9am – Melukat water purification", "2pm – Balinese massage", "3:30pm – Hatha yoga workshop"] },
          { day: "Day 4 · Sat", items: ["6am – Meditation", "6:30am – Campuhan ridge walk", "11am – Massage", "2pm – Free time", "3:30pm – Kundalini workshop"] },
          { day: "Day 5 · Sun", items: ["6am – Yoga & meditation", "10am – Altar & mandala", "12pm – Closing & check-out"] },
        ],
      },
    ],
  },

  /* ---------------------------- Sayan Aesthetic --------------------------- */
  {
    slug: "sayan-aesthetic",
    title: "Sayan Aesthetic Clinic",
    description: "Sayan Aesthetic Clinic at Mansion Wellness, Ubud: dental and aesthetic treatments with medical innovation.",
    hero: {
      title: "Sayan Aesthetic Clinic",
      subtitle: "Enhance your radiance with aesthetic and dental care.",
      image: img("bali-luxury-health-retreat-mansion-grand-deluxe-ubud-yoga.webp", "Treatment suite with a flower bath"),
      actions: [{ label: "Book a consultation", href: "/contact" }],
    },
    blocks: [
      {
        type: "tiles",
        cols: 2,
        items: [
          { title: "Dental", text: "Whitening, veneers, CEREC® crowns, implants and more.", image: img("medical-and-dental-spa-mansion-wellness-centre-bali.webp", "Bright smile"), href: "/dental" },
          { title: "Aesthetic", text: "IPL, radiofrequency, fillers, Botox and microdermabrasion.", image: img("t440x300.webp", "Facial treatment"), href: "/aesthetic" },
        ],
      },
      {
        type: "people",
        title: "Your doctors",
        items: [
          { name: "Dr. Henrietta Rahayu", role: "Aesthetic dental", bio: "Specialist endodontist trained in CEREC® crowns, veneers and inlays.", image: img("henrietta.webp", "Dr. Henrietta Rahayu") },
          { name: "Dr. Diana Wardhana", role: "Aesthetic dental", bio: "Specialist endodontist trained in CEREC® porcelain restorations.", image: img("diana.webp", "Dr. Diana Wardhana") },
          { name: "Dr. Anthony Wicak", role: "Aesthetic medicine", bio: "Body contouring, injectables, skin, scar and hair regrowth treatments.", image: img("dr-wicak.webp", "Dr. Anthony Wicak") },
        ],
      },
    ],
  },

  {
    slug: "dental",
    title: "Dental",
    description: "Dental treatments and prices at Sayan Aesthetic Clinic, Ubud: whitening, veneers, CEREC® crowns, implants and more.",
    hero: {
      title: "Dental",
      subtitle: "Modern dentistry with CEREC® and Air-Flow® technology.",
      compact: true,
      actions: [{ label: "Book a consultation", href: "/contact" }],
    },
    blocks: [
      {
        type: "priceList",
        title: "Treatments & prices",
        items: [
          { name: "Teeth whitening", duration: "90–120 min", price: "From Rp 3,800,000", text: "In-clinic Opalescence Boost whitening. Results in about an hour." },
          { name: "Home bleaching", duration: "45 min", price: "From Rp 3,000,000", text: "Custom trays plus an 8-day Opalescence kit." },
          { name: "Teeth cleaning", duration: "30 min", price: "From Rp 600,000", text: "Air-Flow® S1 cleaning, gum check and polish." },
          { name: "Porcelain crown", duration: "4 hrs", price: "From Rp 4,000,000", text: "PFM, e-max or zirconia. Ready in 10–14 days." },
          { name: "Root canal treatment", duration: "1 hr", price: "From Rp 1,300,000", text: "Clean, seal and protect the tooth." },
          { name: "Veneer", duration: "1 hr", price: "Rp 1,500,000 – 5,000,000", text: "Thin tooth-coloured shells for chipped or worn teeth." },
          { name: "CEREC® technology", duration: "1 hr", price: "Rp 4,000,000", text: "Ceramic crown, veneer, inlay or onlay in one session." },
          { name: "Dental bridge", duration: "90–120 min", price: "From Rp 12,000,000", text: "A fixed replacement for missing teeth." },
          { name: "Dental implant", duration: "1 hr", price: "From Rp 15,000,000", text: "Titanium root, indistinguishable from natural teeth." },
          { name: "Removable dentures", price: "After consultation", text: "Complete, partial or overdentures, in acrylic or metal." },
          { name: "Wisdom tooth extraction", duration: "2.5 hrs", price: "From Rp 2,000,000", text: "Safe removal of impacted wisdom teeth." },
          { name: "Filling", duration: "2 hrs", price: "From Rp 500,000", text: "Safe, natural-looking fillings, including amalgam replacement." },
        ],
      },
      {
        type: "cta",
        title: "Looking for aesthetic treatments too?",
        image: img("bali-luxury-health-retreat-mansion-grand-deluxe-ubud-yoga.webp", "Treatment suite with a flower bath"),
        actions: [{ label: "Aesthetic menu", href: "/aesthetic" }],
      },
    ],
  },

  {
    slug: "aesthetic",
    title: "Aesthetic",
    description: "Aesthetic treatments and prices at Sayan Aesthetic Clinic, Ubud: IPL, radiofrequency, fillers, Botox and more.",
    hero: {
      title: "Aesthetic",
      subtitle: "Non-invasive treatments for radiant skin.",
      compact: true,
      actions: [{ label: "Book a consultation", href: "/contact" }],
    },
    blocks: [
      {
        type: "priceList",
        title: "Treatments & prices",
        items: [
          { name: "Skin rejuvenation & IPL hair removal", duration: "30 min", price: "From Rp 750,000", text: "Intense pulsed light for pigmentation, photo-ageing and hair removal." },
          { name: "Beauty LED RF Ablator", duration: "30 min", price: "Rp 1,500,000", text: "Italian radiofrequency that boosts collagen for face and body." },
          { name: "Derma filler", duration: "30 min", price: "From Rp 2,500,000", text: "Adds volume to lips and softens lines and acne scars." },
          { name: "Botox", duration: "20 min", price: "From Rp 100,000", text: "Smooths frown lines. Priced per unit after consultation." },
          { name: "Surgitron mole removal", duration: "30 min", price: "From Rp 400,000", text: "Precise radiosurgery with minimal effect on surrounding skin." },
          { name: "Microdermabrasion", duration: "1 hr", price: "From Rp 500,000", text: "Removes dead skin to reveal younger, healthier skin." },
        ],
      },
      {
        type: "cta",
        title: "Looking for dental care?",
        image: img("medical-and-dental-spa-mansion-wellness-centre-bali.webp", "Bright smile"),
        actions: [{ label: "Dental menu", href: "/dental" }],
      },
    ],
  },

  /* -------------------------------- Venues -------------------------------- */
  {
    slug: "venues",
    title: "Host Your Retreat or Event",
    description: "Host your retreat, workshop, training or event at The Mansion Wellness Centre, Ubud: 20+ venues, 150 rooms, 6 pools.",
    hero: {
      title: "Host your retreat or event",
      subtitle: "Inspiring venues, wellness facilities and a team that handles the logistics, so you can focus on your group.",
      image: img("bali-nature-resort-retreat-pool-ubud-mansion-1.webp", "Resort pool and gardens"),
      actions: [enquire],
    },
    blocks: [
      {
        type: "stats",
        items: [
          { value: "10+", label: "Open-air shalas" },
          { value: "10+", label: "Indoor venues" },
          { value: "5–300", label: "Guests" },
          { value: "150", label: "Rooms" },
          { value: "6", label: "Pools" },
          { value: "4–24h", label: "Booking blocks" },
        ],
      },
      {
        type: "split",
        title: "Your guests will be inspired",
        text: ["A blend of art, nature, sustainability and holistic care in Penestanan, 15 minutes from central Ubud."],
        bullets: ["Crystal Blue Pool 432Hz", "Vitamin & B12 infusions", "Infrared sauna & gym", "Rooftop jacuzzi", "Farmers market", "Signature ceremonies"],
        image: img("bali-nature-luxury-wellness-rooftop-pool-health-mansion-retreats-web.webp", "Rooftop pool"),
      },
      {
        type: "tiles",
        cols: 2,
        items: [
          { title: "Shalas & open-air venues", text: "Bamboo shalas for yoga, dance and aerial arts.", image: img("bali-yoga-retreat-nature-bamboo-luxury-ubud-mansion.webp", "Bamboo yoga shala"), href: "/shalas" },
          { title: "Ballrooms & indoor halls", text: "Ballrooms for 80 to 350, studios and private rooms.", image: img("mount-agung-ballroom-ubud-bali-conference-meeting-venue-retreat.webp", "Agung Ballroom"), href: "/ballrooms" },
        ],
      },
      {
        type: "split",
        title: "Rooms for your group",
        text: ["Over 40 group rooms with bathtubs, in Deluxe or Grand Deluxe, with twin or double beds. Per-person rates include all meals."],
        facts: [
          { value: "150", label: "Rooms in total" },
          { value: "40+", label: "Group rooms" },
        ],
        image: img("bali-luxury-health-retreat-mansion-grand-deluxe-ubud-yoga.webp", "Grand Deluxe room"),
        flip: true,
        tone: "mist",
        actions: [{ label: "Explore the rooms", href: links.rooms, variant: "dark" }],
      },
      {
        type: "split",
        title: "Meals your guests will remember",
        text: ["Buffet or plated, vegetarian-friendly or fully vegetarian. Organic, local and inspired by Balinese recipes. Private dining on request."],
        image: img("plumeria-bali-ubud-healthy-luxury-dining-vegetable-salmon-e1556338127218.webp", "Healthy plated meal"),
      },
      {
        type: "gallery",
        images: [
          img("grotto-pool-mansion-luxury-health-nature-retreat-bali-ubud-wellness-webc.webp", "Grotto pool"),
          img("pool-side-healthy-food-restaurant-vegetarian-ubud-bali-mansion-retreats-webc.webp", "Poolside restaurant"),
          img("ubud-bali-beautiful-pool-spa-wellness-1-1.webp", "Spa pool"),
          img("luxury-health-nature-retreat-pool-mansion-bali-ubud-wellness-webc.webp", "Nature pool"),
          img("bali-ubud-pool-nature-eco-wellness-retreat-hotel-luxury-mansion-web.webp", "Eco pool"),
          img("heaven-earth-garden-mansion-nature-retreat-bali-health-luxury-web.webp", "Heaven & Earth Garden"),
          img("bali-ubud-luxury-spa.webp", "Luxury spa"),
          img("mansion-resort-hotel-spa-ubud-bali-gym-fitness-retreat-health-web.webp", "Gym"),
          img("heaven-and-earth-garden-special-dinner-night-bali-retreat-group-mansion.webp", "Group dinner in the garden"),
          img("bali-nature-retreat-luxury-magical-health-wellness-mansion-1.webp", "Resort gardens"),
        ],
      },
      {
        type: "steps",
        title: "How hosting works",
        tone: "mist",
        items: [
          "Fill out the simple availability request form.",
          "We confirm availability and send an initial quote.",
          "We agree dates, rates, venues and meals.",
          "Sign the contract and pay the deposit.",
          "Design the menu together.",
          "Send the rooming list, tech rider and dietary needs.",
          "Arrive and let our team support your event.",
          "Celebrate!",
        ],
        actions: [enquire],
      },
      {
        type: "cta",
        title: "We handle transport, entertainment and tours",
        text: "Airport transfers, evening entertainment, local teachers and cultural trips. You focus on facilitating.",
        image: img("bali-nature-retreat-luxury-magical-health-wellness-mansion-1.webp", "Lantern-lit garden for an evening event"),
        actions: [enquire],
      },
    ],
  },

  {
    slug: "shalas",
    title: "Shalas & Open-Air Venues",
    description: "Semi open-air bamboo shalas for yoga, dance, aerial arts and meetings at The Mansion, Ubud.",
    hero: {
      title: "Shalas & open-air venues",
      subtitle: "Bamboo and natural spaces for 15 to 130 people, available for half or full days.",
      image: img("bali-chakra-shala-ubud-mansion-yoga-retreat.webp", "Chakra Shala set for yoga"),
      actions: [enquire],
    },
    blocks: [
      {
        type: "venues",
        title: "Our open-air venues",
        tone: "mist",
        items: [
          { name: "Fly Shala", image: img("fly-shala-aerial-ubud-bali-circus-mansion-retreat.webp", "Fly Shala"), specs: ["17 × 8.8 m", "60–100 people", "Aerial rigging"], uses: "Yoga, dance, aerial arts, outdoor meetings." },
          { name: "Royal Shala", image: img("d1fda23d-9c43-43fc-9431-00955d6e67bd.webp", "Open-air shala at The Mansion"), specs: ["15 × 7 m"], uses: "Yoga, dance, meetings and theatre." },
          { name: "Tri Hita Karana Shala", image: img("20181204-122329-001.webp", "Mansion Square"), specs: ["Mansion Square", "130 people"], uses: "Bazaars, meetings, yoga and dance." },
          { name: "Chakra Shala", image: img("bali-chakra-shala-ubud-mansion-yoga-retreat.webp", "Chakra Shala"), specs: ["11.2 × 4.5 m", "15 people"], uses: "Yoga and meditation." },
          { name: "Star Shala", image: img("c5053f15-87da-41f8-ab60-f17f371e570d.webp", "Open-air shala at The Mansion"), specs: ["9 × 9 m", "20 people"], uses: "Yoga, aerial classes and meditation." },
          { name: "Moon Shala", image: img("bali-retreat-aerial-silks-bamboo-yoga-nature-luxury-health-mansionb.webp", "Moon Shala"), specs: ["10 × 9 m", "25 people"], uses: "Yoga, aerial and movement." },
          { name: "Wood Shala", image: img("bali-nature-luxury-retreat-shala-yoga-ubud-mansion-wood-web.webp", "Wood Shala"), specs: ["30 people"], uses: "Yoga and meditation circles." },
          { name: "Sun Shala", image: img("the-mansion27-2-scaled.webp", "Sun Shala"), specs: ["5.8 × 9 m", "25 people"], uses: "Yoga and small workshops." },
          { name: "Heaven & Earth Garden", image: img("heaven-and-earth.webp", "Heaven & Earth Garden"), specs: ["Garden venue"], uses: "Ceremonies, dinners and celebrations." },
          { name: "Plumeria Sky Shala", image: img("ubud-bali-nature-resort-retreat-outdoor-dining-sky-shala-rooftop-pool.webp", "Plumeria Sky Shala"), specs: ["8.5 × 4.5 m", "Rooftop"], uses: "Sunset yoga and rooftop gatherings." },
          { name: "Need an indoor space?", image: img("pandawa-ballroom-bali-ubud-meeting-conference-mansion-venue.webp", "Pandawa Ballroom"), specs: ["Ballrooms", "Studios"], uses: "See ballrooms and indoor halls", href: "/ballrooms" },
        ],
      },
      {
        type: "cta",
        title: "Find the right space for your group",
        image: img("bali-nature-resort-retreat-pool-ubud-mansion-1.webp", "Resort"),
        actions: [enquire, { label: "Indoor venues", href: "/ballrooms", variant: "light" }],
      },
    ],
  },

  {
    slug: "ballrooms",
    title: "Ballrooms & Indoor Venues",
    description: "Ballrooms, studios and function rooms for conferences, workshops and celebrations at The Mansion, Ubud.",
    hero: {
      title: "Ballrooms & indoor venues",
      subtitle: "From meditation rooms for 8 to a ballroom for 350.",
      image: img("mount-agung-ballroom-ubud-bali-conference-meeting-venue-retreat.webp", "Agung Ballroom"),
      actions: [enquire],
    },
    blocks: [
      {
        type: "venues",
        title: "Our indoor venues",
        tone: "mist",
        items: [
          { name: "Pandawa Ballroom", image: img("pandawa-ballroom-bali-ubud-meeting-conference-mansion-venue.webp", "Pandawa Ballroom"), specs: ["Up to 350 guests"], uses: "Conferences, gala dinners and festivals." },
          { name: "Agung Ballroom", image: img("mount-agung-ballroom-ubud-bali-conference-meeting-venue-retreat.webp", "Agung Ballroom"), specs: ["225 sqm", "Theatre 80", "Banquet 60", "Sound system"], uses: "Meetings, dinners and dance events." },
          { name: "Royal Penthouse Function Room", image: img("penthouse-bali-ubud-mansion-meeting-retreat.webp", "Royal Penthouse function room"), specs: ["Private"], uses: "Masterminds, workshops and private sessions." },
          { name: "Wellness Studio", image: img("wellness-studio-bali-ubud-yoga-mansion-health-retreat.webp", "Wellness Studio"), specs: ["252 sqm"], uses: "Meetings, yoga and dance." },
          { name: "Maharaja Pavilion", image: img("maharaja-pavillion-meditation-yoga-retreat-mansion-wellness-bali-ubud-web-crop.webp", "Maharaja Pavilion"), specs: ["Pavilion"], uses: "Meditation and yoga." },
          { name: "Puri Semara Mas", image: img("bali-art-studio-exhibit-mansion-ubud-b.webp", "Art exhibition space"), specs: ["Art exhibition"], uses: "Exhibitions, launches and receptions." },
        ],
      },
      {
        type: "cta",
        title: "Prefer the open air?",
        image: img("bali-chakra-shala-ubud-mansion-yoga-retreat.webp", "Chakra Shala"),
        actions: [{ label: "Shalas & open-air venues", href: "/shalas" }, { ...enquire, variant: "light" }],
      },
    ],
  },

  /* ------------------------------ Membership ------------------------------ */
  {
    slug: "membership",
    title: "Membership & Class Passes",
    description: "Class passes, day passes and spa passes at Mansion Wellness Centre, Ubud.",
    hero: {
      title: "Membership & class passes",
      subtitle: "Drop in, save with a pass, or spend the day.",
      image: img("20181204-122329-001.webp", "Pool beside the bamboo Sky Shala"),
    },
    blocks: [
      {
        type: "pricing",
        title: "Class passes",
        tone: "mist",
        plans: [
          { name: "Drop in", price: "IDR 130K", note: "per class · $9 USD", perks: ["Any class on the schedule", "Pay & register online"], action: { label: "Book a class", href: "/contact" } },
          { name: "5× class pass", price: "IDR 110K", note: "per class · $39 USD", perks: ["5 classes", "Save 15%"], action: { label: "Buy now", href: "https://app.acuityscheduling.com/catalog.php?owner=17576642&action=addCart&clear=1&id=634069" } },
          { name: "10× class pass", price: "IDR 95K", note: "per class hour · $68 USD", perks: ["10 class hours", "Save 27%"], action: { label: "Buy now", href: "https://app.acuityscheduling.com/catalog.php?owner=17576642&action=addCart&clear=1&id=634065" } },
          { name: "20× class hours", price: "IDR 80K", note: "per class hour · $110 USD", perks: ["20 class hours", "Best value"], action: { label: "Buy now", href: "https://app.acuityscheduling.com/catalog.php?owner=17576642&action=addCart&clear=1&id=634066" } },
        ],
      },
      {
        type: "pricing",
        title: "Day & spa passes",
        plans: [
          { name: "Day pass", note: "Price shown at checkout", perks: ["Sunkiss & Crystal Pool", "Gym, towels & showers", "20% off spa treatments", "IDR 50,000 resort credit", "Free water refills"], action: { label: "Buy now", href: "https://app.acuityscheduling.com/catalog.php?owner=17576642&action=addCart&clear=1&id=642893" } },
          { name: "Sunkiss pass", note: "Price shown at checkout", perks: ["Pool access", "30 or 60 min selected massage"], action: { label: "Buy now", href: "https://app.acuityscheduling.com/catalog.php?owner=17576642&action=addCart&clear=1&id=634078" } },
          { name: "Plus", note: "Price shown at checkout", perks: ["Pool & gym access", "4 × 60 min selected massage"], action: { label: "Buy now", href: "https://app.acuityscheduling.com/catalog.php?owner=17576642&action=addCart&clear=1&id=634117" } },
        ],
      },
    ],
  },

  /* -------------------------------- Contact ------------------------------- */
  {
    slug: "contact",
    title: "Contact",
    description: "Contact Mansion Wellness Centre in Penestanan, Sayan, Ubud, Bali.",
    hero: {
      title: "Contact",
      subtitle: "In Penestanan on the Sayan Ridge, minutes from central Ubud.",
      compact: true,
    },
    blocks: [{ type: "contact" }],
  },

  /* --------------------------------- Legal -------------------------------- */
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    description: "Privacy policy of The Mansion Wellness Centre.",
    hero: { title: "Privacy Policy", compact: true },
    blocks: [
      {
        type: "prose",
        sections: [
          {
            paragraphs: [
              "Your privacy is important to us. It is The Mansion Wellness Centre's policy to respect your privacy regarding any information we may collect from you across our website, https://mansionwellness.com, and other sites we own and operate.",
              "We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent. We also let you know why we're collecting it and how it will be used.",
              "We only retain collected information for as long as necessary to provide you with your requested service. What data we store, we'll protect within commercially acceptable means to prevent loss and theft, as well as unauthorised access, disclosure, copying, use or modification.",
              "We don't share any personally identifying information publicly or with third-parties, except when required to by law.",
              "Our website may link to external sites that are not operated by us. Please be aware that we have no control over the content and practices of these sites, and cannot accept responsibility or liability for their respective privacy policies.",
              "You are free to refuse our request for your personal information, with the understanding that we may be unable to provide you with some of your desired services.",
              "Your continued use of our website will be regarded as acceptance of our practices around privacy and personal information. If you have any questions about how we handle user data and personal information, feel free to contact us.",
            ],
          },
        ],
        note: "This policy is effective as of 1 May 2019.",
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms",
    description: "Terms of service of The Mansion Wellness Centre website.",
    hero: { title: "Terms of Service", compact: true },
    blocks: [
      {
        type: "prose",
        sections: [
          {
            heading: "1. Terms",
            paragraphs: [
              "By accessing the website at https://mansionwellness.com, you are agreeing to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws. If you do not agree with any of these terms, you are prohibited from using or accessing this site. The materials contained in this website are protected by applicable copyright and trademark law.",
            ],
          },
          {
            heading: "2. Use License",
            paragraphs: [
              "Permission is granted to temporarily download one copy of the materials (information or software) on The Mansion Wellness Centre's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:",
            ],
            bullets: [
              "modify or copy the materials;",
              "use the materials for any commercial purpose, or for any public display (commercial or non-commercial);",
              "attempt to decompile or reverse engineer any software contained on The Mansion Wellness Centre's website;",
              "remove any copyright or other proprietary notations from the materials; or",
              "transfer the materials to another person or \"mirror\" the materials on any other server.",
            ],
          },
          {
            paragraphs: [
              "This license shall automatically terminate if you violate any of these restrictions and may be terminated by The Mansion Wellness Centre at any time. Upon terminating your viewing of these materials or upon the termination of this license, you must destroy any downloaded materials in your possession whether in electronic or printed format.",
            ],
          },
          {
            heading: "3. Disclaimer",
            paragraphs: [
              "The materials on The Mansion Wellness Centre's website are provided on an 'as is' basis. The Mansion Wellness Centre makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.",
              "Further, The Mansion Wellness Centre does not warrant or make any representations concerning the accuracy, likely results, or reliability of the use of the materials on its website or otherwise relating to such materials or on any sites linked to this site.",
            ],
          },
          {
            heading: "4. Limitations",
            paragraphs: [
              "In no event shall The Mansion Wellness Centre or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on The Mansion Wellness Centre's website, even if The Mansion Wellness Centre or a The Mansion Wellness Centre authorized representative has been notified orally or in writing of the possibility of such damage. Because some jurisdictions do not allow limitations on implied warranties, or limitations of liability for consequential or incidental damages, these limitations may not apply to you.",
            ],
          },
          {
            heading: "5. Accuracy of materials",
            paragraphs: [
              "The materials appearing on The Mansion Wellness Centre's website could include technical, typographical, or photographic errors. The Mansion Wellness Centre does not warrant that any of the materials on its website are accurate, complete or current. The Mansion Wellness Centre may make changes to the materials contained on its website at any time without notice. However The Mansion Wellness Centre does not make any commitment to update the materials.",
            ],
          },
          {
            heading: "6. Links",
            paragraphs: [
              "The Mansion Wellness Centre has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by The Mansion Wellness Centre of the site. Use of any such linked website is at the user's own risk.",
            ],
          },
          {
            heading: "7. Modifications",
            paragraphs: [
              "The Mansion Wellness Centre may revise these terms of service for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these terms of service.",
            ],
          },
          {
            heading: "8. Governing Law",
            paragraphs: [
              "These terms and conditions are governed by and construed in accordance with the laws of Australia-Western Australia and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.",
            ],
          },
        ],
      },
    ],
  },
];

export const getPage = (slug: string) => pages.find((p) => p.slug === slug);

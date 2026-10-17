import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

// Montserrat: closest Google match to the wide, light lettering in the Mansion logo.
const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mansionwellness.com"),
  title: {
    default: "Mansion Wellness Centre | The Art of Healing, Ubud Bali",
    template: "%s | Mansion Wellness Centre",
  },
  description:
    "A whole health and holistic wellness centre in Ubud, Bali: spa, crystal pool, holistic treatments, classes, retreats, aesthetic clinic and event venues.",
  openGraph: {
    type: "website",
    siteName: "Mansion Wellness Centre",
    // JPEG, 1200×630: the format every link previewer (WhatsApp included) renders
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Rooftop pool and Sky Shala at sunset, Mansion Wellness Centre, Ubud" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#101414",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body className="flex min-h-svh flex-col">
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-champagne px-5 py-3 text-night focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

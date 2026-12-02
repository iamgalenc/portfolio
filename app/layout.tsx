import type { Metadata, Viewport } from "next";
import { DM_Mono, Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { OSProvider } from "@/lib/os-context";

export const viewport: Viewport = {
  themeColor: "#141414",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  display: "swap",
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Galen Centrino — Data, systems & visual experiments",
    template: "%s — Galen Centrino",
  },
  description:
    "Galen Centrino is a data science student in Malang, Indonesia, working on computer vision and machine learning, and editing video on the side.",
  authors: [{ name: "Aryasatya Maheswara Galen Centrino" }],
  icons: {
    icon: [
      { url: "/images/logo.png" },
      { url: "/favicon.png", type: "image/png" },
    ],
    shortcut: ["/images/logo.png"],
    apple: ["/images/logo.png"],
  },
  openGraph: {
    title: "Galen Centrino — Data, systems & visual experiments",
    description:
      "Selected work, laboratory experiments and a creative archive from Galen Centrino.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${instrumentSans.variable} ${dmMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased" suppressHydrationWarning>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <OSProvider>{children}</OSProvider>
      </body>
    </html>
  );
}

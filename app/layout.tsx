import type { Metadata, Viewport } from "next";
import { DM_Mono, Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { OSProvider } from "@/lib/os-context";

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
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
  title: "centrinOS — Aryasatya M. Galen Centrino | Data Science & Video Portfolio",
  description:
    "centrinOS — Maximalist & Brutalist Monospace Operating System Portfolio for Aryasatya Maheswara Galen Centrino (Data Science @ Universitas Brawijaya & Freelance Video Editor).",
  icons: {
    icon: [
      { url: "/images/logo.png" },
      { url: "/favicon.png", type: "image/png" },
    ],
    shortcut: ["/images/logo.png"],
    apple: ["/images/logo.png"],
  },
  openGraph: {
    title: "centrinOS — Aryasatya M. Galen Centrino",
    description:
      "A personal portfolio presented as a high-density Brutalist Monospace Linux desktop operating system.",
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
      <body
        className="font-mono antialiased select-none"
        suppressHydrationWarning
      >
        <a href="#os-main" className="skip-link">
          Skip to desktop content
        </a>
        <OSProvider>{children}</OSProvider>
      </body>
    </html>
  );
}
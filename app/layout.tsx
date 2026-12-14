import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { OSProvider } from "@/lib/os-context";

export const viewport: Viewport = {
  themeColor: "#141414",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const instrumentSans = localFont({
  src: "./fonts/instrument-sans.woff2",
  variable: "--font-instrument-sans",
  weight: "400 700",
});

const dmMono = localFont({
  src: "./fonts/dm-mono.woff2",
  variable: "--font-dm-mono",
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
      className={`${instrumentSans.variable} ${dmMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          (() => {
            let theme;
            try { theme = JSON.parse(localStorage.getItem("centrinos-os-settings"))?.theme } catch {}
            const dark = theme === "dark" || (theme !== "light" && theme !== "mono" && matchMedia("(prefers-color-scheme: dark)").matches);
            document.documentElement.dataset.theme = dark ? "dark" : "light";
          })();
        ` }} />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <OSProvider>{children}</OSProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

const SITE_TITLE =
  "Generosity Pays — Your payments, with a purpose attached.";
const SITE_DESCRIPTION =
  "A family-run merchant services company in California. Transparent, interchange-plus payment processing — and a portion of each month's margin goes to the cause you choose.";

export const metadata: Metadata = {
  metadataBase: new URL("https://generositypays.net"),
  title: {
    default: SITE_TITLE,
    template: "%s · Generosity Pays",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "family-owned merchant services",
    "interchange-plus pricing",
    "credit card processing",
    "give-back processing",
    "charitable payment processing",
    "California merchant services",
    "small business payments",
    "Relay For Life",
  ],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    url: "https://generositypays.net",
    siteName: "Generosity Pays",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${fraunces.variable} font-sans antialiased bg-cream text-ink`}
      >
        {children}
      </body>
    </html>
  );
}

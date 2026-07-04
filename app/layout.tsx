import type { Metadata } from "next";
import { Archivo, Public_Sans } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

const description =
  "Magnihire specializes in construction recruitment for commercial builders, developers, civil firms, and construction professionals across the United States.";

export const metadata: Metadata = {
  metadataBase: new URL("https://magnihire.com"),
  title: "Magnihire | Construction Recruitment Across the U.S.",
  description,
  icons: { icon: "/assets/logo-mark.png" },
  openGraph: {
    title: "Magnihire | Construction Recruitment Across the U.S.",
    description,
    url: "https://magnihire.com",
    siteName: "Magnihire",
    type: "website",
    images: [
      {
        url: "/assets/hero-cover.png",
        width: 1408,
        height: 389,
        alt: "Magnihire — construction recruitment",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${publicSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}

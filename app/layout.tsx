import type { Metadata } from "next";
import Navbar from "@/components/layout/navbar";
import WhatsAppButton from "@/components/floating/whatsapp-button";
import LocalBusinessSchema from "@/components/seo/local-business-schema";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
});

// Use the actual Vercel deployment URL automatically. Set
// NEXT_PUBLIC_SITE_URL in Vercel later when the client gets a custom domain.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  // This is the title shown in the browser tab and search previews.
  title: {
    default: "Dr. Swatantra's Dental Care | Dentist in Moradabad",
    template: "%s | Dr. Swatantra's Dental Care",
  },

  description:
    "Dental care in Moradabad with Dr. Swatantra Agarwal. Explore dental implants, root canal treatment, crowns and bridges, orthodontics and other dental services.",

  keywords: [
    "Dentist in Moradabad",
    "Dental Clinic in Moradabad",
    "Dr. Swatantra's Dental Care",
    "Dr. Swatantra Agarwal",
    "Dental Implants Moradabad",
    "Root Canal Treatment Moradabad",
    "Crowns and Bridges Moradabad",
    "Orthodontics Moradabad",
    "Dental Care Moradabad",
  ],

  authors: [{ name: "Dr. Swatantra's Dental Care" }],
  creator: "Dr. Swatantra's Dental Care",
  publisher: "Dr. Swatantra's Dental Care",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Dr. Swatantra's Dental Care",
    title: "Dr. Swatantra's Dental Care | Dentist in Moradabad",
    description:
      "Dental care in Moradabad with Dr. Swatantra Agarwal. Explore dental implants, root canal treatment, crowns and bridges, orthodontics and other dental services.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Dr. Swatantra's Dental Care, Moradabad",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Dr. Swatantra's Dental Care | Dentist in Moradabad",
    description:
      "Dental care in Moradabad with Dr. Swatantra Agarwal.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  // Keep the existing favicon unchanged, as requested for the clinic logo.
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
        <LocalBusinessSchema />
        <Navbar />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}

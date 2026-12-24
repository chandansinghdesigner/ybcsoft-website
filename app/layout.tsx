import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/data";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// Title: keep under ~60 characters. Description: 150–160 characters.
const TITLE = "Custom Software, Web & Mobile App Development | YBCSOFT";
const DESC =
  "YBCSOFT builds custom software, web and mobile apps for startups and businesses worldwide. UI/UX design, IT services, freelancing support and video editing.";

const OG_IMAGE = "/assets/og/ybcsoft-og.jpg"; // create a 1200x630 image
const LOGO = "/assets/logo/ybcsoft-logo.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: TITLE, template: "%s | YBCSOFT" },
  description: DESC,
  applicationName: "YBCSOFT",
  authors: [{ name: "YBCSOFT", url: SITE.url }],
  creator: "YBCSOFT",
  publisher: "YBCSOFT",
  category: "technology",
  generator: "Next.js",
  keywords: [
    "software development company",
    "custom software development",
    "web development company",
    "mobile app development",
    "Android and iOS app development",
    "website design and development",
    "UI/UX design services",
    "freelancing services",
    "IT consulting and services",
    "professional video editing",
    "software company in India",
    "YBCSOFT",
  ],
  alternates: { canonical: "/" },
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: SITE.url,
    siteName: "YBCSOFT",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "YBCSOFT – Software, Web & Mobile App Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
    images: [OG_IMAGE],
  },
  icons: { icon: LOGO, apple: LOGO },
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
  // Add your real codes from Search Console / Bing Webmaster
  // verification: { google: "YOUR_GOOGLE_CODE", other: { "msvalidate.01": "YOUR_BING_CODE" } },
};

export const viewport: Viewport = {
  themeColor: "#242424",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const services = [
  "Custom Software Development",
  "Web Development",
  "Mobile App Development",
  "UI/UX Design",
  "Freelancing & IT Services",
  "Professional Video Editing",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: "YBCSOFT",
      alternateName: "YBCSOFT Software Solutions",
      url: SITE.url,
      logo: { "@type": "ImageObject", url: `${SITE.url}${LOGO}` },
      email: SITE.email,
      telephone: "+917992497677",
      sameAs: [SITE.facebook],
      description: DESC,
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+917992497677",
          email: SITE.email,
          contactType: "sales",
          areaServed: "Worldwide",
          availableLanguage: ["English", "Hindi"],
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: "YBCSOFT",
      description: DESC,
      inLanguage: "en",
      publisher: { "@id": `${SITE.url}/#organization` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE.url}/#service`,
      name: "YBCSOFT",
      url: SITE.url,
      image: `${SITE.url}${OG_IMAGE}`,
      telephone: "+917992497677",
      email: SITE.email,
      areaServed: "Worldwide",
      parent: { "@id": `${SITE.url}/#organization` },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "YBCSOFT Services",
        itemListElement: services.map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.className}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
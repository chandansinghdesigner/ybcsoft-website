
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/data";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const TITLE =
  "Software Development Company in India | YBCSOFT";

const DESCRIPTION =
  "YBCSOFT provides custom software, website and mobile app development, SaaS solutions, UI/UX design and IT services for startups and businesses worldwide.";

const OG_IMAGE = "/assets/og/ybcsoft-og.jpg";
const LOGO = "/assets/logo/ybcsoft-logo.jpg";

const PHONE = "+917992497677";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),

  title: {
    default: TITLE,
    template: "%s | YBCSOFT",
  },

  description: DESCRIPTION,

  applicationName: "YBCSOFT",
  authors: [{ name: "YBCSOFT", url: SITE.url }],
  creator: "YBCSOFT",
  publisher: "YBCSOFT",
  category: "technology",

  keywords: [
    "YBCSOFT",
    "software development company in India",
    "custom software development",
    "web application development",
    "website development company",
    "mobile app development company",
    "Android app development",
    "iOS app development",
    "React.js development",
    "Next.js development",
    "Angular development",
    "SaaS application development",
    "UI UX design services",
    "IT consulting services",
    "responsive web development",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: "YBCSOFT",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "YBCSOFT Software and Application Development",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },

  icons: {
    icon: LOGO,
    apple: LOGO,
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

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#242424",
  colorScheme: "dark",
};

const services = [
  "Custom Software Development",
  "Website Development",
  "Web Application Development",
  "Mobile Application Development",
  "UI/UX Design",
  "SaaS Development",
  "IT Consulting",
  "Professional Video Editing",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: "YBCSOFT",
      url: SITE.url,
      logo: {
        "@type": "ImageObject",
        url: `${SITE.url}${LOGO}`,
      },
      email: SITE.email,
      telephone: PHONE,
      sameAs: [SITE.facebook].filter(Boolean),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: "YBCSOFT",
      publisher: {
        "@id": `${SITE.url}/#organization`,
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE.url}/#professional-service`,
      name: "YBCSOFT",
      url: SITE.url,
      image: `${SITE.url}${OG_IMAGE}`,
      telephone: PHONE,
      email: SITE.email,
      parentOrganization: {
        "@id": `${SITE.url}/#organization`,
      },
      areaServed: {
        "@type": "Place",
        name: "Worldwide",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "YBCSOFT Services",
        itemListElement: services.map((name) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name,
            provider: {
              "@id": `${SITE.url}/#organization`,
            },
          },
        })),
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.className}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>

      <body>{children}</body>
    </html>
  );
}

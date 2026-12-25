import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import ChatBot from "@/components/ui/ChatBot";
import ScrollToTopButton from "@/components/ui/ScrollToTopButton";
import FilmGrain from "@/components/ui/FilmGrain";
import ClickSparkLayer from "@/components/ui/ClickSparkLayer";
import { PROJECTS } from "@/data/bizzzupData";
import { FAQ_ITEMS } from "@/data/faqData";
import { DISCOVERY_CALL_URL } from "@/lib/links";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const SITE_URL = "https://bizzzup.com";
const SITE_NAME = "Bizzzup AI Labs";
const TITLE = "Bizzzup AI Labs — Product Design & Production AI Engineering Since 2021";
const DESCRIPTION =
  "Since 2021, Bizzzup AI Labs has delivered product UX, brand, and software for 35+ companies across India, Singapore, Saudi Arabia, USA, UK, and UAE. Today we engineer production AI: voice assistants, multi-agent systems, RAG platforms, and 45-day fixed-scope MVPs.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  category: "Technology",
  keywords: [
    "Bizzzup AI Labs",
    "AI Engineering Studio India",
    "AI Engineering Studio Chennai",
    "Multi-Agent Systems Engineering",
    "Voice AI Healthcare Assistant",
    "Enterprise RAG Platform",
    "45-Day AI MVP Development",
    "Product UX Design Studio",
    "Google ADK CrewAI MCP Development",
    "Custom Business Software POS CRM",
    "D2C AI Commerce Engineering",
    "SEO AEO GEO Consulting",
  ],
  authors: [
    { name: "Suhail Ahmed", url: "https://www.linkedin.com/in/suhailahmed1996/" },
    { name: "Edwin Swanith", url: "https://www.linkedin.com/in/edwinswanith/" },
  ],
  creator: SITE_NAME,
  publisher: SITE_NAME,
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
  alternates: {
    canonical: SITE_URL,
    types: {
      "text/plain": [
        { url: `${SITE_URL}/llms.txt`, title: "LLMs.txt — Bizzzup AI Labs Summary" },
        { url: `${SITE_URL}/llms-full.txt`, title: "LLMs Full — Bizzzup AI Labs Reference" },
      ],
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@bizzzup",
    site: "@bizzzup",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#03050a",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: ["Bizzzup", "Bizzzup Labs"],
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo-bizzzup.png`,
        width: 240,
        height: 96,
      },
      description: DESCRIPTION,
      foundingDate: "2021",
      foundingLocation: {
        "@type": "Place",
        name: "Chennai, Tamil Nadu, India",
      },
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "Country", name: "Singapore" },
        { "@type": "Country", name: "Saudi Arabia" },
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "United Kingdom" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      knowsAbout: [
        "Multi-Agent AI Systems",
        "Voice AI Assistants",
        "Retrieval-Augmented Generation (RAG)",
        "Product UX Design & Heuristic Evaluation",
        "Full-Stack Web and Mobile MVP Engineering",
        "Custom POS, CRM & Operations Software",
        "E-Commerce Marketplace Architecture",
        "SEO, AEO & GEO Optimization",
      ],
      founder: [
        { "@id": `${SITE_URL}/#suhail-ahmed` },
        { "@id": `${SITE_URL}/#edwin-swanith` },
      ],
      sameAs: [
        "https://www.linkedin.com/in/suhailahmed1996/",
        "https://www.linkedin.com/in/edwinswanith/",
        "https://x.com/bizzzup",
        "https://github.com/Edwinswanith",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "hello@bizzzup.com",
        telephone: "+91-9003020030",
        url: DISCOVERY_CALL_URL,
        availableLanguage: ["English"],
      },
      potentialAction: {
        "@type": "ScheduleAction",
        name: "Book a 1-on-1 Discovery Call (45 min)",
        target: {
          "@type": "EntryPoint",
          urlTemplate: DISCOVERY_CALL_URL,
          actionPlatform: [
            "http://schema.org/DesktopWebPlatform",
            "http://schema.org/MobileWebPlatform",
          ],
        },
      },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#suhail-ahmed`,
      name: "Suhail Ahmed",
      jobTitle: "Founder · Principal Design",
      worksFor: { "@id": `${SITE_URL}/#organization` },
      sameAs: ["https://www.linkedin.com/in/suhailahmed1996/"],
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#edwin-swanith`,
      name: "Edwin Swanith",
      jobTitle: "Co-Founder · AI/ML",
      worksFor: { "@id": `${SITE_URL}/#organization` },
      sameAs: [
        "https://www.linkedin.com/in/edwinswanith/",
        "https://github.com/Edwinswanith",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#localbusiness`,
      name: SITE_NAME,
      url: SITE_URL,
      description: DESCRIPTION,
      telephone: "+91-9003020030",
      email: "hello@bizzzup.com",
      image: `${SITE_URL}/opengraph-image`,
      priceRange: "₹60,000 – ₹4,00,000+",
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
      address: {
        "@type": "PostalAddress",
        streetAddress: "105, ECR Road, Panaiyur",
        addressLocality: "Chennai",
        postalCode: "600119",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      areaServed: [
        "India",
        "Singapore",
        "Saudi Arabia",
        "United States",
        "United Kingdom",
        "United Arab Emirates",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Bizzzup AI Labs Engagement Models",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Launch Sprint",
            description:
              "10-day fixed-scope sprint: landing page with waitlist, analytics setup, and one working AI feature demo.",
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "INR",
              minPrice: 60000,
              maxPrice: 80000,
            },
          },
          {
            "@type": "Offer",
            name: "Core MVP",
            description:
              "45-day fixed-scope AI-ready MVP: web and mobile apps, authentication, payments, deployment, 1–2 AI features, and weekly Friday demos.",
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "INR",
              minPrice: 250000,
              maxPrice: 400000,
            },
          },
          {
            "@type": "Offer",
            name: "Growth Retainer",
            description:
              "Month-to-month engineering and growth retainer for post-launch iterations, new features, monitoring, and priority support.",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              priceCurrency: "INR",
              minPrice: 30000,
              maxPrice: 50000,
              unitText: "MONTH",
            },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE_URL}/opengraph-image`,
      },
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#products`,
      name: "Production Platforms Engineered by Bizzzup AI Labs",
      itemListElement: PROJECTS.map((project, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "SoftwareApplication",
          name: project.name,
          applicationCategory: project.category,
          description: project.fullDetails.overview,
          creator: { "@id": `${SITE_URL}/#organization` },
          ...(project.liveUrl ? { url: project.liveUrl } : {}),
        },
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
    {
      "@type": "DigitalDocument",
      "@id": `${SITE_URL}/#company-profile-pdf`,
      name: "Bizzzup Labs — Official Company Profile (2027)",
      description:
        "20-slide official Bizzzup Labs company profile covering AI growth systems, 4 industries, D2C commerce, case studies, client roster, and engagement models.",
      url: `${SITE_URL}/profile/bizzzup-labs-company-profile-2027.pdf`,
      sameAs: "https://docs.google.com/presentation/d/1B42jgcSlaOEQZuENbb2lCm-L9OtezYls6tPbLUbELr4/edit",
      encodingFormat: "application/pdf",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "DigitalDocument",
      "@id": `${SITE_URL}/#engineering-overview-pdf`,
      name: "Bizzzup AI Labs — AI Engineering Studio Overview (2027)",
      description:
        "9-slide studio overview detailing capabilities, 45-day delivery process, shipped production AI products, client testimonials, and fixed-scope pricing.",
      url: `${SITE_URL}/profile/bizzzup-company-profile-2027.pdf`,
      encodingFormat: "application/pdf",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="color-scheme" content="dark" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${plusJakarta.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable} relative bg-bg-deep text-text-primary antialiased`}
      >
        <div className="site-root">
          <FilmGrain />
          <ClickSparkLayer />
          {children}
          <ScrollToTopButton />
          <ChatBot />
        </div>
      </body>
    </html>
  );
}

// Structured data (schema.org JSON-LD) shared by every page.
// Test changes at https://search.google.com/test/rich-results
import { SITE_URL } from "@/lib/site";

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const abs = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path}`);

// Business details, kept in line with the Header, Footer and Contact components.
export const organization = {
  "@type": ["ProfessionalService", "Organization"],
  "@id": ORG_ID,
  name: "Mtandao Associates",
  legalName: "Mtandao Associates Ltd",
  url: `${SITE_URL}/`,
  logo: { "@type": "ImageObject", url: abs("/logo.png") },
  image: abs("/logo.png"),
  description:
    "ICT security and systems consultancy in Kenya: WatchGuard firewalls, Panda EDR and antivirus, systems audits, data protection, GRC compliance and cyber-awareness training.",
  email: "mtandaoassociates@gmail.com",
  telephone: "+254727589335",
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: "+254727589335",
      email: "mtandaoassociates@gmail.com",
      areaServed: "KE",
      availableLanguage: ["en", "sw"],
    },
    {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: "+254742885437",
      areaServed: "KE",
      availableLanguage: ["en", "sw"],
    },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Utawala, Nairobi",
    addressRegion: "Nairobi",
    addressCountry: "KE",
  },
  areaServed: { "@type": "Country", name: "Kenya" },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "16:00",
    },
  ],
  sameAs: ["https://x.com/Akiliyamtandao", "https://mtandaoinstitute.co.ke"],
};

export const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: "Mtandao Associates",
  inLanguage: "en-KE",
  publisher: { "@id": ORG_ID },
};

export function webPage(path: string, name: string, description: string, type = "WebPage") {
  return {
    "@type": type,
    "@id": `${abs(path)}#webpage`,
    url: abs(path),
    name,
    description,
    inLanguage: "en-KE",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function serviceNode(s: { slug: string; title: string; summary: string; image?: string }) {
  return {
    "@type": "Service",
    "@id": `${SITE_URL}/services/${s.slug}#service`,
    name: s.title,
    description: s.summary,
    url: `${SITE_URL}/services/${s.slug}`,
    ...(s.image ? { image: abs(s.image) } : {}),
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "Kenya" },
  };
}

// Renders one JSON-LD block. "<" is escaped so content can never close the script tag.
export function JsonLd({ data }: { data: object | object[] }) {
  const payload = Array.isArray(data)
    ? { "@context": "https://schema.org", "@graph": data }
    : { "@context": "https://schema.org", ...data };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload).replace(/</g, "\\u003c") }}
    />
  );
}

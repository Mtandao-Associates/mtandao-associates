import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

// The WatchGuard product families we supply, deploy and support, each with its product
// image (sources: public/services/CREDITS.txt) and a link to the full service page.
const products = [
  {
    name: "Firebox Firewalls",
    tagline: "UTM and next-generation firewalls for every site, from a branch to the head office.",
    image: "/services/watchguard/hdr_rackmount_0.webp",
    href: "/services/firewall",
    points: [
      "T Series tabletop (NV5, T45 to T185) for offices and branches",
      "M Series rackmount (M295 to M6850) for head offices and data centres",
      "Basic, Prime and Total Security suites, plus FireboxV and Firebox Cloud",
    ],
  },
  {
    name: "AuthPoint Identity Security and Zero Trust",
    tagline: "Know who is signing in before deciding what they can reach.",
    image: "/services/watchguard/hdr_identity_0.webp",
    href: "/services/multi-factor-authentication",
    points: [
      "MFA by push, QR code and one-time passcode, plus phishing-resistant FIDO2 passkeys",
      "Single sign-on with Active Directory and Microsoft Entra ID sync",
      "Zero Trust Bundle: AuthPoint, Endpoint Security 360 and FireCloud ZTNA",
    ],
  },
  {
    name: "Endpoint Security and EDR",
    tagline: "Panda technology protecting laptops, desktops and servers from one cloud console.",
    image: "/services/watchguard/hdr_endpoint_overview.webp",
    href: "/services/endpoint-security",
    points: [
      "Basic, Prime, Elite and 360 plans, plus Endpoint Security for Servers",
      "EDR and Zero-Trust Application Service against ransomware and zero-days",
      "Patch Management, Full Encryption and Data Control modules",
    ],
  },
  {
    name: "WatchGuard MDR",
    tagline: "A 24/7 security operations centre watching your environment for you.",
    image: "/services/watchguard/hdr-watchguard-mdr.webp",
    href: "/services/managed-services",
    points: [
      "Round-the-clock monitoring, threat hunting and rapid containment",
      "Covers Firebox, endpoints, AuthPoint and FireCloud you already run",
      "Monthly reports for regulators, audits and cyber insurance",
    ],
  },
  {
    name: "ThreatSync XDR",
    tagline: "Every alert from network, endpoint, identity and cloud in one place.",
    image: "/services/watchguard/header_img_ai_xdr.webp",
    href: "/services/managed-services",
    points: [
      "Correlates activity into scored, prioritised incidents",
      "Automatic response: isolate a device, block an IP, block a user",
      "Included with the Firebox Total Security Suite",
    ],
  },
  {
    name: "Secure Wi-Fi",
    tagline: "Fast Wi-Fi 6 with wireless intrusion prevention built in.",
    image: "/services/watchguard/hdr_accesspoints_0.webp",
    href: "/services/wifi",
    points: [
      "Indoor (AP130 to AP340) and outdoor or rugged (AP332CR, AP430CR, AP432) models",
      "WPA3 encryption and Wireless Intrusion Prevention (WIPS)",
      "Managed alongside your firewalls in WatchGuard Cloud",
    ],
  },
];

export default function CoreProducts() {
  return (
    <section id="products" className="max-w-6xl mx-auto px-6 py-24">
      <SectionHeading title="Our Core WatchGuard Products" />
      <p className="max-w-3xl mx-auto -mt-6 mb-14 text-center text-muted" data-reveal>
        As a WatchGuard partner we supply, install and support the full WatchGuard Unified Security Platform, all
        managed from one console in WatchGuard Cloud.
      </p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p, i) => (
          <div key={p.name} data-reveal className="flex" style={{ "--d": `${(i % 3) * 90}ms` } as React.CSSProperties}>
            <Link
              href={p.href}
              className="group flex w-full flex-col overflow-hidden rounded-md border border-line/10 bg-panel transition duration-300 hover:-translate-y-1.5 hover:border-signal/60 hover:shadow-[0_18px_40px_-18px_rgba(227,30,36,0.45)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#eef0f2]">
                <Image
                  src={p.image}
                  alt={p.name.startsWith("WatchGuard") ? p.name : `WatchGuard ${p.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 370px"
                  className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display font-bold text-lg mb-2 group-hover:text-signal transition-colors">{p.name}</h3>
                <p className="text-muted text-sm mb-4">{p.tagline}</p>
                <ul className="space-y-2 mb-6 flex-1">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-signal">
                  Product details
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

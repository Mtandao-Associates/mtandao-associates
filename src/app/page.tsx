import type { Metadata } from "next";
import Header from "@/components/Header";
import ImageSlider from "@/components/ImageSlider";
import About from "@/components/About";
import Services from "@/components/Services";
import CoreProducts from "@/components/CoreProducts";
import Solutions from "@/components/Solutions";
import Process from "@/components/Process";
import Stats from "@/components/Stats";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { services } from "@/data/services";
import { JsonLd, webPage, serviceNode, ORG_ID } from "@/lib/schema";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main>
      <JsonLd
        data={[
          webPage(
            "/",
            "Mtandao Associates | Firewall, Endpoint Security and Compliance in Kenya",
            "Mtandao Associates installs and supports WatchGuard firewalls, endpoint protection, systems audits and AML tooling for SACCOs, banks and businesses in Kenya.",
          ),
          {
            "@type": "OfferCatalog",
            name: "Mtandao Associates services",
            itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: serviceNode(s), seller: { "@id": ORG_ID } })),
          },
        ]}
      />
      <Header />
      <ImageSlider />
      <About />
      <Services />
      <CoreProducts />
      <Solutions />
      <Process />
      <Stats />
      <Contact />
      <Footer />
    </main>
  );
}

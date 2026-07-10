import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import {
  Hero,
  WhyNetSuite,
  Services,
  Process,
  Industries,
  Trust,
  Stats,
  FAQ,
  Contact,
  Footer,
  LegalModal,
} from "@/components/Sections";
import {
  ScrollProgress,
  CustomCursor,
  BackToTop,
  LoadingScreen,
} from "@/components/Chrome";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Buffer Ops — Transforming Businesses with NetSuite Excellence" },
      {
        name: "description",
        content:
          "Premium NetSuite consulting, implementation, SuiteScript development, and integration services for startups, SMEs, and enterprises.",
      },
      { property: "og:title", content: "Buffer Ops — NetSuite Consulting & Development" },
      {
        property: "og:description",
        content:
          "Enterprise NetSuite consulting, implementation, customization, integration, and managed support.",
      },
    ],
    links: [
      { rel: "canonical", href: "https://bufferops.com/" },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeModal, setActiveModal] = useState<"privacy" | "terms" | null>(null);

  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Buffer Ops",
    "image": "https://bufferops.com/logo.png",
    "@id": "https://bufferops.com",
    "url": "https://bufferops.com",
    "email": "nssupport.in@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "IN"
    },
    "sameAs": [
      "https://linkedin.com/in/ns-support-836384421"
    ],
    "description": "Premium NetSuite consulting, implementations, SuiteScript development, integrations, and ongoing administration support.",
    "knowsAbout": [
      "Oracle NetSuite ERP",
      "SuiteScript 2.0 & 2.1 development",
      "NetSuite Workflow Automation",
      "NetSuite Customization & Configuration",
      "Third-party NetSuite Integrations",
      "Shopify NetSuite Integration",
      "Salesforce NetSuite Integration",
      "ERP Implementations",
      "NetSuite Administration & Support",
      "SuiteFlow & SuiteTalk API",
      "Saved Searches & Financial Reporting"
    ],
    "priceRange": "$$",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    }
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      <LoadingScreen />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <WhyNetSuite />
        <Services />
        <Industries />
        <Process />
        <Trust />
        <Stats />
        <FAQ />
        <Contact />
      </main>
      <Footer onOpenModal={setActiveModal} />
      <BackToTop />
      <LegalModal
        isOpen={activeModal !== null}
        type={activeModal}
        onClose={() => setActiveModal(null)}
      />
    </div>
  );
}

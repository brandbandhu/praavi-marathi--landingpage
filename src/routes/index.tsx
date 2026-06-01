import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Offer } from "@/components/landing/Offer";
import { LeadForm } from "@/components/landing/LeadForm";
import { WhyDigital } from "@/components/landing/WhyDigital";
import { Trust } from "@/components/landing/Trust";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";
import { useReveal } from "@/hooks/use-reveal";
import previewImg from "@/assets/preview img .png?url";
import ribbonWatermark from "@/assets/ribbon.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Praavi Consultants — Marathi Businesses साठी Digital Growth Partner" },
      {
        name: "description",
        content:
          "Praavi Consultants — Marathi businesses, local shops आणि startups साठी Website, SEO, Social Media Marketing आणि Google Ads. आजच free consultation घ्या.",
      },
      { property: "og:title", content: "Praavi Consultants — Digital Growth for Marathi Businesses" },
      {
        property: "og:description",
        content: "Website, SEO, Social Media आणि Google Ads द्वारे तुमचा व्यवसाय online वाढवा.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: previewImg },
      { property: "og:image:alt", content: "Praavi Consultants preview image" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: previewImg },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Mukta:wght@300;400;500;600;700;800&family=Yatra+One&family=Tiro+Devanagari+Marathi&display=swap",
      },
      { rel: "canonical", href: "/" },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  useReveal();
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
        <img
          src={ribbonWatermark}
          alt=""
          className="h-full w-full object-cover opacity-[0.08] mix-blend-screen"
        />
        <div className="absolute inset-0 bg-background/80" />
      </div>
      <Header />
      <main className="relative z-10">
        <Hero />
        <Offer />
        <LeadForm />
        <WhyDigital />
        <Trust />
        <FinalCTA />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <WhatsAppFloat />
    </div>
  );
}

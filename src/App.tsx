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
import ribbonWatermark from "@/assets/ribbon.jpg";

export function App() {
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

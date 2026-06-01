import ribbon from "@/assets/ribbon.jpg";
import { ArrowRight, CheckCircle2, PhoneCall, Sparkles } from "lucide-react";

export function FinalCTA() {
  return (
    <section id="contact" className="relative overflow-hidden py-0">
      <div className="absolute inset-0" aria-hidden>
        <img
          src={ribbon}
          alt=""
          className="h-full w-full object-cover opacity-35"
          loading="lazy"
          width={1536}
          height={768}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/70" />
      </div>

      <div className="relative mx-auto grid min-h-[520px] max-w-7xl items-center gap-10 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <span className="reveal inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-bold text-muted-foreground backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#ff7a1a]" />
            Ready to grow online?
          </span>

          <h2 className="reveal mt-6 max-w-4xl font-display text-4xl leading-tight text-white md:text-6xl">
            तुमचा व्यवसाय फक्त चालू नका ठेवू,{" "}
            <span className="text-gradient-brand">Digital पद्धतीने Grow करा.</span>
          </h2>

          <p className="reveal mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
            आजच free consultation घ्या आणि तुमच्या व्यवसायासाठी योग्य online growth plan मिळवा.
          </p>

          <div className="reveal mt-8 flex flex-wrap gap-3 text-sm font-semibold text-foreground/90">
            {["Website", "SEO", "Social Media", "Google Ads"].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 backdrop-blur-md"
              >
                <CheckCircle2 className="h-4 w-4 text-[#ff7a1a]" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="reveal">
          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-6 shadow-brand backdrop-blur-xl md:p-8">
            <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-accent/25 blur-3xl" aria-hidden />
            <div className="relative">
              <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                Start with a free audit
              </p>
              <h3 className="mt-3 font-display text-3xl leading-tight text-white">
                Let Praavi plan your next digital step.
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Share your business details and get a simple, practical plan for online visibility and leads.
              </p>

              <div className="mt-7 grid gap-3">
                <a
                  href="#lead"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand px-8 py-4 text-sm font-bold text-primary-foreground shadow-brand transition-transform hover:-translate-y-0.5"
                >
                  आता संपर्क करा
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="tel:+910000000000"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-background/65 px-8 py-4 text-sm font-bold text-foreground backdrop-blur-md transition-colors hover:bg-white/[0.08]"
                >
                  <PhoneCall className="h-4 w-4 text-[#ff7a1a]" />
                  Call: +91 00000 00000
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

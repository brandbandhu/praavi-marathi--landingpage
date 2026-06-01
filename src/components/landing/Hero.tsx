import heroImg from "@/assets/hero-marketing-dashboard.png";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Globe,
  Search,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";

const serviceChips = [
  { icon: Search, label: "SEO" },
  { icon: Globe, label: "Website" },
  { icon: BarChart3, label: "Ads" },
];

const proofItems = ["Website", "SEO", "Social Media", "Google Ads"];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="absolute inset-0 bg-hero-radial" aria-hidden />
      <div
        className="absolute -right-40 top-10 -z-10 h-[520px] w-[520px] rounded-full bg-accent/20 blur-[140px]"
        aria-hidden
      />
      <div
        className="absolute -bottom-44 left-0 -z-10 h-[460px] w-[460px] rounded-full bg-primary/20 blur-[140px]"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
        <div className="text-center lg:text-left">
          <div className="reveal in-view inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-muted-foreground backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#ff7a1a]" />
            Marathi Businesses साठी Digital Growth Partner
          </div>

          <h1 className="reveal in-view mt-6 max-w-2xl font-display text-[2.7rem] leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[4.55rem]">
            तुमचा व्यवसाय{" "}
            <span className="relative inline-block">
              <span className="text-gradient-brand">डिजिटल</span>
              <span className="absolute -bottom-1 left-1 right-1 h-1 rounded-full bg-gradient-brand" />
            </span>
            <br />
            करा, ग्राहक वाढवा.
          </h1>

          <p className="reveal in-view mx-auto mt-6 max-w-xl text-pretty text-base leading-8 text-muted-foreground sm:text-lg lg:mx-0">
            Praavi Consultants सोबत Website, SEO, Social Media Marketing आणि Google Ads
            द्वारे तुमचा व्यवसाय online वाढवा.
          </p>

          <div className="reveal in-view mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <a
              href="#lead"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-brand px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-brand transition-transform hover:-translate-y-0.5 sm:w-auto"
            >
              <Sparkles className="h-4 w-4" />
              Free Consultation घ्या
            </a>
            <a
              href="#lead"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur-md transition-colors hover:bg-white/[0.08] sm:w-auto"
            >
              आमच्याशी संपर्क करा
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="reveal in-view mt-10 grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center lg:max-w-xl">
            <div className="mx-auto flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-amber-400 backdrop-blur-md sm:mx-0">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
              <span className="ml-2 text-sm font-bold text-white">4.9/5</span>
            </div>
            <p className="text-sm text-muted-foreground">
              120+ Marathi businesses trust Praavi for practical, result-focused digital growth.
            </p>
          </div>
        </div>

        <div className="reveal in-view relative">
          <div className="absolute -inset-5 rounded-[2rem] bg-gradient-brand opacity-25 blur-3xl" aria-hidden />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-card/70 p-2 shadow-brand backdrop-blur-xl">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.35rem]">
              <img
                src={heroImg}
                alt="Professional digital marketing dashboard with analytics and growth visuals"
                className="h-full w-full object-cover"
                width={1792}
                height={1024}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-background/70 via-transparent to-background/10" aria-hidden />
            </div>

            <div className="absolute left-5 top-5 hidden gap-2 sm:flex">
              {serviceChips.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-background/70 px-3 py-2 text-xs font-semibold text-white backdrop-blur-md"
                >
                  <Icon className="h-3.5 w-3.5 text-[#ff7a1a]" />
                  {label}
                </span>
              ))}
            </div>

            <div className="relative mt-2 rounded-2xl border border-white/10 bg-background/78 p-3 backdrop-blur-xl sm:absolute sm:bottom-5 sm:left-5 sm:right-5 sm:mt-0 sm:p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-gradient-brand-soft px-2.5 py-1 text-[11px] font-bold text-white sm:px-3 sm:text-xs">
                    <TrendingUp className="h-3.5 w-3.5" />
                    Growth Strategy
                  </div>
                  <div className="mt-2 text-2xl font-extrabold text-gradient-brand sm:mt-3 sm:text-3xl">+342%</div>
                  <p className="text-xs text-muted-foreground sm:text-sm">
                    Lead generation potential with the right digital setup.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-1.5 text-[11px] text-muted-foreground sm:gap-2 sm:text-xs">
                  {proofItems.map((item) => (
                    <span key={item} className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#ff7a1a]" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

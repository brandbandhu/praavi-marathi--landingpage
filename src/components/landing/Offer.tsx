import { ArrowRight, CheckCircle2, Gift, Search, Share2, Target, TrendingUp } from "lucide-react";

const offerItems = [
  {
    icon: Search,
    title: "Free Business Audit",
    text: "तुमची website, Google visibility आणि online presence तपासून clear improvement points.",
  },
  {
    icon: TrendingUp,
    title: "Google Visibility Plan",
    text: "ग्राहक Google वर शोधतात तेव्हा तुमचा व्यवसाय कसा दिसेल यासाठी practical roadmap.",
  },
  {
    icon: Share2,
    title: "Social Media Strategy",
    text: "Instagram, Facebook आणि content साठी तुमच्या business ला suit होणारी direction.",
  },
  {
    icon: Target,
    title: "Lead Generation Roadmap",
    text: "Website, Ads आणि follow-up flow वापरून enquiries वाढवण्यासाठी simple action plan.",
  },
];

export function Offer() {
  return (
    <section className="relative overflow-hidden px-5 py-14 md:px-8 md:py-24">
      <div
        className="absolute left-1/2 top-20 -z-10 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-brand opacity-15 blur-3xl"
        aria-hidden
      />

      <div className="mx-auto max-w-6xl">
        <div className="reveal grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-4 py-2 text-xs font-bold text-primary-foreground shadow-brand">
              <Gift className="h-4 w-4" />
              Limited Period Offer
            </span>

            <h2 className="mt-6 max-w-xl font-display text-4xl leading-tight text-white md:text-6xl">
              Marathi Businesses साठी खास{" "}
              <span className="text-gradient-brand">Digital Growth Offer</span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
              आता मिळवा <strong className="text-white">Free Digital Growth Consultation + Business Online Audit</strong>.
              तुमचा व्यवसाय Google, Social Media आणि Website वर कसा वाढू शकतो याचे योग्य मार्गदर्शन.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-foreground">
                This Month Only
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-foreground">
                Audit + Strategy Call
              </span>
            </div>

            <a
              href="#lead"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-gradient-brand px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-brand transition-transform hover:-translate-y-0.5"
            >
              Claim Free Audit
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="relative">
            <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-white/15 to-transparent lg:block" />
            <div className="grid gap-5">
              {offerItems.map(({ icon: Icon, title, text }, index) => (
                <div key={title} className="group relative pl-0 lg:pl-16">
                  <div className="absolute left-[0.85rem] top-7 z-10 hidden h-4 w-4 rounded-full border-4 border-background bg-[#ff7a1a] shadow-[0_0_30px_rgba(255,122,26,0.65)] lg:block" />
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-white/[0.055]">
                    <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-accent/15 blur-2xl transition-opacity group-hover:opacity-100" />
                    <div className="relative flex gap-4">
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-brand shadow-brand">
                        <Icon className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold text-muted-foreground">
                            0{index + 1}
                          </span>
                          <h3 className="font-display text-xl text-white">{title}</h3>
                        </div>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-muted-foreground backdrop-blur-md">
              <CheckCircle2 className="h-5 w-5 text-[#ff7a1a]" />
              No generic advice. You get a practical plan for your business.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

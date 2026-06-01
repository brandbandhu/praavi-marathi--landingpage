import { ArrowRight, Eye, MousePointerClick, TrendingUp } from "lucide-react";

const counters = [
  {
    icon: MousePointerClick,
    value: "5x",
    label: "More Leads",
    text: "Website आणि ads funnel मुळे enquiries वाढतात.",
  },
  {
    icon: Eye,
    value: "3x",
    label: "More Reach",
    text: "Google आणि social platforms वर visibility वाढते.",
  },
  {
    icon: TrendingUp,
    value: "2x",
    label: "More Sales",
    text: "Right audience पर्यंत पोहोचल्याने sales opportunities वाढतात.",
  },
];

export function Emotional() {
  return (
    <section className="relative overflow-hidden px-5 py-14 md:px-8 md:py-20">
      <div
        className="absolute left-1/2 top-1/2 -z-10 h-72 w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-brand opacity-10 blur-3xl"
        aria-hidden
      />

      <div className="mx-auto max-w-4xl">
        <div className="reveal text-center">
          <h2 className="font-display text-4xl leading-tight text-white md:text-6xl">
            आजचा ग्राहक <span className="text-gradient-brand">Online</span> आहे.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
            तुमचा व्यवसाय online strong दिसला, तर leads, reach आणि sales वाढण्याची संधी जास्त होते.
          </p>
        </div>

        <div className="reveal mt-9 grid gap-4">
          {counters.map(({ icon: Icon, value, label, text }) => (
            <div
              key={label}
              className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/50"
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-brand shadow-brand">
                <Icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="min-w-[72px] font-display text-4xl leading-none text-gradient-brand md:text-5xl">
                {value}
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{label}</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-8 text-center">
          <a
            href="#lead"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-brand transition-transform hover:-translate-y-0.5"
          >
            Free Business Audit Book करा
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

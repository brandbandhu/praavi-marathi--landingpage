import { Award, Languages, Layers, Settings2, Target, type LucideIcon } from "lucide-react";

const points: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: Award,
    title: "Experienced Team",
    desc: "10+ वर्षांचा digital marketing अनुभव असलेली expert team.",
  },
  {
    icon: Settings2,
    title: "Customized Strategy",
    desc: "प्रत्येक business साठी वेगळी आणि tailored marketing plan.",
  },
  {
    icon: Languages,
    title: "Marathi-First Approach",
    desc: "Local Marathi audience कशी विचार करते हे आम्ही समजतो.",
  },
  {
    icon: Target,
    title: "Result-Oriented",
    desc: "Leads, calls आणि sales वर मोजता येणारे results.",
  },
  {
    icon: Layers,
    title: "Complete Solution",
    desc: "Website + SEO + Ads + Social, एका टीममधून सगळं.",
  },
];

export function Trust() {
  return (
    <section id="about" className="relative px-5 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div className="reveal lg:sticky lg:top-28">
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-brand-soft px-3 py-1 text-xs font-semibold">
              Why Choose Us
            </span>
            <h2 className="mt-4 font-display text-3xl leading-tight md:text-5xl">
              Praavi Consultants <span className="text-gradient-brand">का निवडावे?</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              आम्ही Marathi business owners साठी काम करताना त्यांच्या भाषेत, त्यांच्या
              audience ला समजून घेऊन strategy बनवतो.
            </p>
          </div>

          <ol className="reveal relative space-y-4 border-l border-border pl-6 lg:pb-8">
            {points.map(({ icon: Icon, title, desc }, i) => (
              <li
                key={title}
                className="relative lg:sticky"
                style={{ top: `${112 + i * 18}px`, zIndex: i + 1 }}
              >
                <div className="absolute -left-[34px] grid h-10 w-10 place-items-center rounded-full bg-gradient-brand shadow-brand">
                  <Icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <div className="rounded-2xl border border-border bg-card/95 p-5 shadow-card-soft backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
                  <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                    <span className="text-gradient-brand">0{i + 1}</span>
                    <span className="h-px w-6 bg-border" />
                  </div>
                  <h3 className="mt-2 font-display text-xl">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

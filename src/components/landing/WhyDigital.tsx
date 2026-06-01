import {
  MessageSquare,
  Search,
  Share2,
  ShieldCheck,
  Target,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

const items: { icon: LucideIcon; title: string; text: string; big?: boolean }[] = [
  {
    icon: TrendingUp,
    title: "Sales आणि Revenue वाढते",
    text: "Digital marketing strategy मुळे enquiries चे customers मध्ये conversion वाढते आणि business growth होते.",
    big: true,
  },
  {
    icon: Search,
    title: "Google वर Visibility वाढते",
    text: "ग्राहक तुमचा व्यवसाय Google वर सहज शोधू शकतात.",
  },
  {
    icon: MessageSquare,
    title: "जास्त Enquiries मिळतात",
    text: "Website आणि Ads द्वारे interested customers कडून leads मिळतात.",
  },
  {
    icon: ShieldCheck,
    title: "Brand Trust तयार होतो",
    text: "Professional online presence मुळे ग्राहकांचा विश्वास वाढतो.",
  },
  {
    icon: Share2,
    title: "Social Media Growth होते",
    text: "Instagram, Facebook आणि LinkedIn वर तुमचा व्यवसाय strong दिसतो.",
  },
  {
    icon: Target,
    title: "Targeted Customers मिळतात",
    text: "Google Ads आणि Meta Ads द्वारे योग्य ग्राहकांपर्यंत पोहोचता येते.",
  },
];

export function WhyDigital() {
  return (
    <section id="why" className="relative px-5 py-14 md:px-8 md:py-24">
      <div
        className="absolute left-1/2 top-20 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
        aria-hidden
      />

      <div className="mx-auto max-w-6xl">
        <div className="reveal mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-bold text-muted-foreground">
            Why Digital Marketing
          </span>
          <h2 className="mt-5 font-display text-3xl leading-tight text-white md:text-5xl">
            Digital Marketing मुळे तुमच्या व्यवसायाला{" "}
            <span className="text-gradient-brand">काय फायदा होतो?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            Online presence, search visibility आणि lead generation एकत्र आल्यावर business growth जास्त predictable होते.
          </p>
        </div>

        <div className="mt-12 grid auto-rows-[1fr] gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, title, text, big }) => (
            <article
              key={title}
              className={`reveal group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-card/65 p-6 shadow-card-soft backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 ${
                big ? "sm:col-span-2 lg:row-span-2 lg:p-8" : ""
              }`}
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-brand opacity-70" aria-hidden />
              <div
                className={`absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-20 blur-3xl transition-opacity duration-300 group-hover:opacity-35 ${
                  big ? "bg-gradient-brand" : "bg-accent"
                }`}
                aria-hidden
              />

              <div className="relative flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`grid place-items-center rounded-2xl bg-gradient-brand shadow-brand ${
                      big ? "h-14 w-14" : "h-12 w-12"
                    }`}
                  >
                    <Icon className={`text-primary-foreground ${big ? "h-7 w-7" : "h-6 w-6"}`} />
                  </div>
                  {big && (
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-bold text-muted-foreground">
                      Core Benefit
                    </span>
                  )}
                </div>

                <h3 className={`mt-6 font-display leading-tight text-white ${big ? "text-3xl md:text-4xl" : "text-xl"}`}>
                  {title}
                </h3>
                <p className={`mt-3 leading-relaxed text-muted-foreground ${big ? "max-w-xl text-base" : "text-sm"}`}>
                  {text}
                </p>

                {big && (
                  <div className="mt-auto pt-10">
                    <div className="mb-4 flex items-center justify-between text-xs font-semibold text-muted-foreground">
                      <span>Lead Growth</span>
                      <span className="text-gradient-brand">Consistent Progress</span>
                    </div>
                    <div className="flex h-28 items-end gap-2">
                      {[30, 46, 38, 62, 76, 70, 92].map((height, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t-xl bg-gradient-to-t from-orange-500/35 via-pink-500/70 to-pink-400 shadow-[0_0_30px_rgba(255,58,130,0.18)]"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

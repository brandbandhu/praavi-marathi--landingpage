import { useState } from "react";
import {
  Globe, Search, Share2, Megaphone, Palette, Users, FileText, LineChart, ArrowUpRight, type LucideIcon,
} from "lucide-react";

type Svc = { icon: LucideIcon; name: string; desc: string; tag: string };

const services: Svc[] = [
  { icon: Globe,     name: "Website Development",     desc: "Modern, fast आणि mobile-friendly websites जे convert करतात.", tag: "Build" },
  { icon: Search,    name: "SEO Services",            desc: "Google वर top ranking साठी proven on-page आणि off-page strategy.", tag: "Rank" },
  { icon: Share2,    name: "Social Media Marketing",  desc: "Instagram, Facebook आणि LinkedIn वर consistent growth.", tag: "Grow" },
  { icon: Megaphone, name: "Google Ads",              desc: "Search, Display आणि Performance Max द्वारे targeted leads.", tag: "Ads" },
  { icon: Palette,   name: "Branding",                desc: "Professional logo, identity आणि creative design.", tag: "Brand" },
  { icon: Users,     name: "Lead Generation",         desc: "Quality leads साठी end-to-end funnel campaigns.", tag: "Leads" },
  { icon: FileText,  name: "Content Marketing",       desc: "Marathi audience साठी engaging videos, posts, blogs.", tag: "Content" },
  { icon: LineChart, name: "Business Growth Strategy",desc: "Data-driven growth plans आणि monthly reporting.", tag: "Strategy" },
];

const tags = ["All", ...Array.from(new Set(services.map(s => s.tag)))];

export function Services() {
  const [active, setActive] = useState("All");
  const visible = active === "All" ? services : services.filter(s => s.tag === active);

  return (
    <section id="services" className="relative px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="reveal mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-brand-soft px-3 py-1 text-xs font-semibold">
            What We Do
          </span>
          <h2 className="mt-4 font-display text-3xl leading-tight md:text-5xl">
            आमच्या <span className="text-gradient-brand">Digital Marketing Services</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            एका छताखाली Website पासून Ads पर्यंत — सगळं काही.
          </p>
        </div>

        <div className="reveal mt-8 flex flex-wrap items-center justify-center gap-2">
          {tags.map(t => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                active === t
                  ? "bg-gradient-brand text-primary-foreground shadow-brand"
                  : "border border-border bg-card/60 text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map(({ icon: Icon, name, desc, tag }, idx) => (
            <article
              key={name}
              className={`reveal in-view group relative overflow-hidden rounded-3xl border border-border bg-card/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 ${idx === 0 && active === "All" ? "lg:col-span-2 lg:row-span-1" : ""}`}
            >
              <div className="absolute inset-x-0 -top-px h-px bg-gradient-brand opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-gradient-brand opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25" />
              <div className="relative flex items-start justify-between gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-brand shadow-brand">
                  <Icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="rounded-full border border-border bg-background/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {tag}
                </span>
              </div>
              <h3 className="relative mt-6 font-display text-xl">{name}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              <a href="#lead" className="relative mt-5 inline-flex items-center gap-1 text-sm font-semibold text-foreground/90 transition-colors hover:text-gradient-brand">
                Learn more <ArrowUpRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

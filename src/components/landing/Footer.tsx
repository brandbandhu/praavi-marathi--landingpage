import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/40 px-5 py-12 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center">
            <span className="text-2xl font-extrabold leading-none tracking-tight sm:text-3xl">
              <span className="text-[#ff7a1a]">Praavi</span>{" "}
              <span className="text-white">Consultants</span>
            </span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Digital Marketing | Website Development | SEO | Social Media Marketing
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-foreground">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><a href="#why" className="hover:text-foreground">Why Digital</a></li>
            <li><a href="#about" className="hover:text-foreground">Why Praavi</a></li>
            <li><a href="#lead" className="hover:text-foreground">Free Consultation</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-foreground">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-[#ff7a1a]" /><span>praavi.consultants@gmail.com</span></li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-[#ff7a1a]" /><span>+91 9699369117</span></li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#ff7a1a]" />
              <span>1st Floor, Anand Complex, Solapur - Pune Hwy, near Ambika Jewellers, Loni Kalbhor, Pune, Maharashtra 412201</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-border pt-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Praavi Consultants. All rights reserved.
      </div>
    </footer>
  );
}

import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Loader2,
  Sparkles,
} from "lucide-react";

type Errors = Partial<Record<"name" | "phone" | "business" | "turnover", string>>;

const promises = [
  "Business online audit",
  "Practical growth suggestions",
  "Clear lead generation plan",
];

export function LeadForm() {
  const [form, setForm] = useState({ name: "", phone: "", business: "", turnover: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  function validate(): Errors {
    const e: Errors = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = "कृपया तुमचे नाव टाका";
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) e.phone = "कृपया 10-अंकी मोबाईल नंबर टाका";
    if (!form.business.trim()) e.business = "कृपया व्यवसायाचे नाव टाका";
    if (!form.turnover) e.turnover = "कृपया turnover निवडा";
    return e;
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setDone(true);
    }, 900);
  }

  return (
    <section id="lead" className="relative px-5 py-14 md:px-8 md:py-24">
      <div
        className="absolute inset-x-0 top-1/2 -z-10 mx-auto h-80 max-w-4xl -translate-y-1/2 rounded-full bg-accent/20 blur-3xl"
        aria-hidden
      />

      <div className="mx-auto max-w-6xl">
        <div className="reveal overflow-hidden rounded-[1.75rem] border border-white/10 bg-card/70 shadow-card-soft backdrop-blur-xl">
          <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
            <aside className="relative border-b border-white/10 bg-white/[0.035] p-7 md:p-10 lg:border-b-0 lg:border-r">
              <span className="inline-flex items-center gap-2 rounded-full bg-gradient-brand-soft px-4 py-2 text-xs font-bold text-white">
                <Sparkles className="h-3.5 w-3.5" />
                Free Consultation
              </span>

              <h2 className="mt-6 font-display text-3xl leading-tight text-white md:text-5xl">
                तुमचा व्यवसाय वाढवण्यासाठी{" "}
                <span className="text-gradient-brand">आजच माहिती भरा</span>
              </h2>

              <p className="mt-4 text-base leading-7 text-muted-foreground">
                आमची टीम तुमच्याशी संपर्क करून तुमच्या व्यवसायासाठी योग्य digital marketing strategy सांगेल.
              </p>

              <div className="mt-8 space-y-3">
                {promises.map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm font-semibold text-foreground/90">
                    <span className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-background/60">
                      <CheckCircle2 className="h-4 w-4 text-[#ff7a1a]" />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </aside>

            <div className="p-7 md:p-10">
              {done ? (
                <div className="grid min-h-[440px] place-items-center rounded-3xl border border-white/10 bg-background/35 p-8 text-center">
                  <div>
                    <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-brand shadow-brand">
                      <CheckCircle2 className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <h3 className="mt-5 text-2xl font-bold text-white">धन्यवाद!</h3>
                    <p className="mx-auto mt-2 max-w-md text-muted-foreground">
                      Praavi Consultants ची टीम लवकरच तुमच्याशी संपर्क करेल.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
                  <Field
                    label="Name"
                    placeholder="तुमचे नाव"
                    value={form.name}
                    onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                    error={errors.name}
                  />
                  <Field
                    label="Phone Number"
                    placeholder="9876543210"
                    inputMode="numeric"
                    maxLength={10}
                    value={form.phone}
                    onChange={(v) =>
                      setForm((f) => ({ ...f, phone: v.replace(/\D/g, "").slice(0, 10) }))
                    }
                    error={errors.phone}
                  />
                  <Field
                    label="Business Name"
                    placeholder="तुमच्या व्यवसायाचे नाव"
                    value={form.business}
                    onChange={(v) => setForm((f) => ({ ...f, business: v }))}
                    error={errors.business}
                    className="sm:col-span-2"
                  />
                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-bold text-foreground/90">
                      Business Net Turnover
                    </label>
                    <select
                      value={form.turnover}
                      onChange={(e) => setForm((f) => ({ ...f, turnover: e.target.value }))}
                      className="h-14 w-full rounded-2xl border border-white/10 bg-input/70 px-4 text-sm text-foreground outline-none transition-colors focus:border-primary"
                    >
                      <option value="">निवडा</option>
                      <option value="<5L">1 लाखापेक्षा कमी</option>
                      <option value="1-10L">1 - 10 लाख</option>
                      <option value="10-50L">10 - 50 लाख</option>
                      <option value="50L-1Cr">50 लाख - 1 कोटी</option>
                      <option value=">1Cr">1 कोटी पेक्षा जास्त</option>
                    </select>
                    {errors.turnover && (
                      <p className="mt-1.5 text-xs text-destructive">{errors.turnover}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group mt-2 inline-flex h-14 items-center justify-center gap-2 rounded-full bg-gradient-brand px-7 text-sm font-bold text-primary-foreground shadow-brand transition-all hover:-translate-y-0.5 disabled:opacity-80 sm:col-span-2"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        पाठवत आहे...
                      </>
                    ) : (
                      <>
                        <ClipboardCheck className="h-4 w-4" />
                        माझा व्यवसाय वाढवा
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  placeholder,
  value,
  onChange,
  error,
  className = "",
  inputMode,
  maxLength,
}: {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  className?: string;
  inputMode?: "numeric" | "text";
  maxLength?: number;
}) {
  return (
    <div className={className}>
      <label className="mb-2 block text-sm font-bold text-foreground/90">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        inputMode={inputMode}
        maxLength={maxLength}
        className="h-14 w-full rounded-2xl border border-white/10 bg-input/70 px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary"
      />
      {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
    </div>
  );
}

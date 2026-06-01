import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/910000000000?text=Hi%20Praavi%20Consultants%2C%20I%20want%20a%20free%20consultation"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full text-white shadow-brand transition-transform hover:-translate-y-0.5"
      style={{ background: "linear-gradient(135deg,#25D366,#128C7E)" }}
    >
      <span className="absolute inset-0 -z-10 rounded-full opacity-60 animate-glow"
            style={{ background: "linear-gradient(135deg,#25D366,#128C7E)", filter: "blur(14px)" }} />
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}

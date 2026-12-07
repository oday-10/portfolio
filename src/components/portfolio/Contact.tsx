import { useState } from "react";
import type { ReactNode, SyntheticEvent } from "react";
import { Mail, Send } from "lucide-react";
import { Reveal, SectionTitle } from "./Reveal";
import { useLanguage } from "../../lib/LanguageContext"; // 👈 استيراد مزود اللغة

// 👇 أيقونة LinkedIn المخصصة
function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/oday-shkir-457996433/", slug: "linkedin" },
  { label: "Email", href: "mailto:shkiroday@gmail.com", slug: "" },
];

const field = "w-full rounded-xl border border-border bg-background/50 px-4 py-3 outline-hidden transition-colors focus:border-primary";

export function Contact(): ReactNode {
  const { lang } = useLanguage(); // 👈 استخدام اللغة الحالية
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const onSubmit = async (e: SyntheticEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setStatus("sending");
    
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xljneqnq", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-3xl px-6 py-28">
      <SectionTitle 
        kicker="Get In Touch" 
        title={lang === "ar" ? "لنعمل معاً" : "Let's Work Together"} 
      />
      <Reveal>
        <form onSubmit={onSubmit} className="glass space-y-5 rounded-3xl p-8 md:p-10">
          <label className="block">
            <span className="mb-2 block text-sm text-muted-foreground">
              {lang === "ar" ? "الاسم" : "Name"}
            </span>
            <input required name="name" className={field} />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm text-muted-foreground">
              {lang === "ar" ? "البريد الإلكتروني" : "Email"}
            </span>
            <input required type="email" name="email" dir="ltr" className={field} />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm text-muted-foreground">
              {lang === "ar" ? "الرسالة" : "Message"}
            </span>
            <textarea required name="message" rows={5} className={field} />
          </label>
          
          <button 
            type="submit" 
            disabled={status === "sending"}
            className="btn-gold flex w-full items-center justify-center gap-2 rounded-xl py-4 font-semibold disabled:opacity-50"
          >
            <Send className="size-4" /> 
            {status === "sending" 
              ? (lang === "ar" ? "جاري الإرسال..." : "Sending...") 
              : (lang === "ar" ? "إرسال" : "Send")}
          </button>

          {status === "success" && (
            <p role="status" className="text-center text-sm text-primary">
              {lang === "ar" ? "شكراً لك! تم استلام رسالتك وسأرد قريباً." : "Thank you! Your message has been received and I will reply soon."}
            </p>
          )}
          {status === "error" && (
            <p role="status" className="text-center text-sm text-destructive">
              {lang === "ar" ? "حدث خطأ أثناء الإرسال. يرجى المحاولة مرة أخرى أو التواصل عبر البريد مباشرة." : "An error occurred while sending. Please try again or contact me directly via email."}
            </p>
          )}
        </form>
      </Reveal>
      
      <div className="mt-10 flex justify-center gap-4">
        {socials.map(({ label, href, slug }) => (
          <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer" className="glass grid size-12 place-items-center rounded-full transition-all hover:-translate-y-1 hover:text-primary hover:shadow-gold">
            {slug === "linkedin" ? (
              <LinkedinIcon className="size-5" />
            ) : slug === "" ? (
              <Mail className="size-5" />
            ) : null}
          </a>
        ))}
      </div>
    </section>
  );
}
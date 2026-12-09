import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { ArrowUp, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "../../lib/LanguageContext"; // 👈 استيراد مزود اللغة

export function Footer(): ReactNode {
  const { lang } = useLanguage(); // 👈 استخدام اللغة الحالية

  return (
    <footer className="border-t border-border py-10 text-center text-sm text-muted-foreground">
      <div className="mb-6 flex items-center justify-center gap-5">
        <a
          href="https://www.linkedin.com/in/oday-shkir-457996433/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-muted-foreground transition-colors hover:text-primary"
        >
          <Linkedin className="size-5" />
        </a>
        <a
          href="mailto:shkiroday@gmail.com"
          aria-label="Email"
          className="text-muted-foreground transition-colors hover:text-primary"
        >
          <Mail className="size-5" />
        </a>
      </div>

      <p>
        {lang === "ar" ? (
          <>صُمّم وطُوّر بشغف بواسطة <span dir="ltr" className="font-display text-primary">Oday Shuqair</span> © 2026</>
        ) : (
          <>Designed & built with passion by <span dir="ltr" className="font-display text-primary">Oday Shkir</span> © 2026</>
        )}
      </p>
    </footer>
  );
}

export function BackToTop(): ReactNode {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = (): void => {
      setShow(window.scrollY > 600);
    };
    window.addEventListener("scroll", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return (
    <button
      type="button"
      aria-label="العودة للأعلى"
      onClick={() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      className={`btn-gold fixed bottom-6 left-6 z-50 grid size-12 place-items-center rounded-full transition-all duration-500 ${show ? "opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
    >
      <ArrowUp className="size-5" />
    </button>
  );
}
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navLinks } from "./data";
import { useLanguage } from "../../lib/LanguageContext"; // 👈 استيراد مزود اللغة

export function Navbar(): ReactNode {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  const { lang, toggleLang } = useLanguage(); // 👈 استخدام مزود اللغة

  useEffect(() => {
    const onScroll = (): void => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const toggleTheme = (): void => {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle("dark", !next);
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "glass py-3" : "py-6"}`}>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <a href="#home" dir="ltr" className="font-display text-xl font-bold tracking-wider">
          <span className="text-gradient-gold">OS</span>
          <span className="text-primary">.</span>
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                {lang === "ar" ? l.label : (l.labelEn || l.label)} {/* 👈 عرض النص حسب اللغة */}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          {/* 👇 زر تبديل اللغة */}
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language"
            className="glass grid size-10 place-items-center rounded-full text-xs font-bold text-primary transition-transform hover:scale-110"
          >
            {lang === "ar" ? "EN" : "ع"}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="glass grid size-10 place-items-center rounded-full transition-transform hover:scale-110"
          >
            {light ? <Moon className="size-4 text-primary" /> : <Sun className="size-4 text-primary" />}
          </button>
          <a href="/cv.pdf" download className="btn-gold hidden rounded-full px-5 py-2 text-sm font-semibold md:inline-block">
            {lang === "ar" ? "تحميل السيرة الذاتية" : "Download CV"}
          </a>
          <button
            type="button"
            aria-label="Menu"
            onClick={() => {
              setOpen(!open);
            }}
            className="glass grid size-10 place-items-center rounded-full md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="glass mx-6 mt-3 rounded-2xl p-4 md:hidden">
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => {
                setOpen(false);
              }}
              className="block py-2 text-muted-foreground hover:text-primary"
            >
              {lang === "ar" ? l.label : (l.labelEn || l.label)} {/* 👈 عرض النص حسب اللغة */}
            </a>
          ))}
          <a href="/cv.pdf" download className="btn-gold mt-2 block rounded-full px-5 py-2 text-center text-sm font-semibold">
            {lang === "ar" ? "تحميل السيرة الذاتية" : "Download CV"}
          </a>
        </div>
      )}
    </header>
  );
}
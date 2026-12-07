import type { ReactNode } from "react";
import { heroStack, icon } from "./data";
import { useLanguage } from "../../lib/LanguageContext"; // 👈 استيراد مزود اللغة

export function Hero(): ReactNode {
  const { lang } = useLanguage(); // 👈 استخدام اللغة الحالية

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="pointer-events-none absolute inset-0 bg-hero" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-[640px] -translate-1/2 opacity-60 max-md:size-[380px]">
        <div className="absolute inset-0 rounded-full border border-primary/15" />
        <div className="absolute inset-[18%] rounded-full border border-primary/10" />
        <div className="orbit absolute inset-0">
          {heroStack.map((t, i) => {
            const angle = (360 / heroStack.length) * i;
            return (
              <div
                key={t.slug}
                className="absolute top-1/2 left-1/2"
                style={{ transform: `rotate(${angle}deg) translateY(-50%) translateX(min(300px, 45vw))` }}
              >
                <div style={{ transform: `rotate(${-angle}deg)` }}>
                  <div className="orbit-counter glass glow-gold grid size-16 place-items-center rounded-2xl max-md:size-12">
                    <img src={icon(t.slug)} alt={t.name} className="size-8 max-md:size-6" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <p className="animate-in fade-in slide-in-from-bottom-4 duration-1000 glass mx-auto mb-8 w-fit rounded-full px-5 py-2 text-sm text-primary">
          {lang === "ar" ? "✦ متاح لمشاريع جديدة" : "✦ Available for new projects"}
        </p>
        <h1 dir="ltr" className="animate-in fade-in slide-in-from-bottom-6 duration-1000 font-display text-5xl leading-tight font-bold md:text-7xl lg:text-8xl">
          <span className="text-gradient-gold">Oday Shkir</span>
          <span className="mt-2 block text-3xl font-medium text-foreground/90 md:text-5xl">
            {lang === "ar" ? "مطور ويب متكامل" : "Full-Stack Developer"}
          </span>
        </h1>
        <p className="animate-in fade-in duration-1000 mx-auto mt-8 max-w-2xl text-lg text-muted-foreground md:text-xl">
          {lang === "ar" ? (
            <>أبني تجارب رقمية فاخرة باستخدام <span dir="ltr" className="text-primary">Django</span> و{" "}<span dir="ltr" className="text-primary">React</span></>
          ) : (
            <>I build premium digital experiences using <span dir="ltr" className="text-primary">Django</span> & <span dir="ltr" className="text-primary">React</span></>
          )}
        </p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <a href="#projects" className="btn-gold rounded-full px-8 py-4 font-semibold">
            {lang === "ar" ? "شاهد أعمالي" : "View My Work"}
          </a>
          <a href="#contact" className="glass rounded-full px-8 py-4 font-semibold transition-colors hover:border-primary hover:text-primary">
            {lang === "ar" ? "تواصل معي" : "Contact Me"}
          </a>
        </div>
      </div>
    </section>
  );
}
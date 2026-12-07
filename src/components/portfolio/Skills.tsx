import type { ReactNode } from "react";
import { backendSkills, frontendSkills, icon } from "./data";
import type { Tech } from "./data";
import { Reveal, SectionTitle } from "./Reveal";
import { useLanguage } from "../../lib/LanguageContext"; // 👈 استيراد مزود اللغة

function Group({ title, items }: { title: string; items: Array<Tech> }): ReactNode {
  return (
    <div className="glass rounded-3xl p-8">
      <h3 className="mb-6 text-xl font-bold text-primary">{title}</h3>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {items.map((s) => (
          <div key={s.name} className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-card/40 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-gold">
            <img src={icon(s.slug)} alt="" className="size-9 transition-transform duration-500 group-hover:rotate-12" />
            <span dir="ltr" className="font-display text-sm">{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Skills(): ReactNode {
  const { lang } = useLanguage(); // 👈 استخدام اللغة الحالية
  const all = [...backendSkills, ...frontendSkills];

  return (
    <section id="skills" className="py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle 
          kicker="Tech Stack" 
          title={lang === "ar" ? "المهارات التقنية" : "Technical Skills"} 
        />
      </div>
      <div dir="ltr" className="marquee-mask mb-16 overflow-hidden">
        <div className="marquee flex w-max gap-6">
          {[...all, ...all].map((s, i) => (
            <div key={`${s.name}-${String(i)}`} className="glass flex items-center gap-3 rounded-full px-6 py-3">
              <img src={icon(s.slug)} alt="" className="size-5" />
              <span className="font-display text-sm whitespace-nowrap">{s.name}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-2">
        <Reveal>
          <Group 
            title={lang === "ar" ? "الواجهة الخلفية — Backend" : "Backend"} 
            items={backendSkills} 
          />
        </Reveal>
        <Reveal delay={150}>
          <Group 
            title={lang === "ar" ? "الواجهة الأمامية — Frontend" : "Frontend"} 
            items={frontendSkills} 
          />
        </Reveal>
      </div>
    </section>
  );
}
import type { ReactNode } from "react";
import { Reveal, SectionTitle } from "./Reveal";

const stats = [
  { v: "Django", l: "خوادم قوية" },
  { v: "React", l: "واجهات أنيقة" },
  { v: "APIs", l: "تكامل الأنظمة" },
];

export function About(): ReactNode {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-28">
      <SectionTitle kicker="About Me" title="من أنا" />
      <Reveal>
        <div className="glass relative overflow-hidden rounded-3xl p-8 md:p-14">
          <div className="absolute -top-24 -left-24 size-64 rounded-full bg-primary/20 blur-3xl" />
          <p className="relative text-lg leading-loose md:text-xl">
            أنا مهندس أتمتة وحواسيب من سوريا. متخصص في بناء تطبيقات متكاملة مع تركيز على الأداء والواجهات النظيفة. أعمل
            بشكل أساسي مع <span dir="ltr" className="text-primary">Django</span> و
            <span dir="ltr" className="text-primary">React</span>، ولدي خبرة واسعة في{" "}
            <span className="text-primary">تكامل واجهات البرمجة (API Integration)</span>.
          </p>
          <div className="relative mt-10 grid grid-cols-3 gap-4">
            {stats.map((s) => (
              <div key={s.v} className="rounded-2xl border border-primary/20 p-4 text-center">
                <p dir="ltr" className="font-display text-xl font-bold text-gradient-gold md:text-2xl">{s.v}</p>
                <p className="mt-1 text-xs text-muted-foreground md:text-sm">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

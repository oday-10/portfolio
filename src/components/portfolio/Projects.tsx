import type { ReactNode } from "react";
import { useState } from "react";
import { Code2, ExternalLink, Truck } from "lucide-react";
import { Reveal, SectionTitle } from "./Reveal";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { useLanguage } from "../../lib/LanguageContext"; // 👈 استيراد مزود اللغة

const tags = ["Django", "React", "Tailwind", "PostgreSQL", "JWT", "Render"];

// 👇 صور متجر العطور مع عناوين باللغتين
const projectImages = [
  { src: "/perfume/picture_1.png", alt: "الصفحة الرئيسية لمتجر العطور", altEn: "Perfume Store Homepage" },
  { src: "/perfume/picture_2.png", alt: "صفحة المنتجات", altEn: "Products Page" },
  { src: "/perfume/picture_3.png", alt: "سلة المشتريات", altEn: "Shopping Cart" },
  { src: "/perfume/picture_4.png", alt: "صفحة الدفع", altEn: "Checkout Page" },
];

function StoreMockup({ onOpen, lang }: { onOpen: (i: number) => void; lang: "ar" | "en" }): ReactNode {
  return (
    <div className="grid grid-cols-2 gap-3 p-4">
      {projectImages.map((img, i) => (
        <figure key={i} className="group/img overflow-hidden rounded-xl border border-primary/20 bg-card">
          <button
            type="button"
            onClick={() => onOpen(i)}
            className="block aspect-video w-full overflow-hidden"
            aria-label={lang === "ar" ? `عرض ${img.alt}` : `View ${img.altEn}`}
          >
            <img
              src={img.src}
              alt={lang === "ar" ? img.alt : img.altEn}
              loading="lazy"
              decoding="async"
              width={800}
              height={450}
              className="h-full w-full object-cover transition-transform duration-500 group-hover/img:scale-110"
            />
          </button>
          <figcaption className="bg-card/80 px-3 py-2 text-center text-xs text-muted-foreground">
            {lang === "ar" ? img.alt : img.altEn}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Projects(): ReactNode {
  const { lang } = useLanguage(); // 👈 استخدام اللغة الحالية
  const [index, setIndex] = useState(-1);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
      <SectionTitle kicker="Featured Work" title={lang === "ar" ? "أبرز المشاريع" : "Featured Projects"} />
      <Reveal>
        <article className="glass group grid gap-10 rounded-3xl p-6 md:p-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div className="overflow-hidden rounded-2xl border border-primary/20 shadow-gold transition-transform duration-700 group-hover:-translate-y-2">
            <div className="flex gap-1.5 bg-muted px-4 py-3">
              <span className="size-2.5 rounded-full bg-destructive/70" />
              <span className="size-2.5 rounded-full bg-primary/70" />
              <span className="size-2.5 rounded-full bg-chart-2/70" />
            </div>
            <div className="transition-transform duration-700 group-hover:scale-105">
              <StoreMockup onOpen={setIndex} lang={lang} />
            </div>
          </div>
          <div>
            <p className="text-sm text-primary">{lang === "ar" ? "المشروع الرئيسي" : "Main Project"}</p>
            <h3 className="mt-2 text-3xl font-bold">{lang === "ar" ? "متجر العطور الإلكتروني" : "E-Commerce Perfume Store"}</h3>
            <p className="mt-5 leading-loose text-muted-foreground">
              {lang === "ar" ? (
                <>منصة تجارة إلكترونية متكاملة مبنية باستخدام <span dir="ltr">Django REST Framework</span> و{" "}<span dir="ltr">React</span>، مع مصادقة <span dir="ltr">JWT</span> وقاعدة بيانات <span dir="ltr">PostgreSQL</span>.</>
              ) : (
                <>A full-stack e-commerce platform built with <span dir="ltr">Django REST Framework</span> and <span dir="ltr">React</span>, featuring <span dir="ltr">JWT</span> authentication and a <span dir="ltr">PostgreSQL</span> database.</>
              )}
            </p>
            <ul dir="ltr" className="mt-6 flex flex-wrap justify-end gap-2">
              {tags.map((t) => (
                <li key={t} className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-display text-xs text-primary">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://perfume-shop-cwmj.onrender.com" className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold">
                <ExternalLink className="size-4" /> {lang === "ar" ? "عرض مباشر" : "Live Demo"}
              </a>
            </div>
          </div>
        </article>
      </Reveal>

      <Lightbox
        open={index >= 0}
        close={() => setIndex(-1)}
        index={index}
        slides={projectImages.map((img) => ({ src: img.src, alt: lang === "ar" ? img.alt : img.altEn }))}
      />

      <Reveal delay={150}>
        <article className="glass mt-8 flex flex-col items-center gap-6 rounded-3xl border-dashed p-10 text-center md:flex-row md:text-start">
          <div className="glow-gold grid size-20 shrink-0 place-items-center rounded-2xl bg-primary/10">
            <Truck className="size-9 text-primary" />
          </div>
          <div className="min-w-0">
            <h3 className="text-2xl font-bold">{lang === "ar" ? "تطبيق التوصيل" : "Delivery App"}</h3>
            <p className="mt-2 text-muted-foreground">
              {lang === "ar" ? "منصة لإدارة الطلبات وتتبع السائقين لحظياً — قيد التطوير قريباً." : "A platform for order management and real-time driver tracking — coming soon."}
            </p>
          </div>
          <span className="rounded-full border border-primary/30 px-4 py-1 text-xs text-primary md:ms-auto">
            {lang === "ar" ? "قريباً" : "Coming Soon"}
          </span>
        </article>
      </Reveal>
    </section>
  );
}
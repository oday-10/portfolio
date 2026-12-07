import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (el === null) {
      return (): void => {};
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
    };
  }, []);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ease-out ${shown ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
    >
      {children}
    </div>
  );
}

export function SectionTitle({ kicker, title }: { kicker: string; title: string }): ReactNode {
  return (
    <Reveal>
      <div className="mb-14 text-center">
        <p dir="ltr" className="font-display text-xs tracking-[0.4em] text-primary uppercase">
          {kicker}
        </p>
        <h2 className="mt-3 text-3xl font-bold md:text-5xl">{title}</h2>
        <div className="mx-auto mt-5 h-px w-24 bg-linear-to-r from-transparent via-primary to-transparent" />
      </div>
    </Reveal>
  );
}

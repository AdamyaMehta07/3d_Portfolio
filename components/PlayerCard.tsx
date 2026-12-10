"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { card, profile } from "@/data/resume";

function CountUp({ to, delay }: { to: number; delay: number }) {
  const [v, setV] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(to);
      return;
    }
    let raf = 0;
    const t = setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / 900, 1);
        setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
    };
  }, [to, delay]);

  return <>{v}</>;
}

export default function PlayerCard() {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.45 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`card-stage ${seen ? "is-in" : ""}`}>
      <div className="card-beam" aria-hidden />

      <div className="card">
        <div className="card-edge">
          <div className="card-face">
            {/* top row: rating + position */}
            <div className="absolute left-5 top-6 z-10 leading-none">
              <div className="font-display text-6xl text-lime">
                {seen ? <CountUp to={card.ovr} delay={500} /> : 0}
              </div>
              <div className="mt-1 text-xs tracking-[0.25em]">{card.position}</div>
              <div className="mt-3 h-px w-8 bg-lime/60" />
              <div className="mt-2 text-[10px] tracking-[0.25em] text-bone/60">
                {card.club}
              </div>
            </div>

            {/* portrait */}
            <div className="card-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.portrait} alt="Adamya Mehta" />
              <div className="card-tint" />
            </div>

            {/* name + stats */}
            <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-7">
              <h3 className="font-display text-3xl uppercase leading-none tracking-wide">
                {profile.name}
              </h3>
              <div className="my-3 h-px bg-lime/50" />
              <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
                {card.stats.map((s, i) => (
                  <li
                    key={s.key}
                    className="card-stat flex items-baseline gap-2"
                    style={{ "--i": i } as CSSProperties}
                  >
                    <span className="font-display text-xl text-lime w-8 text-right">
                      {seen ? <CountUp to={s.value} delay={1100 + i * 120} /> : 0}
                    </span>
                    <span className="text-xs tracking-[0.2em]">{s.key}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-shine" aria-hidden />
          </div>
        </div>
      </div>
    </div>
  );
}
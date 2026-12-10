"use client";

import dynamic from "next/dynamic";
import { orbits } from "@/data/resume";

const SkillsScene = dynamic<{ active: boolean }>(
  () => import("./SkillsScene"),
  { ssr: false }
);


export default function Skills() {
  return (
    <section className="relative z-10 px-8 py-[calc(var(--bar)+4rem)]">
      <p className="text-lime">REEL 01 / SCENE 05 / SPECIAL EFFECTS</p>
      <h2 className="mt-6 font-display text-[11vw] uppercase leading-[0.9] md:text-[7vw]">
        The <span className="text-lime">toolkit</span>
      </h2>

      <div className="mt-10 grid items-center gap-10 md:grid-cols-[1fr_1.6fr]">
        <ul className="space-y-6">
          {orbits.map((o, k) => (
            <li key={o.name} className="border-t border-bone/20 pt-4">
              <p className="text-[11px] uppercase tracking-[0.25em] text-lime">
                Ring 0{k + 1} / {o.name}
              </p>
              <p className="mt-2 text-bone/80">{o.items.join(", ")}</p>
            </li>
          ))}
        </ul>

        <div className="h-[70vw] max-h-[620px] md:h-[600px]">
          <SkillsScene active={true} />
        </div>
      </div>
    </section>
  );
}
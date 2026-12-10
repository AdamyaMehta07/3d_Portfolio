import type { CSSProperties } from "react";
import { profile } from "@/data/resume";
import HeroSceneLoader from "@/components/HeroSceneLoader";
import PlayerCard from "@/components/PlayerCard";
import Timecode from "@/components/Timecode";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

const facts = [
  { v: "1.5+", l: "Years shipping" },
  { v: "2", l: "Live AI SaaS" },
  { v: "200+", l: "Daily readers" },
];

export default function Home() {
  const [role, focus, how] = profile.tagline;

  return (
    <>
      <HeroSceneLoader />
      <main className="relative z-10 min-h-svh px-8 pt-[calc(var(--bar)+2rem)] pb-[calc(var(--bar)+2rem)] flex flex-col justify-between pointer-events-none">
        <p className="fade-in text-lime" style={i(0)}>
          REEL 01 / SCENE 01
        </p>

        <div
          className="fade-in absolute right-6 top-1/2 flex -translate-y-1/2 items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-bone/50 [writing-mode:vertical-rl]"
          style={i(5)}
        >
          Scroll
          <span className="h-12 w-px bg-lime/60" />
        </div>

        <div>
          <h1 className="font-display text-[18vw] leading-[0.85] uppercase">
            <span className="reveal-line" style={i(0)}>
              <span>Adamya</span>
            </span>
            <span className="reveal-line" style={i(1)}>
              <span className="text-lime">
                <span className="glitch" data-text="Mehta">
                  Mehta
                </span>
              </span>
            </span>
          </h1>
          <p
            className="fade-in mt-6 max-w-md uppercase tracking-widest text-sm"
            style={i(3)}
          >
            {role} <span className="text-lime">{focus}</span> {how}
          </p>
        </div>

        <div
          className="fade-in flex items-end justify-between gap-8 text-[11px] uppercase tracking-[0.2em] text-bone/60"
          style={i(4)}
        >
          <Timecode />
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-right">
            <dt className="text-bone/40">Directed by</dt>
            <dd>Adamya Mehta</dd>
            <dt className="text-bone/40">Shot on</dt>
            <dd>Next.js / R3F</dd>
            <dt className="text-bone/40">Location</dt>
            <dd>Ujjain, MP</dd>
            <dt className="text-bone/40">Now</dt>
            <dd className="text-lime">Founding Engineer</dd>
          </dl>
        </div>
      </main>

      <section className="relative z-10 min-h-screen px-8 py-[calc(var(--bar)+2rem)] pointer-events-none grid items-center gap-12 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-lime">REEL 01 / SCENE 02 / CAST</p>
          <h2 className="font-display text-[11vw] md:text-[7vw] leading-[0.9] uppercase mt-6">
            Now <span className="text-lime">playing</span>
          </h2>
          <p className="mt-6 max-w-md text-bone/80">{profile.summary}</p>

          <dl className="mt-10 grid max-w-lg grid-cols-3 border-t border-bone/20">
            {facts.map((f) => (
              <div key={f.l} className="border-b border-r border-bone/20 py-5 pr-4 last:border-r-0 [&:not(:first-child)]:pl-4">
                <dt className="font-display text-5xl leading-none text-lime md:text-6xl">
                  {f.v}
                </dt>
                <dd className="mt-2 text-[10px] uppercase tracking-[0.2em] text-bone/60">
                  {f.l}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 text-[11px] uppercase tracking-[0.25em] text-bone/50">
            Founding engineer, Ujjain Samachar
          </p>
        </div>
        <div className="md:justify-self-center">
          <PlayerCard />
        </div>
      </section>

      <Projects />
      <Experience />
      <Skills />
      <Contact />
    </>
  );
}
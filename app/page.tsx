import type { CSSProperties } from "react";
import { profile } from "@/data/resume";
import HeroSceneLoader from "@/components/HeroSceneLoader";
import PlayerCard from "@/components/PlayerCard";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export default function Home() {
  const [role, focus, how] = profile.tagline;

  return (
    <>
      <HeroSceneLoader />
      <main className="relative z-10 min-h-screen px-8 pt-[calc(var(--bar)+2rem)] pb-[calc(var(--bar)+2rem)] flex flex-col justify-between pointer-events-none">
        <p className="fade-in text-lime" style={i(0)}>
          REEL 01 / SCENE 01
        </p>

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

        <p className="fade-in opacity-60" style={i(4)}>
          00:00:00:00
        </p>
      </main>

      <section className="relative z-10 min-h-screen px-8 py-[calc(var(--bar)+4rem)] pointer-events-none grid items-center gap-12 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-lime">REEL 01 / SCENE 02 / CAST</p>
          <h2 className="font-display text-[11vw] md:text-[7vw] leading-[0.9] uppercase mt-6">
            Now <span className="text-lime">playing</span>
          </h2>
          <p className="mt-6 max-w-md text-bone/80">{profile.summary}</p>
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
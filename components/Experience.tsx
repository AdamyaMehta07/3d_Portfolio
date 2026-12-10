import { experience } from "@/data/resume";

export default function Experience() {
  return (
    <section className="relative z-10 px-8 py-[calc(var(--bar)+4rem)]">
      <p className="text-lime">REEL 01 / SCENE 04 / FILMOGRAPHY</p>
      <h2 className="mt-6 font-display text-[11vw] uppercase leading-[0.9] md:text-[7vw]">
        Past <span className="text-lime">credits</span>
      </h2>

      <ol className="mt-16 border-b border-bone/20">
        {experience.map((e, k) => (
          <li
            key={e.company}
            className="group grid gap-6 border-t border-bone/20 py-10 md:grid-cols-[11rem_1fr_1.3fr] md:gap-10"
          >
            <div className="text-[11px] uppercase tracking-[0.25em] text-bone/50">
              <p>{e.period}</p>
              <p className="mt-1">{e.place}</p>
              {k === 0 && (
                <p className="mt-4 flex items-center gap-2 text-lime">
                  <span className="rec-dot inline-block size-1.5 rounded-full bg-lime" />
                  Now playing
                </p>
              )}
            </div>

            <div>
              <h3 className="font-display text-4xl uppercase leading-none transition-colors group-hover:text-lime md:text-5xl">
                {e.role}
              </h3>
              <p className="mt-3 text-sm uppercase tracking-[0.2em] text-lime">
                {e.company}
              </p>
            </div>

            <ul className="space-y-2 text-bone/80">
              {e.points.map((pt) => (
                <li key={pt} className="flex gap-3">
                  <span className="text-lime">/</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
import { projects } from "@/data/resume";
import ProjectGallery from "./ProjectGallery";

export default function Projects() {
  return (
    <section className="relative z-10 px-8 py-[calc(var(--bar)+4rem)]">
      <p className="text-lime">REEL 01 / SCENE 03 / FEATURE PRESENTATION</p>
      <h2 className="mt-6 font-display text-[11vw] uppercase leading-[0.9] md:text-[7vw]">
        Three <span className="text-lime">films</span>
      </h2>

      <div className="mt-16 space-y-32">
        {projects.map((p, k) => (
          <article
            key={p.id}
            className="grid items-start gap-10 md:grid-cols-[1fr_1.5fr]"
          >
            <div className={k % 2 ? "md:order-2" : ""}>
              <p className="text-[11px] uppercase tracking-[0.25em] text-bone/50">
                Film {p.id}
              </p>
              <h3 className="mt-2 font-display text-5xl uppercase leading-none md:text-6xl">
                {p.title}
              </h3>

              <div className="mt-8 font-display text-[22vw] leading-[0.8] text-lime md:text-[10vw]">
                {p.stat.value}
              </div>
              <p className="mt-2 text-xs uppercase tracking-[0.25em]">
                {p.stat.label}
              </p>

              <p className="mt-8 max-w-sm text-bone/80">{p.blurb}</p>

              <ul className="mt-6 flex flex-wrap gap-2 text-[11px] uppercase tracking-widest">
                {p.stack.map((s) => (
                  <li key={s} className="border border-bone/25 px-2 py-1">
                    {s}
                  </li>
                ))}
              </ul>

              <div className="pointer-events-auto mt-8 flex gap-6 text-sm uppercase tracking-[0.2em]">
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  className="text-lime underline underline-offset-4 hover:text-bone"
                >
                  Live ↗
                </a>
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4 hover:text-lime"
                >
                  Repo ↗
                </a>
              </div>
            </div>

            <div className={k % 2 ? "md:order-1" : ""}>
              <ProjectGallery
                slug={p.slug}
                count={p.count}
                ext={p.ext}
                title={p.title}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
"use client";

import Image from "next/image";
import { useState } from "react";

type Props = { slug: string; count: number; ext: string; title: string };

const pad = (n: number) => String(n).padStart(2, "0");

export default function ProjectGallery({ slug, count, ext, title }: Props) {
  const [idx, setIdx] = useState(0);
  const src = (n: number) => `/images/projects/${slug}${n + 1}.${ext}`;
  const go = (d: number) => setIdx((idx + d + count) % count);

  return (
    <div className="gallery pointer-events-auto">
      <div className="relative aspect-[16/10] overflow-hidden border border-lime/40 bg-black">
        <Image
          key={idx}
          src={src(idx)}
          alt={`${title} screenshot ${idx + 1}`}
          fill
          sizes="(min-width: 768px) 55vw, 90vw"
          className="shot object-cover object-top"
        />
        <div className="shot-tint" aria-hidden />

        <span className="absolute left-3 top-3 bg-ink/80 px-2 py-1 text-[10px] uppercase tracking-[0.25em] text-lime">
          Frame {pad(idx + 1)}/{pad(count)}
        </span>

        <div className="absolute bottom-3 right-3 flex gap-2">
          <button
            onClick={() => go(-1)}
            aria-label="Previous frame"
            className="bg-ink/80 px-3 py-1 text-lime transition-colors hover:bg-lime hover:text-ink"
          >
            ←
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next frame"
            className="bg-ink/80 px-3 py-1 text-lime transition-colors hover:bg-lime hover:text-ink"
          >
            →
          </button>
        </div>
      </div>

      <div className="mt-2 flex gap-2 overflow-x-auto pb-2">
        {Array.from({ length: count }, (_, n) => (
          <button
            key={n}
            onClick={() => setIdx(n)}
            aria-label={`Show frame ${n + 1}`}
            className={`relative aspect-video w-24 shrink-0 overflow-hidden border transition-opacity ${
              n === idx ? "border-lime" : "border-bone/20 opacity-50 hover:opacity-100"
            }`}
          >
            <Image
              src={src(n)}
              alt=""
              fill
              sizes="96px"
              className="object-cover object-top"
            />
            <span className="absolute bottom-0 left-0 bg-ink/80 px-1 text-[9px] text-lime">
              {pad(n + 1)}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
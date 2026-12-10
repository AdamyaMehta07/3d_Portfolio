"use client";

import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Timecode() {
  const [f, setF] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const id = setInterval(
      () => setF(Math.floor((performance.now() - start) / (1000 / 24))),
      1000 / 24
    );
    return () => clearInterval(id);
  }, []);

  const frames = f % 24;
  const s = Math.floor(f / 24) % 60;
  const m = Math.floor(f / 24 / 60) % 60;
  const h = Math.floor(f / 24 / 3600);

  return (
    <span>
      {pad(h)}:{pad(m)}:{pad(s)}:{pad(frames)}
    </span>
  );
}
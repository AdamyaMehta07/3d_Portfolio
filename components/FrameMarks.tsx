const mark = "pointer-events-none fixed z-30 size-5 border-lime/70";

export default function FrameMarks() {
  return (
    <div aria-hidden>
      <span className={`${mark} left-4 top-[calc(var(--bar)+1rem)] border-l border-t`} />
      <span className={`${mark} right-4 top-[calc(var(--bar)+1rem)] border-r border-t`} />
      <span className={`${mark} bottom-[calc(var(--bar)+1rem)] left-4 border-b border-l`} />
      <span className={`${mark} bottom-[calc(var(--bar)+1rem)] right-4 border-b border-r`} />
    </div>
  );
}
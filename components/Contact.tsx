"use client";

import { useState } from "react";
import { profile } from "@/data/resume";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full border border-bone/25 bg-ink px-3 py-3 text-bone outline-none transition-colors placeholder:text-bone/30 focus:border-lime";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          subject: `Portfolio message from ${data.get("name")}`,
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          botcheck: data.get("botcheck"),
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="relative z-10 px-8 pt-[calc(var(--bar)+4rem)] pb-[calc(var(--bar)+3rem)]">
      <p className="text-lime">REEL 01 / SCENE 06 / END CREDITS</p>
      <h2 className="mt-6 font-display text-[11vw] uppercase leading-[0.9] md:text-[7vw]">
        Let&apos;s make the <span className="text-lime">sequel</span>
      </h2>

      <div className="mt-14 grid gap-14 md:grid-cols-[1fr_1.2fr]">
        {/* credits */}
        <dl className="space-y-8 text-sm uppercase tracking-[0.2em]">
          <div>
            <dt className="text-bone/40">Mail</dt>
            <dd className="mt-1">
              <a href={`mailto:${profile.email}`} className="text-lime underline underline-offset-4 hover:text-bone">
                {profile.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-bone/40">GitHub</dt>
            <dd className="mt-1">
              <a href={profile.github} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-lime">
                AdamyaMehta07 ↗
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-bone/40">LinkedIn</dt>
            <dd className="mt-1">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-lime">
                adamya-mehta ↗
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-bone/40">Phone</dt>
            <dd className="mt-1">{profile.phone}</dd>
          </div>
          <div>
            <a
              href={profile.resume}
              download
              className="inline-block border border-lime px-5 py-3 text-lime transition-colors hover:bg-lime hover:text-ink"
            >
              Download resume ↓
            </a>
          </div>
        </dl>

        {/* form */}
        <form onSubmit={onSubmit} className="space-y-4">
          {/* honeypot: bots fill this, humans never see it */}
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

          <label className="block">
            <span className="text-[11px] uppercase tracking-[0.25em] text-bone/50">Name</span>
            <input name="name" required maxLength={80} className={`${field} mt-2`} placeholder="Your name" />
          </label>
          <label className="block">
            <span className="text-[11px] uppercase tracking-[0.25em] text-bone/50">Email</span>
            <input name="email" type="email" required maxLength={120} className={`${field} mt-2`} placeholder="you@company.com" />
          </label>
          <label className="block">
            <span className="text-[11px] uppercase tracking-[0.25em] text-bone/50">Message</span>
            <textarea name="message" required rows={5} maxLength={2000} className={`${field} mt-2 resize-none`} placeholder="Tell me about the role or project" />
          </label>

          <button
            type="submit"
            disabled={status === "sending"}
            className="bg-lime px-6 py-3 text-sm uppercase tracking-[0.2em] text-ink transition-opacity hover:opacity-80 disabled:opacity-50"
          >
            {status === "sending" ? "Sending..." : "Send message"}
          </button>

          <p aria-live="polite" className="min-h-5 text-sm">
            {status === "sent" && <span className="text-lime">Sent. I&apos;ll reply soon.</span>}
            {status === "error" && (
              <span className="text-bone/80">
                Could not send. Mail me directly at{" "}
                <a className="text-lime underline" href={`mailto:${profile.email}`}>{profile.email}</a>
              </span>
            )}
          </p>
        </form>
      </div>

      <p className="mt-24 text-center font-display text-6xl uppercase tracking-widest text-bone/80 md:text-8xl">
        The <span className="text-lime">end</span>
      </p>
      <p className="mt-4 text-center text-[10px] uppercase tracking-[0.3em] text-bone/40">
        Directed by Adamya Mehta / Shot on Next.js + R3F / 2026
      </p>
    </section>
  );
}
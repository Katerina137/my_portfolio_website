"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import { projects } from "@/data/projects";
import { Reveal } from "./Reveal";
import { Em, Eyebrow } from "./ui";

const pad = (n: number) => String(n).padStart(2, "0");
const ease = [0.2, 0.7, 0.2, 1] as const;

export function Work() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const total = projects.length;
  const current = projects[active];
  const num = pad(active + 1);

  const go = (i: number, focus = false) => {
    const next = (i + total) % total;
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onTabKey = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step) {
      e.preventDefault();
      go(active + step, true);
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      go(e.key === "Home" ? 0 : total - 1, true);
    }
  };

  return (
    <section id="work" className="wrap section-y">
      <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-4">
          <Eyebrow>01 — selected work</Eyebrow>
          <h2 className="h2-display">
            Things I’ve built, <Em>opened as files.</Em>
          </h2>
        </div>
        <Eyebrow>
          {num} / {pad(total)}
        </Eyebrow>
      </Reveal>

      <Reveal className="overflow-hidden rounded-[20px] border border-line bg-surface">
        <div
          role="tablist"
          aria-label="Projects"
          onKeyDown={onTabKey}
          className="flex gap-1.5 overflow-x-auto border-b border-line bg-tabbar p-2.5"
        >
          {projects.map((p, i) => {
            const selected = i === active;
            return (
              <button
                key={p.file}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={`tab-${i}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="project-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => go(i)}
                className={`relative min-h-11 flex-none cursor-pointer rounded-[10px] px-4 py-2.5 font-mono text-[13px] transition-colors duration-200 ${
                  selected ? "text-inverse" : "text-ink-2 hover:bg-pill"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="tab-highlight"
                    className="absolute inset-0 rounded-[10px] bg-ink"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <span className="relative">{p.file}</span>
              </button>
            );
          })}
        </div>

        <div id="project-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="flex flex-wrap">
          <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-6 p-[clamp(28px,4vw,56px)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.file}
                className="flex flex-1 flex-col gap-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[13px] text-muted">
                  <span>
                    {num} · {current.kind}
                  </span>
                  <span className="rounded-full bg-pill px-3 py-1.5 text-pill-ink">{current.status}</span>
                </div>
                <h3 className="m-0 font-display text-[clamp(34px,4vw,56px)] leading-none font-medium tracking-[-0.04em]">
                  {current.title}
                </h3>
                <p className="m-0 max-w-[560px] text-[17px] leading-[1.65] text-ink-2">{current.desc}</p>
                <div className="border-t border-line-soft pt-5 font-mono text-[13px] text-ink-2">
                  <span className="text-muted">role ·</span> {current.role}
                </div>
                <div className="flex flex-wrap gap-2">
                  {current.stack.map((s) => (
                    <span key={s} className="rounded-full border border-line px-3 py-[7px] font-mono text-xs">
                      {s}
                    </span>
                  ))}
                </div>
                {current.links && current.links.length > 0 && (
                  <div className="flex flex-wrap gap-2.5">
                    {current.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-4 py-2.5 font-mono text-[13px] text-inverse transition-transform duration-300 hover:-translate-y-0.5"
                      >
                        {l.label}
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                          <path d="M7 17L17 7M8 7h9v9" />
                        </svg>
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ))}
                  </div>
                )}
                {!current.links?.length && current.linkNote && (
                  <span className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-dashed border-line px-4 py-2.5 font-mono text-[13px] text-muted">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-muted" />
                    {current.linkNote}
                  </span>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-auto flex gap-2.5 pt-3">
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => go(active - 1)}
                className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink transition-transform duration-300 hover:-translate-y-0.5"
              >
                <Chevron d="M15 18l-6-6 6-6" />
              </button>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => go(active + 1)}
                className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full bg-ink text-inverse transition-transform duration-300 hover:-translate-y-0.5"
              >
                <Chevron d="M9 18l6-6-6-6" />
              </button>
            </div>
          </div>

          <div
            className="flex min-w-0 flex-[1_1_460px] flex-col justify-center gap-4 p-[clamp(28px,4vw,56px)] font-mono text-xs text-ink-2 transition-colors duration-[400ms] sm:min-h-[420px]"
            style={{ backgroundColor: `var(--tint-${current.tint})` }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.file}
                initial={{ opacity: 0, y: 12, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.985 }}
                transition={{ duration: 0.3, ease }}
                className="flex flex-col gap-4"
              >
                {current.images && current.images.length > 0 ? (
                  <Gallery key={current.file} file={current.file} images={current.images} />
                ) : (
                  <>
                    <div className="overflow-hidden rounded-[14px] border border-ink/8 bg-surface shadow-[0_30px_60px_-40px_var(--c-shadow)]">
                      <div className="flex items-center justify-between border-b border-line-soft px-4 py-3 text-muted">
                        <span>~/projects/{current.file}</span>
                        <span>{current.lang}</span>
                      </div>
                      <pre className="m-0 overflow-x-auto px-5 py-[22px] text-[13.5px] leading-[1.75] whitespace-pre-wrap text-ink">
                        {current.snippet}
                      </pre>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span>fig. {num} — excerpt, simplified</span>
                      <span className="inline-flex items-center gap-2 rounded-full bg-surface/70 px-3 py-1.5 text-ink">
                        <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-ink" />
                        display incoming
                      </span>
                    </div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Gallery({ file, images }: { file: string; images: { src: string; alt: string }[] }) {
  const [shown, setShown] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const img = images[shown];
  const many = images.length > 1;
  const step = (d: number) => setShown((s) => (s + d + images.length) % images.length);

  const onDialogKey = (e: React.KeyboardEvent) => {
    if (!many) return;
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  return (
    <div className="flex flex-col gap-2.5">
      <div className="overflow-hidden rounded-[14px] border border-ink/8 bg-surface shadow-[0_30px_60px_-40px_var(--c-shadow)]">
        <div className="flex items-center justify-between border-b border-line-soft px-4 py-3 text-muted">
          <span>~/projects/{file.replace(/\.[^.]+$/, "")}/preview</span>
          {images.length > 1 && (
            <span>
              {shown + 1} / {images.length}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.showModal()}
          aria-label={`Enlarge screenshot: ${img.alt}`}
          className="group relative block aspect-[40/21] w-full cursor-zoom-in bg-pill"
        >
          <span className="pointer-events-none absolute right-3 bottom-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1.5 text-inverse opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
            </svg>
            enlarge
          </span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={img.src}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover object-top"
              />
            </motion.div>
          </AnimatePresence>
        </button>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={`${file} screenshots`}
        onKeyDown={onDialogKey}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        <div className="flex w-[min(92vw,1400px)] flex-col gap-3 font-mono text-xs text-white/80">
          <div className="flex items-center justify-between gap-4">
            <span>{many ? `${shown + 1} / ${images.length}` : ""}</span>
            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-white/10 px-4 text-white transition-colors hover:bg-white/20"
            >
              close <span className="text-white/50">esc</span>
            </button>
          </div>
          <div className="relative overflow-hidden rounded-[14px] bg-black/40">
            <Image
              src={img.src}
              alt={img.alt}
              width={1600}
              height={900}
              sizes="92vw"
              className="h-auto max-h-[78vh] w-full object-contain"
            />
            {many && (
              <>
                <button
                  type="button"
                  aria-label="Previous screenshot"
                  onClick={() => step(-1)}
                  className="absolute top-1/2 left-3 inline-flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
                >
                  <Chevron d="M15 18l-6-6 6-6" />
                </button>
                <button
                  type="button"
                  aria-label="Next screenshot"
                  onClick={() => step(1)}
                  className="absolute top-1/2 right-3 inline-flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
                >
                  <Chevron d="M9 18l6-6-6-6" />
                </button>
              </>
            )}
          </div>
          <p className="m-0 text-white/70">{img.alt}</p>
        </div>
      </dialog>

      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto">
          {images.map((im, i) => (
            <button
              key={im.src}
              type="button"
              aria-label={`Show screenshot ${i + 1}: ${im.alt}`}
              aria-pressed={i === shown}
              onClick={() => setShown(i)}
              className={`relative h-12 w-[76px] flex-none cursor-pointer overflow-hidden rounded-lg border-2 transition-opacity duration-200 ${
                i === shown ? "border-ink opacity-100" : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <Image src={im.src} alt="" fill sizes="76px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Chevron({ d }: { d: string }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

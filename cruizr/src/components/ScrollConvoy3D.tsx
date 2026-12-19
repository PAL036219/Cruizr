import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { ClientOnly3D } from "./three/ClientOnly3D";
import { ConvoyCanvas3D } from "./three/ConvoyCanvas3D";
import { CONVOY_CHAPTERS, type ConvoyChapterId } from "./three/types";
import { WaitlistForm } from "./WaitlistForm";
import { MotionShowcase } from "./MotionShowcase";

const MOBILE_HEADLINES: Record<ConvoyChapterId, [string, string]> = {
  hero: ["The", "Journey"],
  intercom: ["Offline", "Intercom"],
  radar: ["Live", "Radar"],
  safety: ["Crash", "SOS"],
  garage: ["Virtual", "Garage"],
  heatmap: ["Map", "Covered"],
  outro: ["Ride", "Together"],
};

function FallbackHero() {
  return (
    <div className="relative flex min-h-screen items-center bg-[#07080D] pt-24 pb-16">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--gradient-radial)" }}
        aria-hidden
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--orange)]/35 bg-[var(--orange)]/15 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--orange)]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--orange)]" />
            Works Offline • Zero Hardware Needed
          </span>
          <h1 className="mt-5 font-heading text-4xl font-black leading-[1.06] tracking-[-.03em] text-white sm:text-5xl md:text-6xl">
            Offline Motorcycle Intercom,{" "}
            <span className="text-gradient">Live Radar &amp; Crash Safety.</span>
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
            Turn any phone and earphones into an off-grid 0G mesh intercom with live convoy GPS and automatic Crash SOS.
          </p>
          <div className="mt-6">
            <WaitlistForm />
          </div>
        </div>
        <div>
          <MotionShowcase />
        </div>
      </div>
    </div>
  );
}

/**
 * Full-bleed sticky scroll-driven 3D convoy experience with a floating
 * titanium 3D smartphone showcasing every CRUIZR feature chapter.
 */
export function ScrollConvoy3D() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressLabelRef = useRef<HTMLSpanElement>(null);
  const [activeChapterId, setActiveChapterId] = useState<ConvoyChapterId>("hero");
  const [activeIndex, setActiveIndex] = useState(0);

  const handleChapterChange = useCallback((chapterId: ConvoyChapterId, index: number) => {
    setActiveChapterId(chapterId);
    setActiveIndex(index);
  }, []);

  useEffect(() => {
    let ticking = false;

    const updateProgress = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      progressRef.current = clamped;
      const pct = Math.round(clamped * 100);
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${pct}%`;
      }
      if (progressLabelRef.current) {
        progressLabelRef.current.textContent = `${pct}%`;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const jumpToChapter = (chapterIndex: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const ch = CONVOY_CHAPTERS[chapterIndex];
    const targetProgress = (ch.range[0] + ch.range[1]) / 2;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetY = el.offsetTop + targetProgress * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const activeChapter = CONVOY_CHAPTERS[activeIndex] ?? CONVOY_CHAPTERS[0];

  const cardAlignment =
    activeChapter.textSide === "right"
      ? "lg:ml-auto lg:text-left"
      : activeChapter.textSide === "center"
        ? "mx-auto text-center"
        : "lg:mr-auto lg:text-left";

  return (
    <section
      ref={sectionRef}
      id="convoy-3d-experience"
      className="relative h-[620vh] w-full bg-[#07080D]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Background WebGL 3D Scene (Client-Only + Fallback) */}
        <div className="absolute inset-0">
          <ClientOnly3D fallback={<FallbackHero />}>
            {({ reducedMotion }) => (
              <ConvoyCanvas3D
                progressRef={progressRef}
                reducedMotion={reducedMotion}
                onChapterChange={handleChapterChange}
              />
            )}
          </ClientOnly3D>
        </div>

        {/* Subtle legibility vignette */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 35%, rgba(7,8,13,0.72) 100%), linear-gradient(180deg, rgba(7,8,13,0.58) 0%, transparent 18%, transparent 78%, rgba(7,8,13,0.88) 100%)",
          }}
          aria-hidden
        />

        {/* Mobile Editorial Overlay — bold 2-line title overlapping the centered 3D phone */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-start pt-[26vh] lg:hidden">
          <div className="pl-4 sm:pl-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`mobile-${activeChapterId}`}
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.14em] backdrop-blur-md"
                  style={{
                    color: activeChapter.accent,
                    borderColor: `${activeChapter.accent}66`,
                    backgroundColor: "rgba(7,8,13,0.65)",
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full animate-pulse"
                    style={{ backgroundColor: activeChapter.accent }}
                  />
                  {activeChapter.index}
                </span>

                <h2 className="mt-2 font-heading text-[2.6rem] font-black leading-[0.94] tracking-[-.04em] text-white sm:text-6xl drop-shadow-[0_6px_28px_rgba(0,0,0,0.92)]">
                  <span className="block">{MOBILE_HEADLINES[activeChapterId][0]}</span>
                  <span
                    className="block"
                    style={{ color: activeChapter.accent }}
                  >
                    {MOBILE_HEADLINES[activeChapterId][1]}
                  </span>
                </h2>
                {activeChapter.id === "hero" && (
                  <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-[#07080D]/75 px-2.5 py-0.5 text-[9.5px] font-bold tracking-wide text-emerald-400 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Free 7-Day PRO Pass
                  </span>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Desktop Chapter Copy Overlay */}
        <div className="pointer-events-none relative z-10 mx-auto hidden h-full max-w-7xl items-center px-5 pt-16 pb-16 sm:px-6 lg:flex md:px-8">
          <div className={`w-full max-w-xl ${cardAlignment}`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeChapterId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className={`pointer-events-auto rounded-3xl border border-white/10 bg-[#0A0E19]/75 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-7 ${
                  activeChapter.textSide === "center" ? "max-w-2xl" : ""
                }`}
              >
                <div
                  className={`flex flex-wrap items-center gap-2 ${
                    activeChapter.textSide === "center" ? "justify-center" : ""
                  }`}
                >
                  <span
                    className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em]"
                    style={{
                      color: activeChapter.accent,
                      borderColor: `${activeChapter.accent}55`,
                      backgroundColor: `${activeChapter.accent}1A`,
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full animate-pulse"
                      style={{ backgroundColor: activeChapter.accent }}
                    />
                    {activeChapter.index} • {activeChapter.badge}
                  </span>
                </div>

                {activeChapter.id === "hero" ? (
                  <h1 className="mt-4 font-heading text-3xl font-black leading-[1.06] tracking-[-.03em] text-white sm:text-4xl lg:text-5xl">
                    {activeChapter.title}{" "}
                    <span className="text-gradient">{activeChapter.highlight}</span>
                  </h1>
                ) : (
                  <h2 className="mt-4 font-heading text-2xl font-black leading-[1.1] tracking-[-.03em] text-white sm:text-4xl">
                    {activeChapter.title}{" "}
                    <span style={{ color: activeChapter.accent }}>
                      {activeChapter.highlight}
                    </span>
                  </h2>
                )}

                <p className="mt-3 text-xs leading-relaxed text-white/75 sm:text-sm md:text-base">
                  {activeChapter.description}
                </p>

                {/* Feature specs checklist */}
                <div
                  className={`mt-4 grid gap-2 sm:grid-cols-2 ${
                    activeChapter.textSide === "center" ? "text-left" : ""
                  }`}
                >
                  {activeChapter.specs.map((spec) => (
                    <div
                      key={spec}
                      className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-white/90 sm:text-xs"
                    >
                      <Check
                        size={13}
                        className="shrink-0"
                        style={{ color: activeChapter.accent }}
                      />
                      <span className="leading-tight">{spec}</span>
                    </div>
                  ))}
                </div>

                {/* Inline Waitlist on Hero & Outro, Link on Feature Chapters */}
                {activeChapter.id === "hero" || activeChapter.id === "outro" ? (
                  <div
                    className={`mt-5 ${
                      activeChapter.textSide === "center" ? "flex flex-col items-center" : ""
                    }`}
                  >
                    {activeChapter.id === "hero" && (
                      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1 text-[11px] font-bold tracking-wide text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>FREE 7-Day PRO Pass • No Card Required</span>
                      </div>
                    )}
                    <WaitlistForm />
                  </div>
                ) : (
                  activeChapter.ctaLabel &&
                  activeChapter.ctaTo && (
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <Link
                        to={activeChapter.ctaTo}
                        className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-white shadow-lg transition-transform hover:scale-[1.03] sm:text-sm"
                        style={{ backgroundColor: activeChapter.accent }}
                      >
                        <span>{activeChapter.ctaLabel}</span>
                        <ArrowRight size={14} />
                      </Link>
                      <button
                        type="button"
                        onClick={() => jumpToChapter(Math.min(CONVOY_CHAPTERS.length - 1, activeIndex + 1))}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
                      >
                        <span>Next feature</span>
                        <ChevronDown size={13} />
                      </button>
                    </div>
                  )
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Floating Chapter Navigator Pill + Progress */}
        <div className="absolute inset-x-0 bottom-20 z-20 flex flex-col items-center gap-2 px-4 lg:bottom-5">
          <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/15 bg-[#0A0E19]/88 p-1.5 shadow-2xl backdrop-blur-md lg:backdrop-blur-xl no-scrollbar">
            {CONVOY_CHAPTERS.map((ch, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => jumpToChapter(idx)}
                  className={`relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-[11px] font-bold transition-all sm:px-4 sm:text-xs ${
                    isActive ? "text-white" : "text-white/55 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="convoyChapterPill"
                      className="absolute inset-0 rounded-full"
                      style={{
                        backgroundColor: ch.accent,
                        boxShadow: `0 0 20px ${ch.accent}66`,
                      }}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{ch.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Slim scroll progress bar (updated via ref to avoid React re-renders on scroll) */}
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-white/45">
            <div className="h-[2px] w-32 overflow-hidden rounded-full bg-white/15">
              <div
                ref={progressBarRef}
                className="h-full rounded-full"
                style={{
                  width: "0%",
                  background: `linear-gradient(90deg, ${activeChapter.accent}, #00D2FF)`,
                }}
              />
            </div>
            <span ref={progressLabelRef} className="tabular-nums">0%</span>
          </div>
        </div>
      </div>
    </section>
  );
}

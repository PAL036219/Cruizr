import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence, type PanInfo } from "framer-motion";
import {
  WifiOff,
  MapPin,
  ShieldAlert,
  Wrench,
  Users,
  Volume2,
  Compass,
  Lock,
  Video,
  Play,
  Pause,
  CheckCircle2,
  Radio,
  Signal,
  ChevronLeft,
  ChevronRight,
  Activity,
} from "lucide-react";

interface Scene {
  id: "intercom" | "radar" | "safety" | "garage";
  chapter: string;
  shortLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  accent: string;
}

const SCENES: Scene[] = [
  {
    id: "intercom",
    chapter: "01 Intercom",
    shortLabel: "Intercom",
    badge: "0G CruizrMesh™ • Zero Hardware",
    title: "Helmet Intercom Without ₹25k Units",
    subtitle:
      "Hands-free 4G/5G Agora voice + offline P2P mesh with 120 km/h AI wind noise gate.",
    accent: "#FF6B35",
  },
  {
    id: "radar",
    chapter: "02 Live Radar",
    shortLabel: "Radar",
    badge: "Real-Time Convoy GPS",
    title: "Track Your Whole Pack Live",
    subtitle:
      "See Lead, Marshal & Tail positions, speed, and lean angle on offline-ready maps.",
    accent: "#00D2FF",
  },
  {
    id: "safety",
    chapter: "03 Crash SOS",
    shortLabel: "Crash SOS",
    badge: "Autonomous Safety",
    title: "High-G Crash Detection & SOS",
    subtitle:
      "10s smart countdown auto-dispatches WhatsApp & SMS GPS pins if an impact occurs.",
    accent: "#F43F5E",
  },
  {
    id: "garage",
    chapter: "04 Garage & Clubs",
    shortLabel: "Garage",
    badge: "All-In-One Platform",
    title: "Virtual Garage, Clubs & Telemetry",
    subtitle:
      "Track service, PUC & insurance expiry, ride in private PIN clubs & export GoPro HUDs.",
    accent: "#10B981",
  },
];

const SCENE_DURATION_MS = 5000;
const TICK_MS = 50;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 32 : -32,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -32 : 32,
    opacity: 0,
    scale: 0.98,
  }),
};

function SosCountdownRing() {
  const [seconds, setSeconds] = useState(9);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => (prev <= 1 ? 9 : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - seconds / 10);

  return (
    <div className="relative flex items-center justify-center py-3">
      {/* Dual Shockwave Rings */}
      <motion.div
        className="absolute h-24 w-24 rounded-full border border-rose-500/45"
        animate={{ scale: [0.95, 1.55], opacity: [0.75, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
      />
      <motion.div
        className="absolute h-24 w-24 rounded-full border border-rose-400/30"
        animate={{ scale: [0.95, 1.55], opacity: [0.6, 0] }}
        transition={{ duration: 1.6, delay: 0.65, repeat: Infinity, ease: "easeOut" }}
      />

      {/* Circular Countdown Track */}
      <div className="relative flex h-20 w-20 items-center justify-center">
        <svg className="absolute inset-0 -rotate-90 h-full w-full" viewBox="0 0 80 80">
          <circle
            cx="40"
            cy="40"
            r={radius}
            fill="none"
            stroke="rgba(244,63,94,0.2)"
            strokeWidth="4"
          />
          <motion.circle
            cx="40"
            cy="40"
            r={radius}
            fill="none"
            stroke="#F43F5E"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </svg>

        <div className="relative z-10 flex h-14 w-14 flex-col items-center justify-center rounded-full bg-gradient-to-b from-rose-500 to-rose-700 text-white shadow-[0_0_28px_rgba(244,63,94,0.65)]">
          <span className="text-lg font-black leading-none tabular-nums">{seconds}s</span>
          <span className="mt-0.5 text-[8px] font-extrabold tracking-widest opacity-90">
            SOS AUTO
          </span>
        </div>
      </div>
    </div>
  );
}

export function MotionShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [progress, setProgress] = useState(0);

  const goToScene = useCallback(
    (nextIndex: number) => {
      const normalized = (nextIndex + SCENES.length) % SCENES.length;
      setDirection(normalized >= activeIndex ? 1 : -1);
      setActiveIndex(normalized);
      setProgress(0);
    },
    [activeIndex]
  );

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % SCENES.length);
    setProgress(0);
  }, []);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + SCENES.length) % SCENES.length);
    setProgress(0);
  }, []);

  // True pause/resume story-style progress engine
  useEffect(() => {
    if (!isPlaying || isHovered) return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + (TICK_MS / SCENE_DURATION_MS) * 100;
        if (next >= 100) {
          setDirection(1);
          setActiveIndex((idx) => (idx + 1) % SCENES.length);
          return 0;
        }
        return next;
      });
    }, TICK_MS);

    return () => clearInterval(timer);
  }, [isPlaying, isHovered]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45) handleNext();
    else if (info.offset.x > 45) handlePrev();
  };

  const currentScene = SCENES[activeIndex];

  return (
    <div
      className="relative mx-auto w-full max-w-[376px] select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Subtle Ambient Aura Behind Device */}
      <motion.div
        className="pointer-events-none absolute -inset-4 rounded-[3.4rem] opacity-30 blur-2xl"
        animate={{
          background: `radial-gradient(circle at 50% 35%, ${currentScene.accent}55, transparent 70%)`,
        }}
        transition={{ duration: 0.7 }}
      />

      {/* Side Hardware Buttons */}
      <div className="pointer-events-none absolute -left-[3px] top-28 h-9 w-[3px] rounded-l-sm bg-zinc-700/80" />
      <div className="pointer-events-none absolute -left-[3px] top-40 h-12 w-[3px] rounded-l-sm bg-zinc-700/80" />
      <div className="pointer-events-none absolute -right-[3px] top-36 h-16 w-[3px] rounded-r-sm bg-zinc-700/80" />

      {/* Titanium Smartphone Bezel */}
      <div className="relative overflow-hidden rounded-[2.85rem] border-[6px] border-[#1A1B25] bg-[#07080D] shadow-[0_30px_90px_rgba(0,0,0,0.75)] ring-1 ring-white/15">
        {/* Top Glass Specular Highlight */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-24 bg-gradient-to-b from-white/[0.06] to-transparent" />

        {/* Dynamic Island + Phone Status Bar */}
        <div className="relative z-20 flex items-center justify-between px-6 pt-3 pb-1.5 text-[10px] font-semibold text-white/75">
          <span className="tabular-nums">06:42</span>
          <div className="flex h-5 w-24 items-center justify-end rounded-full bg-black px-2 ring-1 ring-white/10">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: currentScene.accent }}
            />
          </div>
          <div className="flex items-center gap-1.5">
            <Signal size={11} className="text-white/80" />
            <span className="text-[9px] font-bold">5G</span>
            <div className="flex h-2.5 w-5 items-center rounded-[3px] border border-white/40 p-[1px]">
              <div className="h-full w-4/5 rounded-[1px] bg-emerald-400" />
            </div>
          </div>
        </div>

        {/* Story Progress Bars + Live Header */}
        <div className="relative z-20 px-4 pt-1 pb-2">
          <div className="mb-2.5 grid grid-cols-4 gap-1.5">
            {SCENES.map((scene, idx) => {
              const fillWidth =
                idx < activeIndex ? 100 : idx === activeIndex ? progress : 0;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => goToScene(idx)}
                  aria-label={`Jump to ${scene.chapter}`}
                  className="h-1 cursor-pointer overflow-hidden rounded-full bg-white/15"
                >
                  <div
                    className="h-full rounded-full transition-[width] duration-75 ease-linear"
                    style={{
                      width: `${fillWidth}%`,
                      backgroundColor: currentScene.accent,
                    }}
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-white/70">
            <span className="flex items-center gap-1.5 text-white">
              <span className="relative flex h-2 w-2">
                <span
                  className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                  style={{ backgroundColor: currentScene.accent }}
                />
                <span
                  className="relative inline-flex h-2 w-2 rounded-full"
                  style={{ backgroundColor: currentScene.accent }}
                />
              </span>
              CRUIZR LIVE
              {isHovered && isPlaying && (
                <span className="ml-1 rounded bg-white/10 px-1.5 py-0.5 text-[8px] font-semibold text-white/60">
                  HOLD
                </span>
              )}
            </span>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous feature"
                className="rounded-full bg-white/10 p-1 text-white/80 transition hover:bg-white/20 hover:text-white"
              >
                <ChevronLeft size={11} />
              </button>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-white transition hover:bg-white/20"
                aria-label={isPlaying ? "Pause showcase" : "Play showcase"}
              >
                {isPlaying ? <Pause size={10} /> : <Play size={10} />}
                {isPlaying ? "Live" : "Paused"}
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next feature"
                className="rounded-full bg-white/10 p-1 text-white/80 transition hover:bg-white/20 hover:text-white"
              >
                <ChevronRight size={11} />
              </button>
            </div>
          </div>
        </div>

        {/* Animated Stage Viewport (Swipeable) */}
        <div className="relative flex min-h-[452px] flex-col justify-between overflow-hidden px-4 pt-2 pb-4">
          {/* Ambient Scene Glows */}
          <motion.div
            className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full opacity-20 blur-3xl"
            animate={{ backgroundColor: currentScene.accent }}
            transition={{ duration: 0.6 }}
          />
          <motion.div
            className="pointer-events-none absolute -bottom-24 -left-20 h-60 w-60 rounded-full opacity-15 blur-3xl"
            animate={{ backgroundColor: currentScene.accent }}
            transition={{ duration: 0.6 }}
          />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentScene.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={handleDragEnd}
              className="relative z-10 flex flex-1 cursor-grab flex-col justify-between active:cursor-grabbing"
            >
              {/* Header Title Block */}
              <div>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider"
                  style={{
                    color: currentScene.accent,
                    borderColor: `${currentScene.accent}44`,
                    backgroundColor: `${currentScene.accent}18`,
                  }}
                >
                  {currentScene.badge}
                </span>
                <h3 className="mt-2.5 font-heading text-[21px] font-black leading-[1.18] tracking-tight text-white">
                  {currentScene.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                  {currentScene.subtitle}
                </p>
              </div>

              {/* Scene-Specific Interactive Motion Card */}
              <div className="my-auto py-3">
                {currentScene.id === "intercom" && (
                  <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0F172A]/90 p-3.5 shadow-inner backdrop-blur-md">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="inline-flex items-center gap-1.5 font-bold text-sky-400">
                        <WifiOff size={12} /> 0G Mesh • 800m
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-bold text-emerald-400">
                        <Volume2 size={11} /> -38 dB Wind Cut
                      </span>
                    </div>

                    {/* 14-Bar Live Equalizer */}
                    <div className="relative flex h-16 items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-white/5 bg-black/50 px-3">
                      {[0.35, 0.75, 0.5, 0.95, 0.65, 1, 0.8, 0.55, 0.9, 0.45, 0.85, 0.6, 0.7, 0.4].map(
                        (peak, i) => (
                          <motion.div
                            key={i}
                            className="w-1.5 rounded-full bg-gradient-to-t from-[#FF6B35] via-[#FF9F68] to-[#00D2FF]"
                            animate={{
                              height: ["18%", `${peak * 86}%`, "22%"],
                            }}
                            transition={{
                              duration: 0.65 + (i % 4) * 0.14,
                              repeat: Infinity,
                              repeatType: "reverse",
                              delay: i * 0.05,
                              ease: "easeInOut",
                            }}
                          />
                        )
                      )}
                      <span className="absolute right-2.5 bottom-1.5 flex items-center gap-1 text-[9px] font-bold text-white/50">
                        <Radio size={9} className="text-[#FF6B35]" /> 120 km/h
                      </span>
                    </div>

                    {/* Convoy Speakers */}
                    <div className="grid grid-cols-3 gap-2 text-center">
                      {[
                        { role: "LEAD • R90", name: "Arjun", active: true },
                        { role: "MARSHAL", name: "Kabir", active: false },
                        { role: "TAIL", name: "Rhea", active: false },
                      ].map((rider) => (
                        <div
                          key={rider.name}
                          className={`relative rounded-xl border p-2 text-[10px] transition ${
                            rider.active
                              ? "border-[#FF6B35]/70 bg-[#FF6B35]/15 text-white shadow-[0_0_18px_rgba(255,107,53,0.18)]"
                              : "border-white/10 bg-white/[0.03] text-white/60"
                          }`}
                        >
                          {rider.active && (
                            <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 animate-ping rounded-full bg-[#FF6B35]" />
                          )}
                          <div className="font-extrabold tracking-tight">{rider.name}</div>
                          <div className="mt-0.5 text-[8.5px] opacity-75">{rider.role}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {currentScene.id === "radar" && (
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B1320] p-3.5">
                    {/* Tactical Vector Map Canvas */}
                    <div
                      className="relative h-36 overflow-hidden rounded-xl border border-white/10 bg-[#060A11]"
                      style={{
                        backgroundImage:
                          "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
                        backgroundSize: "22px 22px",
                      }}
                    >
                      <svg viewBox="0 0 260 120" className="h-full w-full" fill="none">
                        <defs>
                          <filter id="routeGlow" x="-20%" y="-20%" width="140%" height="140%">
                            <feGaussianBlur stdDeviation="3" result="blur" />
                            <feMerge>
                              <feMergeNode in="blur" />
                              <feMergeNode in="SourceGraphic" />
                            </feMerge>
                          </filter>
                        </defs>
                        <path
                          d="M 18 96 Q 85 18, 142 64 T 244 24"
                          stroke="#1E293B"
                          strokeWidth="7"
                          strokeLinecap="round"
                        />
                        <motion.path
                          d="M 18 96 Q 85 18, 142 64 T 244 24"
                          stroke="#00D2FF"
                          strokeWidth="3"
                          strokeLinecap="round"
                          filter="url(#routeGlow)"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1.6, ease: "easeInOut" }}
                        />
                      </svg>

                      {/* Moving Lead Pin with Radar Ping */}
                      <motion.div
                        className="absolute flex items-center gap-1 rounded-full bg-[#FF6B35] px-2 py-0.5 text-[9px] font-black text-white shadow-[0_0_16px_rgba(255,107,53,0.65)]"
                        initial={{ left: "56%", top: "34%" }}
                        animate={{ left: ["56%", "74%"], top: ["34%", "14%"] }}
                        transition={{
                          duration: 3.4,
                          repeat: Infinity,
                          repeatType: "reverse",
                          ease: "easeInOut",
                        }}
                      >
                        <MapPin size={10} /> LEAD
                      </motion.div>

                      {/* Moving Pack Pin */}
                      <motion.div
                        className="absolute flex items-center gap-1 rounded-full bg-[#00D2FF] px-2 py-0.5 text-[9px] font-black text-black shadow-[0_0_16px_rgba(0,210,255,0.55)]"
                        initial={{ left: "22%", top: "56%" }}
                        animate={{ left: ["22%", "42%"], top: ["56%", "46%"] }}
                        transition={{
                          duration: 3.4,
                          repeat: Infinity,
                          repeatType: "reverse",
                          ease: "easeInOut",
                        }}
                      >
                        <Users size={10} /> +14 BIKES
                      </motion.div>

                      <span className="absolute bottom-2 left-2 rounded bg-black/70 px-1.5 py-0.5 text-[8.5px] font-bold text-white/65">
                        Nandi Hills • 1,478m
                      </span>
                    </div>

                    {/* Telemetry HUD Strip */}
                    <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2">
                        <div className="text-[8.5px] font-semibold uppercase text-white/50">
                          Speed
                        </div>
                        <div className="text-sm font-black tabular-nums text-white">
                          84 <span className="text-[9px] font-semibold text-white/60">km/h</span>
                        </div>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2">
                        <div className="text-[8.5px] font-semibold uppercase text-white/50">
                          Lean
                        </div>
                        <div className="text-sm font-black tabular-nums text-[#00D2FF]">28° L</div>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2">
                        <div className="text-[8.5px] font-semibold uppercase text-white/50">
                          Offline
                        </div>
                        <div className="text-sm font-black text-emerald-400">READY</div>
                      </div>
                    </div>
                  </div>
                )}

                {currentScene.id === "safety" && (
                  <div className="space-y-2.5 rounded-2xl border border-rose-500/30 bg-[#190B10] p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-black text-rose-400">
                        <ShieldAlert size={15} className="animate-bounce" /> IMPACT DETECTED
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/20 px-2 py-0.5 text-[10px] font-bold text-rose-300">
                        <Activity size={10} /> 4.8 G-FORCE
                      </span>
                    </div>

                    <SosCountdownRing />

                    <div className="space-y-1.5 text-[11px]">
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className="flex items-center justify-between rounded-lg border border-white/5 bg-black/45 px-3 py-2 text-white/90"
                      >
                        <span className="flex items-center gap-1.5">
                          <CheckCircle2 size={13} className="text-emerald-400" />
                          WhatsApp & SMS GPS Pin
                        </span>
                        <span className="text-[9.5px] font-extrabold text-emerald-400">QUEUED</span>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.28 }}
                        className="flex items-center justify-between rounded-lg border border-white/5 bg-black/45 px-3 py-2 text-white/75"
                      >
                        <span className="flex items-center gap-1.5">
                          <Lock size={13} className="text-[#00D2FF]" />
                          6-Digit Private Convoy Lock
                        </span>
                        <span className="text-[9.5px] font-extrabold text-[#00D2FF]">ACTIVE</span>
                      </motion.div>
                    </div>
                  </div>
                )}

                {currentScene.id === "garage" && (
                  <div className="space-y-2 rounded-2xl border border-emerald-500/25 bg-[#0A1612] p-3">
                    {/* Mini Active Bike Header */}
                    <div className="flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-2">
                      <div>
                        <div className="text-[11px] font-black text-white">Himalayan 450</div>
                        <div className="text-[9.5px] text-emerald-300/80">
                          ODO 14,280 km • Health 96%
                        </div>
                      </div>
                      <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-[9px] font-extrabold text-emerald-300">
                        ACTIVE BIKE
                      </span>
                    </div>

                    {[
                      {
                        icon: Wrench,
                        title: "Virtual Bike Garage",
                        meta: "Service in 420 km • PUC Valid",
                        badge: "SYNCED",
                        color: "text-amber-400",
                      },
                      {
                        icon: Users,
                        title: "Verified Riding Clubs",
                        meta: "Up to 999-Rider Peloton Support",
                        badge: "CLUBS",
                        color: "text-[#FF6B35]",
                      },
                      {
                        icon: Video,
                        title: "GoPro Telemetry HUD",
                        meta: "Speed & Lean-Angle Reels Export",
                        badge: ".GPMF",
                        color: "text-[#00D2FF]",
                      },
                      {
                        icon: Compass,
                        title: "Offline 3D Vector Maps",
                        meta: "Himalayas & Western Ghats Ready",
                        badge: "0G",
                        color: "text-emerald-400",
                      },
                    ].map((row, rIdx) => (
                      <motion.div
                        key={row.title}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: rIdx * 0.08 }}
                        className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-3 py-2"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <row.icon size={14} className={`${row.color} shrink-0`} />
                          <div className="min-w-0">
                            <div className="truncate text-[11px] font-bold text-white">
                              {row.title}
                            </div>
                            <div className="truncate text-[9.5px] text-white/55">{row.meta}</div>
                          </div>
                        </div>
                        <span className="ml-2 shrink-0 rounded-md bg-white/10 px-1.5 py-0.5 text-[9px] font-extrabold text-white/80">
                          {row.badge}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Feature Pill Switcher with Shared Layout Animation */}
          <div className="relative z-10 grid grid-cols-4 gap-1 rounded-2xl border border-white/10 bg-white/[0.04] p-1">
            {SCENES.map((scene, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => goToScene(idx)}
                  className={`relative rounded-xl py-1.5 text-[10px] font-bold transition-colors ${
                    isActive ? "text-black" : "text-white/60 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="cruizrActiveTabPill"
                      className="absolute inset-0 rounded-xl bg-white shadow-md"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10 truncate px-1">{scene.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Home Indicator */}
        <div className="flex justify-center pb-2.5">
          <div className="h-1 w-28 rounded-full bg-white/20" />
        </div>
      </div>
    </div>
  );
}

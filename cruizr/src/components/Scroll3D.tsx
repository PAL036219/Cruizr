import { useRef, useState, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

interface Scroll3DSectionProps {
  children: ReactNode;
  className?: string;
  /** Subtle ambient 3D background parallax depth */
  glowColor?: string;
}

/**
 * Wraps a homepage band in a CSS 3D perspective stage whose inner content
 * pitches and rises in Z-depth smoothly as you scroll through the section.
 */
export function Scroll3DSection({
  children,
  className = "",
  glowColor,
}: Scroll3DSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const glowY = useTransform(smooth, [0, 1], [-80, 80]);
  const glowScale = useTransform(smooth, [0, 0.5, 1], [0.85, 1.15, 0.9]);

  return (
    <section
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      style={{ perspective: "1400px" }}
    >
      {glowColor && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[120px]"
          style={{
            backgroundColor: glowColor,
            y: glowY,
            scale: glowScale,
          }}
        />
      )}
      <div className="relative z-10" style={{ transformStyle: "preserve-3d" }}>
        {children}
      </div>
    </section>
  );
}

interface Scroll3DDepthProps {
  children: ReactNode;
  className?: string;
  /** Slight horizontal yaw for staggered card depth (-1 left, 0 center, 1 right) */
  tiltSide?: -1 | 0 | 1;
  /** Intensity of initial 3D pitch */
  pitch?: number;
}

/**
 * Scroll-scrubbed 3D depth reveal: tilts from rotateX/rotateY and subtle scale
 * into crisp front-facing alignment as it enters the viewport center.
 */
export function Scroll3DDepth({
  children,
  className = "",
  tiltSide = 0,
  pitch = 16,
}: Scroll3DDepthProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center 62%"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.35 });
  const rotateX = useTransform(smooth, [0, 1], [pitch, 0]);
  const rotateY = useTransform(smooth, [0, 1], [tiltSide * -11, 0]);
  const y = useTransform(smooth, [0, 1], [48, 0]);
  const scale = useTransform(smooth, [0, 1], [0.91, 1]);
  const opacity = useTransform(smooth, [0, 0.45, 1], [0.15, 0.85, 1]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        rotateX,
        rotateY,
        y,
        scale,
        opacity,
        transformPerspective: 1200,
        transformStyle: "preserve-3d",
      }}
    >
      {children}
    </motion.div>
  );
}

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

/**
 * Interactive pointer-tracking 3D tilt card with subtle specular spotlight sheen.
 */
export function Tilt3DCard({
  children,
  className = "",
  glowColor = "rgba(255,107,53,0.22)",
}: Tilt3DCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const smoothRx = useSpring(rx, { stiffness: 240, damping: 22 });
  const smoothRy = useSpring(ry, { stiffness: 240, damping: 22 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * 14);
    rx.set((0.5 - py) * 12);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const handleLeave = () => {
    setHovered(false);
    rx.set(0);
    ry.set(0);
  };

  const spotlightBg = useTransform(
    [glowX, glowY],
    ([gx, gy]) => `radial-gradient(320px circle at ${gx}% ${gy}%, ${glowColor}, transparent 68%)`
  );

  return (
    <motion.div
      ref={ref}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        rotateX: smoothRx,
        rotateY: smoothRy,
        transformPerspective: 1000,
        transformStyle: "preserve-3d",
      }}
      className={`relative h-full will-change-transform ${className}`}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          background: spotlightBg,
          opacity: hovered ? 1 : 0,
        }}
      />
      {children}
    </motion.div>
  );
}

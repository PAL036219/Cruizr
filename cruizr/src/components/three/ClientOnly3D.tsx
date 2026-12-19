import { useEffect, useState, type ReactNode } from "react";
import { isWebGLAvailable, prefersReducedMotion } from "./webglSupport";

interface ClientOnly3DProps {
  children: (opts: { reducedMotion: boolean }) => ReactNode;
  fallback: ReactNode;
  /** Optional hook to know when client WebGL check failed */
  onFallback?: (reason: "no-webgl") => void;
}

/**
 * SSR-safe client boundary for Three.js / WebGL scenes.
 * TanStack Start renders routes on the server, so this ensures WebGL
 * code never runs during SSR and degrades gracefully if WebGL is unavailable.
 */
export function ClientOnly3D({ children, fallback, onFallback }: ClientOnly3DProps) {
  const [status, setStatus] = useState<"pending" | "ready" | "fallback">("pending");
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    setReducedMotion(reduced);

    if (!isWebGLAvailable()) {
      setStatus("fallback");
      onFallback?.("no-webgl");
      return;
    }

    setStatus("ready");
  }, [onFallback]);

  if (status !== "ready") {
    return <>{fallback}</>;
  }

  return <>{children({ reducedMotion })}</>;
}

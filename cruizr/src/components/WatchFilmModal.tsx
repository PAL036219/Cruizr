import { useEffect } from "react";
import { X } from "lucide-react";
import heroVideo from "../assets/hero-video.mp4";
import heroPoster from "../assets/hero-riders.jpg";

interface WatchFilmModalProps {
  open: boolean;
  onClose: () => void;
}

export function WatchFilmModal({ open, onClose }: WatchFilmModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="CRUIZR film"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-[#0A0A0A] shadow-2xl border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close film"
          className="absolute top-3 right-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-black/70 text-white hover:bg-[#FF6A00] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X size={20} />
        </button>
        <video
          src={heroVideo}
          poster={heroPoster}
          controls
          autoPlay
          playsInline
          className="aspect-video w-full object-cover"
        />
      </div>
    </div>
  );
}

import { useState, useEffect } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import cruizrIcon from "../assets/cruizr-icon.webp";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.cruizr.app";

const NAV_ITEMS = [
  { href: "/#features", label: "Features" },
  { href: "/#clubs", label: "Clubs" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#F3F4FF]/90 backdrop-blur-md border-b border-[#E3E5F5] shadow-[0_4px_20px_-14px_rgba(17,17,26,0.18)]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 md:px-8">
          {/* Left: Official CRUIZR app icon + wordmark */}
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-xl pr-2"
            aria-label="CRUIZR Home"
          >
            <img
              src={cruizrIcon}
              alt="CRUIZR app icon"
              width={38}
              height={38}
              className="h-9 w-9 rounded-[10px] object-contain shadow-sm"
            />
            <span className="font-sans text-[17px] font-extrabold tracking-[0.04em] text-[#111111]">
              CRUIZR
            </span>
          </Link>

          {/* Center: Clean nav links */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={isHome ? item.href.replace("/", "") : item.href}
                className="text-[15px] font-medium text-[#525663] transition-colors hover:text-[#111111] focus:outline-none focus-visible:underline"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Black Download pill */}
          <div className="hidden md:block">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#111111] px-7 text-[15px] font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F4FF]"
            >
              Download
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-12 w-12 place-items-center rounded-full bg-white text-[#111111] shadow-sm border border-[#E3E5F5] md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {open && (
        <div className="fixed inset-0 z-40 bg-[#F3F4FF] pt-24 px-6 pb-10 flex flex-col justify-between md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={isHome ? item.href.replace("/", "") : item.href}
                onClick={() => setOpen(false)}
                className="flex h-14 items-center rounded-2xl px-4 text-2xl font-serif font-semibold text-[#111111] hover:bg-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex h-14 w-full items-center justify-center rounded-full bg-[#111111] text-base font-semibold text-white"
          >
            Get it on Google Play
          </a>
        </div>
      )}

      {!isHome && <div className="h-20" />}
    </>
  );
}

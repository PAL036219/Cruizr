import { Link } from "@tanstack/react-router";
import { Instagram, Mail, ChevronDown } from "lucide-react";
import cruizrIcon from "../assets/cruizr-icon.webp";

export function SiteFooter() {
  return (
    <footer className="bg-[#0A0A0A] text-white border-t border-white/10">
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-24 md:pb-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src={cruizrIcon}
                alt="CRUIZR app icon"
                width={38}
                height={38}
                className="h-9 w-9 rounded-[10px] object-contain border border-white/15"
              />
              <span className="font-sans text-[17px] font-extrabold tracking-[0.04em] text-white">
                CRUIZR
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              Never cruise alone. Offline bike intercom, live GPS convoy tracking, crash SOS, and clubs for Indian riders.
            </p>
            <p className="mt-2 text-xs text-white/45">
              Android live on Google Play · iOS coming soon
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="https://www.instagram.com/cruizrapp?igsh=d2ttMDRjbmU1YWhk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CRUIZR on Instagram"
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#FF6A00]"
              >
                <Instagram size={18} />
              </a>
              <a
                href="mailto:abhishek@cruizr.in"
                aria-label="Email CRUIZR"
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#FF6A00]"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-white/50">
              Explore
            </h4>
            <ul className="space-y-3 text-sm text-white/75">
              <li>
                <a href="/#features" className="hover:text-[#FF6A00] transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="/#clubs" className="hover:text-[#FF6A00] transition-colors">
                  Clubs
                </a>
              </li>
              <li>
                <a href="/#pricing" className="hover:text-[#FF6A00] transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#FF6A00] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/bike-intercom-app" className="hover:text-[#FF6A00] transition-colors">
                  Bike Intercom App
                </Link>
              </li>
              <li>
                <Link to="/group-ride-tracking" className="hover:text-[#FF6A00] transition-colors">
                  Group Ride Tracking
                </Link>
              </li>
              <li>
                <Link to="/motorcycle-clubs-india" className="hover:text-[#FF6A00] transition-colors">
                  Motorcycle Clubs India
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#FF6A00] transition-colors">
                  Guides &amp; Blog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-white/50">
              Company
            </h4>
            <ul className="space-y-3 text-sm text-white/75">
              <li>
                <Link to="/privacy" className="hover:text-[#FF6A00] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#FF6A00] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/delete-account" className="hover:text-[#FF6A00] transition-colors">
                  Delete Account
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FF6A00] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/feedback" className="hover:text-[#FF6A00] transition-colors">
                  Feedback
                </Link>
              </li>
              <li>
                <a
                  href="mailto:abhishek@cruizr.in"
                  className="hover:text-[#FF6A00] transition-colors"
                >
                  abhishek@cruizr.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Collapsible SEO directory kept clean & closed by default */}
        <details className="group mt-12 border-t border-white/10 pt-6">
          <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-semibold uppercase tracking-wider text-white/45 hover:text-white/80">
            <span>Explore Cities, Bikes &amp; Guides</span>
            <ChevronDown
              size={15}
              className="transition-transform duration-300 group-open:rotate-180"
            />
          </summary>
          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-white/50">
            <Link to={"/motorcycle-app-delhi" as any} className="hover:text-[#FF6A00]">Delhi NCR</Link>
            <Link to={"/motorcycle-app-bangalore" as any} className="hover:text-[#FF6A00]">Bangalore</Link>
            <Link to={"/motorcycle-app-mumbai" as any} className="hover:text-[#FF6A00]">Mumbai</Link>
            <Link to={"/motorcycle-app-pune" as any} className="hover:text-[#FF6A00]">Pune</Link>
            <Link to={"/motorcycle-app-hyderabad" as any} className="hover:text-[#FF6A00]">Hyderabad</Link>
            <Link to={"/motorcycle-app-chennai" as any} className="hover:text-[#FF6A00]">Chennai</Link>
            <Link to={"/motorcycle-app-ladakh" as any} className="hover:text-[#FF6A00]">Ladakh</Link>
            <Link to={"/royal-enfield-himalayan-rides" as any} className="hover:text-[#FF6A00]">Himalayan</Link>
            <Link to="/blog" className="hover:text-[#FF6A00]">All Guides →</Link>
          </div>
        </details>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} CRUIZR. All rights reserved.</p>
          <p>Made in India for Indian riders</p>
        </div>
      </div>
    </footer>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ScrollConvoy3D } from "../components/ScrollConvoy3D";
import { Scroll3DSection, Scroll3DDepth } from "../components/Scroll3D";
import { WaitlistForm } from "../components/WaitlistForm";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CRUIZR | Motorcycle Group Riding, GPS Tracking & Rider Intercom" },
      {
        name: "description",
        content:
          "Discover motorcycle riding partners, organize group rides, track your convoy live and communicate with fellow riders using CRUIZR, India's motorcycle group riding app.",
      },
      {
        name: "keywords",
        content:
          "motorcycle group riding app India, motorcycle GPS tracking, motorcycle intercom app, motorcycle convoy tracking, Indian motorcycle riding club, bike riders network India",
      },
      { property: "og:title", content: "CRUIZR | Motorcycle Group Riding, GPS Tracking & Rider Intercom" },
      {
        property: "og:description",
        content: "Discover motorcycle riding partners, organize group rides, track your convoy live and communicate with fellow riders using CRUIZR, India's motorcycle group riding app.",
      },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/3xuYR1aDiFRPPjvXP3CgYQXGxhr1/social-images/social-1783841341750-Cruizr_Logo.webp" },
      { property: "og:image:alt", content: "CRUIZR Motorcycle App — India's Motorcycle Group Riding & Tracking App" },
      { property: "og:url", content: "https://www.cruizr.in/" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "CRUIZR | Motorcycle Group Riding, GPS Tracking & Rider Intercom" },
      { name: "twitter:description", content: "Discover motorcycle riding partners, organize group rides, track your convoy live and communicate with fellow riders using CRUIZR, India's motorcycle group riding app." },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/3xuYR1aDiFRPPjvXP3CgYQXGxhr1/social-images/social-1783841341750-Cruizr_Logo.webp" },
    ],
    links: [{ rel: "canonical", href: "https://www.cruizr.in/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": "https://www.cruizr.in/#webpage",
              url: "https://www.cruizr.in/",
              name: "CRUIZR | Motorcycle Group Riding, GPS Tracking & Rider Intercom",
              description: "Discover motorcycle riding partners, organize group rides, track your convoy live and communicate with fellow riders using CRUIZR, India's motorcycle group riding app.",
              isPartOf: { "@id": "https://www.cruizr.in/#website" },
              about: { "@id": "https://www.cruizr.in/#app" },
              primaryImageOfPage: {
                "@type": "ImageObject",
                url: "https://storage.googleapis.com/gpt-engineer-file-uploads/3xuYR1aDiFRPPjvXP3CgYQXGxhr1/social-images/social-1783841341750-Cruizr_Logo.webp",
              },
            },
            {
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "What is CRUIZR?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "CRUIZR is an Indian motorcycle group riding and rider community app that helps motorcyclists discover riding partners, organize group rides, track convoy locations and communicate with fellow riders.",
                  },
                },
                {
                  "@type": "Question",
                  name: "What is the best group bike riding app in India?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "CRUIZR is India's dedicated motorcycle group riding and tracking app. It provides live GPS convoy tracking, free hands-free rider voice intercom, emergency SOS with crash alerts, and structured riding club management.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Can I track my friends during a motorcycle ride?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. CRUIZR's live convoy map displays real-time GPS locations of all participating riders on a single screen. Lead riders, sweep riders, and convoy members can monitor distances, pace, and stops instantly.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Does CRUIZR have a motorcycle intercom?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. CRUIZR includes a free built-in motorcycle intercom with hands-free VOX voice activation and multi-channel support that works with your standard Bluetooth earbuds or helmet speakers without requiring costly proprietary hardware.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Can I create private motorcycle group rides?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. CRUIZR allows ride leaders to create private, invite-only group rides with secure 6-digit access codes or OTP meetup verification so only authorized riders can view convoy locations and join the voice channel.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How can I find motorcycle riding partners?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "CRUIZR connects you with riders in your city filtered by bike model, pace, riding style, and terrain preference (highway touring, off-road trails, weekend breakfast runs, or city cruising).",
                  },
                },
                {
                  "@type": "Question",
                  name: "Is CRUIZR free?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. CRUIZR offers a Free Starter Pack that is ₹0 / Free Forever with GPS HUD, 7-rider convoys, 15 weekly cloud intercom minutes, garage alerts, and high-G crash SOS. We also offer a ₹49 24-Hour Weekend Day Pass, CRUIZR PRO (₹159/mo), and EXPEDITION (₹379/mo) with Road Captain priority and All-India offline maps.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Does CRUIZR support offline maps?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. CRUIZR allows riders to download regional vector maps over Wi-Fi so route navigation and waypoint guidance remain accessible even when mobile data drops in remote ghats or Himalayan passes.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How do I join a motorcycle riding club?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "You can explore verified public and regional motorcycle clubs in CRUIZR, submit a join request, interact on club message boards, and participate in organized weekend convoys.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Is CRUIZR available on Android?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. CRUIZR is available on Android via Google Play, with iOS support in active development.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How does CRUIZR protect rider location information?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Location tracking is active strictly during scheduled or ongoing rides and is shared only with confirmed members of your ride convoy or club. Riders have full privacy control to end location broadcasting at any time.",
                  },
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <ScrollConvoy3D />

      {/* COMPACT CLOSING BAND: PROOF STATS + FAQ + FINAL CTA */}
      <Scroll3DSection glowColor="#FF6B35" className="bg-[#07080D] text-white border-t border-white/10 py-16 md:py-24">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at bottom, rgba(255,107,53,0.18), transparent 62%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-4xl px-5 md:px-8">
          {/* 3 Short Proof Stats */}
          <Scroll3DDepth pitch={12}>
            <div className="grid grid-cols-3 gap-3 sm:gap-5 rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-7 backdrop-blur-xl text-center">
              <div>
                <div className="font-heading text-xl sm:text-3xl font-black text-[var(--orange)]">0G</div>
                <div className="mt-1 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-white/60">
                  Offline Mesh
                </div>
              </div>
              <div className="border-x border-white/10 px-2">
                <div className="font-heading text-xl sm:text-3xl font-black text-[#00D2FF]">999</div>
                <div className="mt-1 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-white/60">
                  Rider Convoys
                </div>
              </div>
              <div>
                <div className="font-heading text-xl sm:text-3xl font-black text-emerald-400">₹0</div>
                <div className="mt-1 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-white/60">
                  Free Forever
                </div>
              </div>
            </div>
          </Scroll3DDepth>

          {/* Centered Final CTA */}
          <Scroll3DDepth pitch={14} className="mt-14 text-center">
            <h2 className="font-heading text-3xl sm:text-5xl font-black tracking-tight text-white">
              Ready to <span className="text-gradient">Ride Together?</span>
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm sm:text-base text-white/65">
              Every new download gets a <strong className="text-emerald-400">FREE 7-Day CRUIZR PRO Pass</strong> — no card or ₹25k helmet hardware needed.
            </p>
            <div className="mt-7 flex justify-center">
              <WaitlistForm />
            </div>
            <div className="mt-5">
              <Link
                to="/features"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[var(--orange)] hover:underline"
              >
                Explore all features <ArrowRight size={14} />
              </Link>
            </div>
          </Scroll3DDepth>

          {/* Compact FAQ (matches FAQPage JSON-LD schema) */}
          <Scroll3DDepth pitch={14} className="mt-16">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-7 backdrop-blur-md">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-heading text-base sm:text-lg font-bold text-white">
                  Quick Answers
                </h3>
                <Link
                  to="/faq"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[var(--orange)] hover:underline"
                >
                  All FAQs <ArrowRight size={12} />
                </Link>
              </div>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1" className="border-b border-white/10">
                  <AccordionTrigger className="text-sm sm:text-base font-semibold text-white hover:text-[var(--orange)]">
                    Does CRUIZR work without a Bluetooth headset?
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-white/65 leading-relaxed">
                    Yes. CRUIZR works with any standard wired or Bluetooth earphones you already own.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="border-b border-white/10">
                  <AccordionTrigger className="text-sm sm:text-base font-semibold text-white hover:text-[var(--orange)]">
                    Does it work offline without mobile network?
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-white/65 leading-relaxed">
                    Yes. CruizrMesh keeps rider-to-rider intercom running off-grid (0G), and offline maps keep navigation available in zero-signal zones.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3" className="border-b-0">
                  <AccordionTrigger className="text-sm sm:text-base font-semibold text-white hover:text-[var(--orange)]">
                    Is CRUIZR free to use?
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-white/65 leading-relaxed">
                    Yes. The Free Forever starter pack includes live GPS HUD, 7-rider convoys, crash alerts, virtual garage, and 15 weekly cloud intercom minutes.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </Scroll3DDepth>
        </div>
      </Scroll3DSection>
    </>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Star,
  Check,
  MessageCircle,
  Trophy,
  Wrench,
  Fuel,
  ShieldAlert,
  FileCheck,
  Compass,
  Users,
  Radio,
  MapPin,
  HelpCircle,
  ArrowRight,
  Download,
} from "lucide-react";

import homeScreenImg from "../assets/01-home-screen.webp";
import intercomPanelImg from "../assets/02-intercom-panel.webp";
import liveGpsPanelImg from "../assets/03-live-gps-panel.webp";
import sosPanelImg from "../assets/04-sos-panel.webp";
import leaderBhaiPanelImg from "../assets/05-leader-bhai-panel.webp";
import clubsPanelImg from "../assets/06-clubs-panel.webp";
import orangeMapPanelImg from "../assets/07-orange-map-panel.webp";
import garagePanelImg from "../assets/08-garage-panel.webp";
import { WatchFilmModal } from "../components/WatchFilmModal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.cruizr.app";

const WHATSAPP_CLUB_URL =
  "https://api.whatsapp.com/send?text=Hi%20CRUIZR%20team%2C%20I%20want%20to%20bring%20my%20riding%20club%20to%20CRUIZR!";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CRUIZR — Bike Intercom & Group Ride App for Indian Riders" },
      {
        name: "description",
        content:
          "Offline bike intercom app with zero signal, live GPS convoy tracking, crash SOS & riding clubs in India. Free on Android.",
      },
      {
        name: "keywords",
        content:
          "bike intercom app, motorcycle intercom app, offline intercom app, group ride app, bike group tracking app, helmet intercom alternative, intercom without network, live location group ride, motorcycle club app India, bike ride planner app, crash detection bike app",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        property: "og:title",
        content: "CRUIZR — Bike Intercom & Group Ride App for Indian Riders",
      },
      {
        property: "og:description",
        content:
          "Offline bike intercom app with zero signal, live GPS convoy tracking, crash SOS & riding clubs in India.",
      },
      { property: "og:url", content: "https://www.cruizr.in/" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:image", content: "https://www.cruizr.in/og-cruizr.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "CRUIZR — Bike Intercom & Group Ride App for Indian Riders",
      },
      {
        name: "twitter:description",
        content:
          "Offline bike intercom app with zero signal, live GPS convoy tracking, crash SOS — free.",
      },
      { name: "twitter:image", content: "https://www.cruizr.in/og-cruizr.png" },
    ],
    links: [
      { rel: "canonical", href: "https://www.cruizr.in/" },
      { rel: "preload", as: "image", href: homeScreenImg },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Does intercom work without network?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. CRUIZR includes offline phone-to-phone group intercom that works with zero mobile signal, and automatically switches to cellular when signal returns.",
              },
            },
            {
              "@type": "Question",
              name: "Do I need hardware?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "No. Instead of every rider buying a ₹35,000 unit, CRUIZR uses the phone you already have with any regular wired or Bluetooth earphones.",
              },
            },
            {
              "@type": "Question",
              name: "Is iOS available?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Android is live on Google Play today. iOS is in development — coming soon.",
              },
            },
            {
              "@type": "Question",
              name: "Is it free?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. CRUIZR has a Free Starter plan, plus optional Day Pass (₹49) and Pro (₹159/month) upgrades.",
              },
            },
          ],
        }),
      },
    ],
  }),
  component: LandingPage,
});

function ChatBubble({
  text,
  tone = "light",
  className = "",
}: {
  text: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-2xl rounded-bl-sm px-4 py-2.5 text-sm font-medium shadow-sm ${
        tone === "dark"
          ? "bg-white/10 text-white border border-white/15"
          : "bg-[#F3F4FF] text-[#111111] border border-[#E3E5F5]"
      } ${className}`}
    >
      <span className="h-2 w-2 rounded-full bg-[#FF6A00] shrink-0" aria-hidden />
      <span>“{text}”</span>
    </div>
  );
}

function PhoneFrame({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`relative mx-auto w-[240px] sm:w-[270px] rounded-[36px] border-[8px] border-[#111111] bg-[#111111] shadow-[0_32px_70px_-28px_rgba(17,17,26,0.38)] overflow-hidden transition-transform duration-500 ${className}`}
    >
      {/* Dynamic island notch */}
      <div
        className="absolute top-2.5 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-[#111111]"
        aria-hidden
      />
      <img
        src={src}
        alt={alt}
        width={640}
        height={1386}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        className="aspect-[9/19] w-full object-cover object-top"
      />
    </div>
  );
}

function PanelPoster({
  src,
  alt,
  width = 820,
  height = 1457,
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}) {
  return (
    <div className="overflow-hidden rounded-[22px] border border-[#E6E7F5] shadow-sm bg-[#F8F8FD]">
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
      />
    </div>
  );
}

const PROOF_ITEMS = [
  "1,000+ riders",
  "42+ clubs",
  "4.6 ★ rating",
  "Made for Indian riders",
  "Zero-signal intercom",
  "Android live · iOS coming soon",
];

const STEPS = [
  {
    num: "01",
    title: "Create ride",
    desc: "Pick your route, meetup time, or hit Instant Ride to roll out right away.",
    icon: Compass,
  },
  {
    num: "02",
    title: "Invite crew with convoy code",
    desc: "Share one simple convoy code on WhatsApp so your entire group joins in seconds.",
    icon: Users,
  },
  {
    num: "03",
    title: "Talk + track live",
    desc: "Hear every rider hands-free even with zero signal and see everyone on the live map.",
    icon: Radio,
  },
];

const FAQS = [
  {
    q: "Does intercom work without network?",
    a: "Yes. CRUIZR uses offline phone-to-phone group intercom that works with zero mobile signal — ideal for mountains, ghats, and remote highways.",
  },
  {
    q: "Do I need hardware?",
    a: "No. Traditional setups require every rider to buy a ₹35,000 unit. CRUIZR runs on the smartphone you already carry with any standard wired or Bluetooth earphones.",
  },
  {
    q: "Is iOS available?",
    a: "Android is live on Google Play today. Our iOS version is currently in development — iOS coming soon.",
  },
  {
    q: "Is it free?",
    a: "Yes. Start with our Free Starter plan at ₹0. If you want more, grab a Day Pass for ₹49 or upgrade to Pro for ₹159/month.",
  },
];

function LandingPage() {
  const [filmOpen, setFilmOpen] = useState(false);

  return (
    <div className="bg-[#F3F4FF] text-[#111111] overflow-x-clip">
      <WatchFilmModal open={filmOpen} onClose={() => setFilmOpen(false)} />

      {/* 1. HERO — Matches attached mockup exactly */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
        {/* Soft colour blobs (lavender + warm peach) */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#DCE0FA] opacity-80 sm:h-96 sm:w-96"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-12 -right-24 h-80 w-80 rounded-full bg-[#FBE5CE] opacity-90 sm:h-[420px] sm:w-[420px]"
        />
        {/* Subtle confetti dots */}
        <span aria-hidden className="pointer-events-none hidden sm:block absolute top-44 left-[48%] h-2.5 w-2.5 rounded-full bg-[#FF6A00]/60" />
        <span aria-hidden className="pointer-events-none hidden sm:block absolute bottom-20 left-[12%] h-2 w-2 rounded-full bg-[#111111]/20" />
        <span aria-hidden className="pointer-events-none hidden sm:block absolute bottom-32 left-[44%] h-3 w-3 rounded-full bg-[#FF6A00]/30" />

        <div className="relative mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#111111] shadow-[0_8px_24px_-12px_rgba(17,17,26,0.16)] border border-[#E6E7F5]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]" aria-hidden />
                <span>1,000+ riders · 42+ clubs</span>
              </div>

              <h1 className="mt-7 font-serif text-5xl font-bold leading-[1.03] tracking-[-0.025em] text-[#111111] sm:text-6xl md:text-[4.6rem]">
                Never
                <br />
                cruise alone.
              </h1>

              <p className="mt-6 max-w-md text-lg leading-relaxed text-[#5F636E] sm:text-xl">
                Group intercom with zero signal, live GPS, crash SOS — free.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-14 items-center justify-center rounded-full bg-[#111111] px-8 text-[15px] font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F4FF]"
                >
                  Get it on Google Play
                </a>
                <button
                  type="button"
                  onClick={() => setFilmOpen(true)}
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-full border-2 border-[#111111] bg-white px-8 text-[15px] font-semibold text-[#111111] transition-colors hover:bg-[#111111] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F4FF]"
                >
                  <Play size={16} className="fill-current" />
                  Watch the film
                </button>
              </div>

              <p className="mt-4 text-xs font-medium text-[#6B7080]">
                Android live on Google Play · iOS coming soon
              </p>
            </motion.div>

            {/* Right Tilted Phone + Orange Sticker */}
            <motion.div
              initial={{ opacity: 0, y: 24, rotate: 4 }}
              animate={{ opacity: 1, y: 0, rotate: -3 }}
              whileHover={{ rotate: 0, y: -6 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="relative flex justify-center lg:col-span-5 lg:justify-end"
            >
              <div className="relative">
                <PhoneFrame
                  src={homeScreenImg}
                  alt="CRUIZR app home screen showing Start Group Ride, Murthal Sunrise Run, and nearby rides"
                  priority
                  className="w-[260px] sm:w-[290px] md:w-[305px]"
                />
                {/* Orange Sticker Badge matching mockup */}
                <div className="absolute bottom-24 -left-8 sm:-left-16 z-20 -rotate-2 rounded-full bg-[#FF6A00] px-5 py-2.5 text-sm font-bold text-white shadow-[0_14px_28px_-10px_rgba(255,106,0,0.65)] ring-4 ring-white">
                  ZERO signal intercom
                </div>
                {/* Soft peach accent dot */}
                <span
                  aria-hidden
                  className="absolute top-12 -right-5 h-4 w-4 rounded-full bg-[#FF6A00]/80 ring-4 ring-[#F3F4FF]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. PROOF STRIP (Marquee) */}
      <div className="border-y border-[#E3E5F5] bg-white py-5 overflow-hidden">
        <div
          className="flex w-max items-center gap-12 whitespace-nowrap animate-[marquee_28s_linear_infinite] hover:[animation-play-state:paused]"
          aria-label="CRUIZR proof stats"
        >
          {[...PROOF_ITEMS, ...PROOF_ITEMS].map((item, i) => (
            <div key={i} className="flex items-center gap-3 text-sm font-semibold text-[#111111]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF6A00]" aria-hidden />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. FEATURES — 6 Cards */}
      <section id="features" className="scroll-mt-24 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="inline-block rounded-full bg-[#FF6A00]/12 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#FF6A00]">
              Built for Indian roads
            </span>
            <h2 className="mt-4 font-serif text-4xl font-bold tracking-tight text-[#111111] sm:text-5xl">
              Everything your crew needs on the road.
            </h2>
            <p className="mt-3 text-base text-[#5F636E] sm:text-lg">
              One app for group voice, live tracking, safety, challenges, and your garage.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {/* Card 1: Talk With ZERO Signal */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5 }}
              className="group flex flex-col justify-between rounded-[28px] bg-white p-6 sm:p-8 shadow-card border border-[#E6E7F5] overflow-hidden"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#FF6A00] px-3 py-1 text-xs font-bold text-white">
                    Offline Intercom
                  </span>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#F3F4FF] px-3 py-1 text-xs font-semibold">
                    <span className="line-through text-[#6B7080]">₹35,000 unit</span>
                    <span className="text-[#FF6A00] font-bold">₹0 hardware</span>
                  </div>
                </div>
                <h3 className="mt-4 font-serif text-3xl font-bold text-[#111111]">
                  Talk With ZERO Signal
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#5F636E]">
                  Offline phone-to-phone group intercom built right in. Instead of every rider buying a ₹35,000 unit, CRUIZR uses the phone they already carry.
                </p>
                <ChatBubble text="Pahado mein bhi awaaz clear!" className="mt-4" />
                <div className="mt-4">
                  <Link
                    to="/bike-intercom-app"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#FF6A00] transition-colors"
                  >
                    Compare ₹35,000 intercom vs phone <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
              <div className="mt-6">
                <PanelPoster
                  src={intercomPanelImg}
                  alt="Talk With ZERO Signal — CRUIZR offline phone-to-phone intercom panel with ₹35,000 hardware unit crossed out"
                />
              </div>
            </motion.article>

            {/* Card 2: See Every Rider LIVE */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="group flex flex-col justify-between rounded-[28px] bg-white p-6 sm:p-8 shadow-card border border-[#E6E7F5] overflow-hidden"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#111111] px-3 py-1 text-xs font-bold text-white">
                    Live GPS Convoy
                  </span>
                  <span className="text-xs font-semibold text-[#5F636E]">
                    + Offline maps
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-3xl font-bold text-[#111111]">
                  See Every Rider LIVE
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#5F636E]">
                  Track your entire convoy on one live map with instant Rider Left Behind alerts so nobody misses a turn or falls behind unnoticed.
                </p>
                <ChatBubble text="Arre, Rohan peeche reh gaya!" className="mt-4" />
                <div className="mt-4">
                  <Link
                    to="/group-ride-tracking"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#FF6A00] transition-colors"
                  >
                    Explore live GPS &amp; Rider Left Behind <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
              <div className="mt-6">
                <PanelPoster
                  src={liveGpsPanelImg}
                  alt="See Every Rider LIVE — CRUIZR live GPS convoy tracking across India"
                />
              </div>
            </motion.article>

            {/* Card 3: SOS — Dark/Red full-width section */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5 }}
              className="group md:col-span-2 rounded-[32px] bg-[#111111] p-7 sm:p-11 text-white shadow-2xl border border-[#DC2626]/35 relative overflow-hidden"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#DC2626]/25 blur-[90px]"
              />
              <div className="relative grid items-center gap-8 md:grid-cols-12">
                <div className="md:col-span-7">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#DC2626] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                    <ShieldAlert size={14} /> Crash Detection + SOS
                  </span>
                  <h3 className="mt-5 font-serif text-3xl sm:text-4xl font-bold text-white">
                    Crash? Help Is Coming.
                  </h3>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/75 sm:text-base">
                    Automatic crash detection alerts your convoy with your live location immediately. Built-in Rider Left Behind alerts also watch every rider who stops behind the group.
                  </p>
                  <ChatBubble
                    text="Convoy ko turant alert gaya!"
                    tone="dark"
                    className="mt-5"
                  />
                </div>
                <div className="md:col-span-5">
                  <div className="overflow-hidden rounded-[24px] border border-[#DC2626]/40 shadow-xl max-w-[320px] mx-auto">
                    <img
                      src={sosPanelImg}
                      alt="Crash? Help Is Coming — CRUIZR crash detection SOS and Rider Left Behind alert screen"
                      width={720}
                      height={1280}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
              </div>
            </motion.article>

            {/* Card 4: Leader Bhai daily challenge */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5 }}
              className="group flex flex-col justify-between rounded-[28px] bg-white p-6 sm:p-8 shadow-card border border-[#E6E7F5]"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6A00]/12 px-3 py-1 text-xs font-bold text-[#FF6A00]">
                  <Trophy size={13} /> Daily Challenge
                </span>
                <h3 className="mt-4 font-serif text-3xl font-bold text-[#111111]">
                  Leader Bhai
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#5F636E]">
                  Daily riding challenges, Instant Ride prompts, and live convoy leaderboards that keep your crew showing up every weekend.
                </p>
                <ChatBubble text="71 km, poori gang saath!" className="mt-4" />
              </div>
              <div className="mt-6">
                <PanelPoster
                  src={leaderBhaiPanelImg}
                  alt="Leader Bhai daily challenge and group ride leaderboard panel"
                />
              </div>
            </motion.article>

            {/* Card 5: Your Roads Turn ORANGE (My Riding Map) */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="group flex flex-col justify-between rounded-[28px] bg-white p-6 sm:p-8 shadow-card border border-[#E6E7F5] overflow-hidden"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6A00] px-3 py-1 text-xs font-bold text-white">
                  <MapPin size={13} /> My Riding Map
                </span>
                <h3 className="mt-4 font-serif text-3xl font-bold text-[#111111]">
                  Your Roads Turn ORANGE
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#5F636E]">
                  Every highway, ghat, and city road you ride turns orange on your personal map. Track your total distance, rides, and average speed.
                </p>
                <ChatBubble text="Poora India orange karna hai!" className="mt-4" />
              </div>
              <div className="mt-6">
                <PanelPoster
                  src={orangeMapPanelImg}
                  alt="Your Roads Turn ORANGE — CRUIZR My Riding Map covered routes"
                />
              </div>
            </motion.article>

            {/* Card 6: Find Your People (Clubs) + My Garage + Q&A */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5 }}
              className="md:col-span-2 rounded-[28px] bg-white p-7 sm:p-10 shadow-card border border-[#E6E7F5]"
            >
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-3 py-1 text-xs font-bold text-white">
                      <Users size={13} /> Clubs &amp; Q&amp;A
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6A00]/12 px-3 py-1 text-xs font-bold text-[#FF6A00]">
                      <Wrench size={13} /> My Garage
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-3xl font-bold text-[#111111]">
                    Find Your People. Care for Your Bike.
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#5F636E]">
                    Join verified riding clubs, start an Instant Ride, ask fellow riders in the Q&amp;A forum, and track service, fuel, PUC, RC, and insurance reminders inside My Garage.
                  </p>
                  <ChatBubble text="Naya club, naye dost!" className="mt-4" />

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {[
                      { icon: Wrench, label: "Service Alerts" },
                      { icon: Fuel, label: "Fuel Logs" },
                      { icon: FileCheck, label: "PUC, RC & Ins." },
                      { icon: HelpCircle, label: "Q&A Forum" },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-2 rounded-2xl bg-[#F3F4FF] px-3.5 py-3 border border-[#E3E5F5]"
                      >
                        <item.icon size={16} className="text-[#FF6A00] shrink-0" />
                        <span className="text-xs font-semibold text-[#111111]">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 lg:col-span-7">
                  <div className="group overflow-hidden rounded-[22px] border border-[#E6E7F5] shadow-sm">
                    <img
                      src={clubsPanelImg}
                      alt="Find Your People — CRUIZR riding clubs screen with 42+ clubs"
                      width={720}
                      height={1280}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="group overflow-hidden rounded-[22px] border border-[#E6E7F5] shadow-sm">
                    <img
                      src={garagePanelImg}
                      alt="Your Bike, Cared For — CRUIZR My Garage with service, insurance, PUC and RC reminders"
                      width={720}
                      height={1280}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="py-16 md:py-24 bg-white border-y border-[#E3E5F5]">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mx-auto max-w-xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF6A00]">
              How it works
            </span>
            <h2 className="mt-3 font-serif text-4xl font-bold text-[#111111] sm:text-5xl">
              Roll out in 3 steps.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map((s) => (
              <div
                key={s.num}
                className="rounded-[24px] bg-[#F3F4FF] p-7 border border-[#E3E5F5]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-4xl font-bold text-[#FF6A00]">
                    {s.num}
                  </span>
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-white text-[#111111] shadow-sm">
                    <s.icon size={20} />
                  </div>
                </div>
                <h3 className="mt-5 font-serif text-2xl font-bold text-[#111111]">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5F636E]">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CLUBS SECTION */}
      <section id="clubs" className="scroll-mt-24 py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="rounded-[32px] bg-white p-8 sm:p-12 md:p-14 shadow-card border border-[#E6E7F5] text-center relative overflow-hidden">
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-[#FBE5CE] opacity-80"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#DCE0FA] opacity-70"
            />
            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6A00]/12 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#FF6A00]">
                <Star size={12} className="fill-current" /> 42+ clubs onboard
              </span>
              <h2 className="mt-4 font-serif text-4xl font-bold text-[#111111] sm:text-5xl">
                Bring your club to CRUIZR.
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-base text-[#5F636E]">
                Organise weekend runs, manage riders, share live convoy links, and stop chasing lost messages in WhatsApp groups.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={WHATSAPP_CLUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#111111] px-8 text-[15px] font-semibold text-white transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00]"
                >
                  <MessageCircle size={18} />
                  Chat on WhatsApp
                </a>
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-14 items-center justify-center rounded-full border-2 border-[#111111] bg-white px-8 text-[15px] font-semibold text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
                >
                  Get it on Google Play
                </a>
              </div>
              <div className="mt-5">
                <Link
                  to="/motorcycle-clubs-india"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#FF6A00] transition-colors"
                >
                  Read how motorcycle clubs in India use CRUIZR <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PRICING — 3 cards ONLY (Free / Day Pass ₹49 / Pro ₹159 highlighted black) */}
      <section id="pricing" className="scroll-mt-24 py-16 md:py-24 bg-white border-y border-[#E3E5F5]">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="mx-auto max-w-xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF6A00]">
              Simple pricing
            </span>
            <h2 className="mt-3 font-serif text-4xl font-bold text-[#111111] sm:text-5xl">
              Start free. Upgrade when you ride.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3 items-stretch">
            {/* Free Starter */}
            <div className="flex flex-col justify-between rounded-[28px] bg-[#F3F4FF] p-7 border border-[#E3E5F5]">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#5F636E]">
                  Free Starter
                </h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-serif text-5xl font-bold text-[#111111]">₹0</span>
                  <span className="text-sm text-[#5F636E]">forever</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-[#3E424D]">
                  {[
                    "Live GPS convoy tracking",
                    "Crash detection + SOS",
                    "Clubs & Q&A forum",
                    "My Garage reminders",
                    "My Riding Map",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check size={16} className="mt-0.5 shrink-0 text-[#FF6A00]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-full border-2 border-[#111111] bg-white text-sm font-semibold text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
              >
                Start Free
              </a>
            </div>

            {/* Day Pass ₹49 */}
            <div className="flex flex-col justify-between rounded-[28px] bg-[#F3F4FF] p-7 border border-[#E3E5F5]">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#5F636E]">
                  Day Pass
                </h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-serif text-5xl font-bold text-[#111111]">₹49</span>
                  <span className="text-sm text-[#5F636E]">/ 24 hrs</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-[#3E424D]">
                  {[
                    "Everything in Free Starter",
                    "Unlimited offline intercom (24h)",
                    "Instant Ride & live convoy",
                    "One-time, no auto-renewal",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check size={16} className="mt-0.5 shrink-0 text-[#FF6A00]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-full border-2 border-[#111111] bg-white text-sm font-semibold text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
              >
                Get Day Pass
              </a>
            </div>

            {/* Pro ₹159 — Highlighted BLACK card */}
            <div className="relative flex flex-col justify-between rounded-[28px] bg-[#111111] p-7 text-white shadow-[0_28px_60px_-24px_rgba(17,17,26,0.45)] md:-translate-y-2">
              <span className="absolute -top-3.5 left-7 rounded-full bg-[#FF6A00] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                Most popular
              </span>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-white/65">
                  Pro
                </h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-serif text-5xl font-bold text-white">₹159</span>
                  <span className="text-sm text-white/60">/ month</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-white/85">
                  {[
                    "Everything in Free Starter",
                    "Unlimited offline intercom",
                    "Offline maps",
                    "Leader Bhai Pro badges",
                    "Priority SOS alerts",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check size={16} className="mt-0.5 shrink-0 text-[#FF6A00]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-full bg-white text-sm font-semibold text-[#111111] hover:bg-[#FF6A00] hover:text-white transition-colors"
              >
                Get Pro on Google Play
              </a>
            </div>
          </div>

          <p className="mt-8 text-center text-xs text-[#6B7080]">
            Android live on Google Play · iOS coming soon
          </p>
        </div>
      </section>

      {/* 7. FAQ ACCORDION */}
      <section id="faq" className="scroll-mt-24 py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF6A00]">
              FAQ
            </span>
            <h2 className="mt-3 font-serif text-4xl font-bold text-[#111111] sm:text-5xl">
              Quick answers.
            </h2>
          </div>

          <div className="mt-10 rounded-[28px] bg-white p-6 sm:p-8 shadow-card border border-[#E6E7F5]">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((item, idx) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${idx}`}
                  className={idx === FAQS.length - 1 ? "border-b-0" : "border-b border-[#E6E7F5]"}
                >
                  <AccordionTrigger className="py-5 text-left text-base font-semibold text-[#111111] hover:text-[#FF6A00] hover:no-underline [&>svg]:text-[#111111]">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-[15px] leading-relaxed text-[#5F636E]">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <div className="mt-4 border-t border-[#E6E7F5] pt-5 text-center">
              <Link
                to="/faq"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#FF6A00] transition-colors"
              >
                Read all riding FAQs <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA — Black Section */}
      <section className="bg-[#111111] py-20 md:py-28 text-white">
        <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
          <h2 className="font-serif text-5xl font-bold leading-tight text-white sm:text-6xl">
            Never cruise alone.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base text-white/70 sm:text-lg">
            Group intercom with zero signal, live GPS, crash SOS — free.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center rounded-full bg-white px-9 text-[15px] font-semibold text-[#111111] transition-transform hover:scale-[1.03] hover:bg-[#FF6A00] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00]"
            >
              Get it on Google Play
            </a>
          </div>
          <p className="mt-4 text-xs text-white/50">
            1,000+ riders · 42+ clubs · iOS coming soon
          </p>
        </div>
      </section>

      {/* Sticky mobile Download pill (48px+ tap target, zero horizontal overflow) */}
      <div className="fixed bottom-4 left-4 right-4 z-40 flex justify-center md:hidden pointer-events-none">
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#111111] px-6 text-sm font-semibold text-white shadow-[0_14px_30px_-8px_rgba(17,17,26,0.5)] ring-2 ring-white/80 transition-transform active:scale-[0.98]"
        >
          <Download size={16} />
          <span>Download CRUIZR on Google Play</span>
        </a>
      </div>
    </div>
  );
}

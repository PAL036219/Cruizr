import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Users,
  MapPin,
  Radio,
  ShieldCheck,
  Trophy,
  ArrowRight,
  Check,
  Navigation,
  HeartHandshake,
  MessageCircle,
  Download,
  Flag,
  KeyRound,
  Mic,
  Volume2,
  WifiOff,
  Sun,
  Instagram,
  Flame,
} from "lucide-react";
import heroImg from "../assets/hero-riders.jpg";
import heroVideo from "../assets/hero-video.mp4";
import demoVideo from "../assets/Video.mp4";
import garageSection from "../assets/Garage section.mp4";
import appMockup from "../assets/app-mockup.jpg";
import communityGallery from "../assets/commongallery.png";
import liveRide from "../assets/live.png";
import intercomScreen from "../assets/liveintercom.png";
import offlineSupport from "../assets/OfflineAppsupport.png";
import women from "../assets/womens.png";
import clubs from "../assets/Clubs.png";
import mapMockup from "../assets/Map.png";
import { WaitlistForm } from "../components/WaitlistForm";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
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
                    text: "Yes. CRUIZR offers a Free Starter Pack that is ₹0 / Free Forever with GPS HUD, 7-rider convoys, 15 weekly cloud intercom minutes, garage alerts, and high-G crash SOS. We also offer a ₹49 24-Hour Weekend Day Pass, CRUIZR PRO (₹159/mo), and EXPEDITION (₹499/mo) with full Convoy Sponsorship.",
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

const FEATURE_GROUPS = [
  {
    title: "Map & Convoy Tracking",
    icon: MapPin,
    features: [
      { icon: MapPin, title: "Live Convoy Map", desc: "See every rider’s real-time GPS location on one map with buttery-smooth marker animations." },
      { icon: Download, title: "Offline Map Downloads", desc: "Download map regions over Wi-Fi so your route stays with you when the signal disappears." },
      { icon: Flag, title: "Ride Roles", desc: "Assign a Ride Lead, Tail Sweeper, or Rider role and see the whole convoy at a glance." },
      { icon: KeyRound, title: "Instant Group Joins", desc: "Create a private ride and share a simple 6-digit code to bring friends straight onto the map." },
    ],
  },
  {
    title: "Advanced Audio & Intercom",
    icon: Radio,
    features: [
      { icon: Mic, title: "Hands-Free VOX", desc: "Voice activation opens the mic when you speak and mutes it when you stop, reducing wind noise." },
      { icon: Volume2, title: "Priority Override", desc: "Safety calls from the Ride Lead take priority, so critical warnings always cut through." },
      { icon: Radio, title: "Multi-Channel Support", desc: "Switch between CH1, CH2, and CH3 to split a large convoy into smaller conversations." },
    ],
  },
  {
    title: "Community & Social",
    icon: Users,
    features: [
      { icon: Users, title: "Riding Clubs", desc: "Start a public or private motorcycle club, welcome members, organise rides, and keep the chat moving." },
      { icon: MessageCircle, title: "Bike Q&A Forums", desc: "Ask mechanical questions, share gear recommendations, and trade riding knowledge with the community." },
      { icon: Trophy, title: "Daily & Weekly Leaderboards", desc: "Compete on distance and rides completed. Weekly champions get featured & tagged on our official Instagram Reels!" },
    ],
  },
  {
    title: "Safety & Ride Dashboard",
    icon: ShieldCheck,
    features: [
      { icon: Sun, title: "Glove Mode UI", desc: "A high-contrast dashboard with large controls, dark themes, and glass overlays built for sunlight and gloves." },
      { icon: WifiOff, title: "Status Monitoring", desc: "Get an instant alert when a rider goes offline or loses GPS, so no one gets left behind." },
    ],
  },
];

function Home() {
  return (
    <>
      <section className="relative min-h-[780px] overflow-hidden bg-dark md:min-h-[820px]">
        <video
          className="absolute inset-0 h-full w-full scale-105 object-cover"
          src={heroVideo}
          poster={heroImg}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(90deg, rgba(10,10,20,.94) 0%, rgba(10,10,20,.68) 48%, rgba(10,10,20,.28) 100%), linear-gradient(0deg, rgba(10,10,20,.95) 0%, transparent 48%)" }}
          aria-hidden
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--gradient-radial)" }}
          aria-hidden
        />
        <div className="relative mx-auto flex min-h-[780px] max-w-7xl items-center px-5 pb-20 pt-28 md:min-h-[820px] md:px-8 md:pt-24">
          <div className="max-w-3xl">
            <div
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--orange)]/30 bg-[var(--orange)]/15 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--orange)] backdrop-blur-md shadow-[0_0_20px_rgba(224,109,59,0.2)]"
              style={{ animation: "fade-in 0.8s ease-out both" }}
            >
              <span className="flex h-2 w-2 rounded-full bg-[var(--orange)] animate-pulse" />
              <span>India's Motorcycle Group Riding App</span>
              <span className="text-white/40">•</span>
              <span className="text-white font-semibold">Never Cruise Alone</span>
            </div>
            <h1
              className="mt-7 font-heading text-4xl font-black leading-[1.0] tracking-[-.04em] text-white sm:text-6xl md:text-7xl lg:text-[5.5rem]"
              style={{ animation: "fade-up 0.9s ease-out 0.1s both" }}
            >
              India's Motorcycle Group Riding & Tracking App
            </h1>
            <p
              className="mt-5 text-xl font-bold tracking-tight text-[var(--orange)] sm:text-2xl"
              style={{ animation: "fade-up 0.9s ease-out 0.2s both" }}
            >
              “Find Your Ride. Find Your People.”
            </p>
            <p
              className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg"
              style={{ animation: "fade-up 0.9s ease-out 0.25s both" }}
            >
              Find your riding crew, organize motorcycle group rides, track your convoy live and stay connected with built-in rider communication. CRUIZR brings motorcycle communities, group ride coordination, GPS tracking and rider communication together in one platform.
            </p>

            {/* EARLY ADOPTER PERK CALLOUT */}
            <div
              className="mt-6 flex max-w-md items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-md"
              style={{ animation: "fade-up 0.9s ease-out 0.35s both" }}
            >
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--orange)] text-white shadow-md font-black text-sm">
                PRO
              </div>
              <div className="text-left text-xs leading-snug">
                <p className="font-bold text-white text-sm">
                  🎁 First 200 Riders Get Lifetime PRO Free
                </p>
                <p className="text-white/70 mt-0.5">
                  Unlock unlimited audio intercom, offline mesh channels & group convoy features.
                </p>
              </div>
            </div>

            <div
              className="mt-8"
              style={{ animation: "fade-up 0.9s ease-out 0.45s both" }}
            >
              <WaitlistForm />
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-white/65">
              {["Free Pro for First 200 Riders", "Live group tracking", "Unlimited voice intercom", "Crash SOS alerts"].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <Check size={14} className="text-[var(--orange)]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHAT IS CRUIZR */}
      <section className="relative overflow-hidden bg-[#111C2E] text-white py-16 md:py-24 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <div className="grid gap-10 md:grid-cols-12 md:items-center">
              <div className="md:col-span-8">
                <span className="inline-flex items-center gap-2 rounded-full bg-[var(--orange)]/15 border border-[var(--orange)]/30 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[var(--orange)]">
                  What is CRUIZR?
                </span>
                <h2 className="mt-4 font-heading text-3xl font-black md:text-5xl tracking-tight text-white">
                  The Complete Operating System for <span className="text-gradient">Motorcycle Group Riding</span>
                </h2>
                <p className="mt-5 text-base md:text-lg text-white/80 leading-relaxed">
                  <strong>CRUIZR is an Indian motorcycle group riding and rider community app</strong> that helps motorcyclists discover riding partners, organize group rides, track convoy locations and communicate with fellow riders.
                </p>
                <p className="mt-4 text-sm md:text-base text-white/70 leading-relaxed">
                  Instead of juggling chaotic WhatsApp groups, unreliable phone calls, and expensive external Bluetooth headsets, CRUIZR unifies route planning, live multi-rider GPS tracking, hands-free group intercom, and rider safety tools into one seamless mobile experience engineered specifically for Indian roads.
                </p>
              </div>
              <div className="md:col-span-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
                <h3 className="font-heading text-lg font-bold text-white mb-3">Core Pillars</h3>
                <ul className="space-y-3 text-sm text-white/80">
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-[var(--orange)] shrink-0" />
                    <span>Live GPS Convoy Tracking</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-[var(--orange)] shrink-0" />
                    <span>Free Hands-Free Intercom</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-[var(--orange)] shrink-0" />
                    <span>Motorcycle Clubs & Communities</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-[var(--orange)] shrink-0" />
                    <span>Rider Safety & Emergency SOS</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-[var(--orange)] shrink-0" />
                    <span>Offline Maps for Low-Signal Routes</span>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-16 md:py-24 border-b border-border">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <Reveal>
            <div className="text-center mb-10">
              <h2 className="font-heading text-3xl font-black md:text-5xl">
                See CRUIZR in <span className="text-gradient">Action</span>
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                Watch how we are redefining the group riding experience.
              </p>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="mx-auto max-w-[340px] overflow-hidden rounded-[2.5rem] border-[6px] border-[#1a1a24] bg-black shadow-2xl sm:max-w-[380px]">
              <video
                src={demoVideo}
                controls
                className="w-full h-auto aspect-[9/16] object-cover"
                poster={appMockup}
                preload="none"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-background py-20 md:py-32">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--orange)]/40 to-transparent" />
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="One app. Every ride."
              title={
                <>
                  The road is better <span className="text-gradient">together.</span>
                </>
              }
              subtitle="From the first “where are you?” to the last chai stop, CRUIZR keeps your crew in sync without the chaos."
            />
          </Reveal>
          <div className="mt-14 grid overflow-hidden rounded-[2rem] border border-border bg-[#f7f7fb] md:grid-cols-3">
            {[
              { icon: HeartHandshake, title: "A crew that fits", desc: "Match by bike, pace, experience, and the way you like to ride." },
              { icon: Navigation, title: "A ride that stays together", desc: "See the full pack live, share routes, and know no one is left behind." },
              { icon: Radio, title: "A group that stays close", desc: "Talk to your whole crew with built-in voice — no pricey hardware needed." },
            ].map((item, i) => <Reveal key={item.title} delay={i * 100} className="border-b border-border last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"><div className="h-full p-8 md:p-10"><item.icon className="text-[var(--orange)]" size={28} /><h3 className="mt-8 font-heading text-2xl font-bold">{item.title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{item.desc}</p></div></Reveal>)}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f7fb] py-16 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Made for the moments that matter"
              title={<>Everything your ride needs, <span className="text-gradient">in one place.</span></>}
              subtitle="Designed around the actual rhythm of a group ride — before, during, and after."
            />
          </Reveal>
          <div className="mt-10 space-y-10 md:mt-14 md:space-y-14">
            {FEATURE_GROUPS.map((group, groupIndex) => (
              <div key={group.title}>
                <Reveal delay={groupIndex * 80}>
                  <div className="mb-4 flex items-center gap-3 md:mb-5"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[var(--navy)] text-white md:h-10 md:w-10"><group.icon size={18} /></span><h3 className="font-heading text-lg font-bold leading-tight sm:text-xl md:text-2xl">{group.title}</h3></div>
                </Reveal>
                <div className="grid gap-3 sm:grid-cols-2 md:gap-4 xl:grid-cols-4">
                  {group.features.map((feature, featureIndex) => (
                    <Reveal key={feature.title} delay={groupIndex * 80 + featureIndex * 65}>
                      <div className="group flex h-full gap-4 rounded-2xl border border-border/70 bg-white p-4 transition-all duration-300 sm:p-5 md:block md:rounded-3xl md:p-7 md:hover:-translate-y-1 md:hover:shadow-[var(--shadow-elegant)]">
                        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--navy)] text-white transition-transform duration-300 group-hover:bg-[var(--orange)] md:mb-6 md:h-12 md:w-12 md:rounded-2xl md:group-hover:rotate-3"><feature.icon size={20} /></div>
                        <div className="min-w-0"><h4 className="font-heading text-base font-bold leading-tight sm:text-lg md:text-xl">{feature.title}</h4><p className="mt-1.5 text-sm leading-relaxed text-muted-foreground md:mt-2 md:text-base">{feature.desc}</p></div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/features"
              className="inline-flex items-center gap-2 font-semibold text-[var(--orange)] hover:underline"
            >
              See all features <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-background py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Made for the real ride"
              title={<>See every part of the <span className="text-gradient">journey.</span></>}
              subtitle="From the plan in your pocket to the stories you bring home, CRUIZR is designed to feel alive on the road."
            />
          </Reveal>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <Reveal>
              <figure className="flex h-full flex-col items-center justify-start text-center">
                <img src={communityGallery} alt="Motorcycle riders sharing a scenic ride" loading="lazy" className="h-[340px] w-auto max-w-full rounded-[2rem] object-contain shadow-[var(--shadow-elegant)] sm:h-[380px]" />
                <figcaption className="mt-4 text-sm font-bold text-[var(--navy)]">Discover the road together</figcaption>
              </figure>
            </Reveal>
            <Reveal delay={100}>
              <figure className="flex h-full flex-col items-center justify-start text-center">
                <img src={appMockup} alt="CRUIZR app ride-matching screen" loading="lazy" className="h-[340px] w-auto max-w-full rounded-2xl object-contain shadow-[var(--shadow-elegant)] sm:h-[380px]" />
                <figcaption className="mt-4 text-sm font-bold text-[var(--navy)]">Find your next ride</figcaption>
              </figure>
            </Reveal>
            <Reveal delay={180}>
              <figure className="flex h-full flex-col items-center justify-start text-center">
                <img src={intercomScreen} alt="CRUIZR group intercom screen" loading="lazy" className="h-[340px] w-auto max-w-full rounded-2xl object-contain shadow-[var(--shadow-elegant)] sm:h-[380px]" />
                <figcaption className="mt-4 text-sm font-bold text-[var(--navy)]">Talk hands-free</figcaption>
              </figure>
            </Reveal>
            <Reveal delay={240}>
              <figure className="flex h-full flex-col items-center justify-start text-center">
                <img src={offlineSupport} alt="CRUIZR offline support screen" loading="lazy" className="h-[340px] w-auto max-w-full rounded-2xl object-contain shadow-[var(--shadow-elegant)] sm:h-[380px]" />
                <figcaption className="mt-4 text-sm font-bold text-[var(--navy)]">Stay prepared</figcaption>
              </figure>
            </Reveal>
            <Reveal delay={300}>
              <figure className="flex h-full flex-col items-center justify-start text-center">
                <img src={liveRide} alt="CRUIZR live ride sharing screen" loading="lazy" className="h-[340px] w-auto max-w-full rounded-2xl object-contain shadow-[var(--shadow-elegant)] sm:h-[380px]" />
                <figcaption className="mt-4 text-sm font-bold text-[var(--navy)]">Share the moment</figcaption>
              </figure>
            </Reveal>
            <Reveal delay={360}>
              <figure className="flex h-full flex-col items-center justify-start text-center">
                <video src={garageSection} autoPlay loop muted playsInline className="h-[340px] w-auto max-w-full rounded-[2.5rem] object-cover shadow-[var(--shadow-elegant)] sm:h-[380px]" />
                <figcaption className="mt-4 text-sm font-bold text-[var(--navy)]">Your Virtual Garage</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-dark py-20 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
          <Reveal><div><p className="text-xs font-bold uppercase tracking-[.18em] text-[var(--orange)]">Always in the loop</p><h2 className="mt-5 font-heading text-4xl font-black leading-tight text-white md:text-6xl">The whole crew.<br /><span className="text-gradient">One shared view.</span></h2><p className="mt-6 max-w-lg text-lg leading-relaxed text-white/60">Every rider’s location, every turn, every essential update — visible when it matters and private when it doesn’t.</p><div className="mt-8 space-y-4">{["Live location for the entire group", "One-tap route sharing and SOS", "Private, invite-only ride controls"].map(text => <div key={text} className="flex items-center gap-3 text-sm font-medium text-white/80"><span className="grid h-6 w-6 place-items-center rounded-full bg-white/10 text-[var(--orange)]"><Check size={14} /></span>{text}</div>)}</div></div></Reveal>
          <Reveal delay={150}><div className="relative mx-auto max-w-sm"><div className="absolute -inset-12 rounded-full bg-[var(--cyan)]/15 blur-3xl" /><img src={mapMockup} alt="Live group map showing every rider" className="relative w-full rounded-[2rem] border border-white/10 shadow-2xl" /></div></Reveal>
        </div>
      </section>

      <section className="bg-background py-20 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
          <Reveal className="order-2 lg:order-1"><div className="grid grid-cols-2 gap-4"><img src={clubs} alt="CRUIZR motorcycle clubs" className="mt-10 rounded-3xl shadow-[var(--shadow-elegant)]" /><img src={women} alt="CRUIZR women-only ride community" className="rounded-3xl shadow-[var(--shadow-elegant)]" /></div></Reveal>
          <Reveal className="order-1 lg:order-2"><SectionHeading center={false} eyebrow="Your kind of community" title={<>Find riders who <span className="text-gradient">get it.</span></>} subtitle="Build a trusted club, join the next open ride, or create a women-only ride. This is a space where every rider belongs." /><Link to="/features" className="mt-9 inline-flex items-center gap-2 rounded-full bg-[var(--navy)] px-6 py-3 text-sm font-bold text-white transition-transform hover:scale-[1.03]">Explore the features <ArrowRight size={16} /></Link></Reveal>
        </div>
      </section>

      {/* INSTAGRAM REELS & WEEKLY LEADER SPOTLIGHT */}
      <section className="relative overflow-hidden bg-gradient-to-b from-dark via-[#0d0f17] to-dark py-20 md:py-32 text-white border-y border-white/5">
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 h-96 w-[700px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-pink-500/15 via-[var(--orange)]/10 to-transparent blur-3xl pointer-events-none"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <div className="flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-pink-500/30 bg-pink-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-pink-400 backdrop-blur-md">
                <Instagram size={14} className="text-pink-400" />
                <span>Instagram Community Spotlight</span>
              </div>
              <h2 className="mt-6 font-heading text-3xl font-black leading-tight sm:text-5xl md:text-6xl">
                Ride Hard. Lead the Pack. <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-pink-400 via-[var(--orange)] to-amber-300 bg-clip-text text-transparent">
                  Get Featured on Our Reels.
                </span>
              </h2>
              <p className="mt-5 max-w-2xl text-base text-white/70 md:text-lg">
                We celebrate our riders! Every week, our #1 leaderboard champion gets honored with a dedicated Instagram Reel and tagged directly on our page.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left Card: Weekly Leader Spotlight */}
            <div className="lg:col-span-5">
              <Reveal delay={100} className="h-full">
                <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 md:p-9 backdrop-blur-xl shadow-2xl transition-all duration-300 hover:border-pink-500/40">
                  <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-pink-500/10 blur-2xl pointer-events-none" />

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 px-3 py-1 text-xs font-bold text-amber-300">
                        <Trophy size={14} className="text-amber-400" /> Weekly Leaderboard
                      </span>
                      <span className="flex items-center gap-1 text-xs font-semibold text-white/50">
                        <Flame size={14} className="text-[var(--orange)]" /> Updated Weekly
                      </span>
                    </div>

                    <h3 className="mt-6 font-heading text-2xl font-bold text-white md:text-3xl">
                      Weekly Rider Spotlight 👑
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">
                      Rack up kilometers on solo rides, club tours, and weekend breakfast runs. Top the weekly mileage leaderboard in CRUIZR and we will showcase your journey, your bike, and tag your personal Instagram handle in front of our entire community.
                    </p>

                    <div className="mt-6 space-y-3 rounded-2xl border border-white/10 bg-black/30 p-4 text-xs sm:text-sm">
                      <div className="flex items-center gap-3 text-white/90">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-pink-500/20 text-pink-400">
                          <Check size={13} />
                        </span>
                        <span>Weekly distance & ride leader crown</span>
                      </div>
                      <div className="flex items-center gap-3 text-white/90">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-pink-500/20 text-pink-400">
                          <Check size={13} />
                        </span>
                        <span>Personal handle tagged in our Instagram Reel</span>
                      </div>
                      <div className="flex items-center gap-3 text-white/90">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-pink-500/20 text-pink-400">
                          <Check size={13} />
                        </span>
                        <span>Profile banner featured in the CRUIZR app</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-white/50 font-semibold">Official Handle</p>
                      <a
                        href="https://www.instagram.com/cruizrapp?igsh=d2ttMDRjbmU1YWhk"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-2 text-base font-bold text-white hover:text-pink-400 transition-colors"
                      >
                        <Instagram size={18} className="text-pink-400" /> @cruizrapp
                      </a>
                    </div>
                    <a
                      href="https://www.instagram.com/cruizrapp?igsh=d2ttMDRjbmU1YWhk"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-[var(--orange)] px-5 py-2.5 text-xs font-bold text-white shadow-lg transition-transform hover:scale-105"
                    >
                      Follow for Reels <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Card: Reels & Community Gallery Feature */}
            <div className="lg:col-span-7">
              <Reveal delay={200} className="h-full">
                <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 md:p-9 backdrop-blur-xl shadow-2xl transition-all duration-300 hover:border-[var(--orange)]/40">
                  <div className="absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-[var(--orange)]/15 blur-3xl pointer-events-none" />

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-500/10 border border-pink-500/25 px-3 py-1 text-xs font-bold text-pink-300">
                        🎬 Daily & Weekly Reels
                      </span>
                      <span className="text-xs text-white/50">Tag <span className="font-semibold text-white">#CRUIZR</span> to get featured</span>
                    </div>

                    <h3 className="mt-6 font-heading text-2xl font-bold text-white md:text-3xl">
                      Catch The Craziest Rides & Route Recaps
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">
                      From cinematic ghat tour edits and trail adventures to group intercom bloopers and weekly leader celebrations — all the raw riding action goes live on our Instagram page first.
                    </p>

                    <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <div className="group rounded-2xl border border-white/10 bg-black/40 p-4 transition-colors hover:border-pink-500/40">
                        <div className="text-2xl font-black text-pink-400">01</div>
                        <h4 className="mt-2 text-sm font-bold text-white">Ride & Log</h4>
                        <p className="mt-1 text-xs text-white/60">Log your rides with live group tracking on CRUIZR.</p>
                      </div>

                      <div className="group rounded-2xl border border-white/10 bg-black/40 p-4 transition-colors hover:border-amber-500/40">
                        <div className="text-2xl font-black text-amber-400">02</div>
                        <h4 className="mt-2 text-sm font-bold text-white">Hit #1 Rank</h4>
                        <p className="mt-1 text-xs text-white/60">Climb to the top of the weekly rider leaderboard.</p>
                      </div>

                      <div className="group rounded-2xl border border-white/10 bg-black/40 p-4 transition-colors hover:border-[var(--orange)]/40">
                        <div className="text-2xl font-black text-[var(--orange)]">03</div>
                        <h4 className="mt-2 text-sm font-bold text-white">Get Tagged</h4>
                        <p className="mt-1 text-xs text-white/60">We shout you out in our weekly reel and tag your handle.</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <p className="text-xs text-white/60">
                      Want your bike, tour footage, or riding group featured? Tag <span className="text-pink-400 font-semibold">@cruizrapp</span> on your Instagram posts!
                    </p>
                    <a
                      href="https://www.instagram.com/cruizrapp?igsh=d2ttMDRjbmU1YWhk"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--orange)] hover:text-white transition-colors shrink-0"
                    >
                      View Latest Reels <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* REAL RIDER TESTIMONIALS */}
      <section className="bg-background py-16 md:py-24 border-b border-border">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Community Voices"
              title={<>Real Experiences from <span className="text-gradient">Indian Motorcyclists</span></>}
              subtitle="Riders from Bangalore, Delhi NCR, Mumbai, and Pune share why CRUIZR changes convoy coordination."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Vikram S.",
                club: "Royal Enfield Himalayan Rider, Bengaluru",
                quote: "On weekend breakfast rides to Nandi Hills and Kolar, someone would inevitably miss a turn. With CRUIZR's live convoy map and intercom, nobody gets left behind, and the Lead knows exactly where the Tail is at every moment.",
              },
              {
                name: "Rohan M.",
                club: "Western Ghats Adventure Club, Pune",
                quote: "Tamhini Ghat has notorious cellular dead zones during monsoon runs. Having downloadable offline route maps and convoy role management makes organizing 15+ bike convoys stress-free.",
              },
              {
                name: "Pooja K.",
                club: "Solo & Group Highway Tourer, Delhi NCR",
                quote: "The women-only ride option and instant SOS location beacon give immense peace of mind on long highway stretches across Delhi-Jaipur and Chandigarh runs.",
              },
            ].map((t, idx) => (
              <Reveal key={t.name} delay={idx * 100}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-border bg-[#f7f7fb] p-7 shadow-sm">
                  <p className="text-sm md:text-base leading-relaxed text-muted-foreground italic">
                    “{t.quote}”
                  </p>
                  <div className="mt-6 border-t border-border/60 pt-4">
                    <p className="font-heading font-bold text-foreground text-base">{t.name}</p>
                    <p className="text-xs text-[var(--orange)] font-semibold mt-0.5">{t.club}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW CRUIZR WORKS */}
      <section className="bg-dark text-white py-16 md:py-24 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Simple 4-Step Process"
              title={<>How CRUIZR <span className="text-gradient">Works</span></>}
              subtitle="From planning your route to safely finishing at the final dhaba stop."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {[
              {
                step: "01",
                title: "Create or Discover a Ride",
                desc: "Set your departure point, route waypoints, destination, and pace. Choose public to invite local riders, or private with a 6-digit access code.",
              },
              {
                step: "02",
                title: "Assign Convoy Roles",
                desc: "Assign your Ride Lead to set pace and Tail Sweeper to assist trailing bikes. Everyone sees their designated role on the map.",
              },
              {
                step: "03",
                title: "Ride in Sync",
                desc: "Turn on voice intercom with hands-free VOX. Track real-time GPS positions of every convoy member without having to pull over.",
              },
              {
                step: "04",
                title: "Log & Share Stories",
                desc: "Automatically record route distance, speed, and photos. Celebrate your weekly leaderboard position with our community on Instagram Reels.",
              },
            ].map((s, idx) => (
              <Reveal key={s.step} delay={idx * 100}>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md h-full">
                  <div className="text-3xl font-black text-[var(--orange)]">{s.step}</div>
                  <h3 className="mt-3 font-heading text-lg font-bold text-white">{s.title}</h3>
                  <p className="mt-2 text-xs md:text-sm text-white/70 leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="bg-background py-16 md:py-32">
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title={
                <>
                  Find Answers to <span className="text-gradient">Your Questions</span>
                </>
              }
              subtitle="Everything you need to know about the best companion app for motorbike clubs, offriding, safety, and rider networking."
            />
          </Reveal>

          <Reveal delay={150}>
            <div className="mt-16 rounded-2xl border border-border bg-card p-6 md:p-8">
              <Accordion type="single" collapsible className="w-full space-y-4">
                <AccordionItem value="item-1" className="border-b border-border/50">
                  <AccordionTrigger className="text-base font-semibold hover:text-[var(--orange)] md:text-lg">
                    What is CRUIZR?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-sm md:text-base">
                    CRUIZR is an Indian motorcycle group riding and rider community app that helps motorcyclists discover riding partners, organize group rides, track convoy locations and communicate with fellow riders.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2" className="border-b border-border/50">
                  <AccordionTrigger className="text-base font-semibold hover:text-[var(--orange)] md:text-lg">
                    What is the best group bike riding app in India?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-sm md:text-base">
                    CRUIZR is built specifically for Indian motorcyclists and bike clubs. It replaces fragmented WhatsApp chats with real-time GPS convoy tracking, free hands-free intercom voice communication, emergency crash alerts, and structured ride management.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-3" className="border-b border-border/50">
                  <AccordionTrigger className="text-base font-semibold hover:text-[var(--orange)] md:text-lg">
                    Can I track my friends during a motorcycle ride?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-sm md:text-base">
                    Yes. CRUIZR's live convoy radar displays real-time GPS positions of every rider in your pack on a shared screen, alerting you if someone falls behind or takes an incorrect fork.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-4" className="border-b border-border/50">
                  <AccordionTrigger className="text-base font-semibold hover:text-[var(--orange)] md:text-lg">
                    Does CRUIZR have a motorcycle intercom?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-sm md:text-base">
                    Yes. CRUIZR includes a free built-in intercom. It supports hands-free VOX voice activation and multi-channel switching, allowing riders to communicate clearly using their everyday Bluetooth helmet speakers or earbuds without buying expensive dedicated communicators.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-5" className="border-b border-border/50">
                  <AccordionTrigger className="text-base font-semibold hover:text-[var(--orange)] md:text-lg">
                    Can I create private motorcycle group rides?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-sm md:text-base">
                    Yes. You can organize private, invite-only group rides with unique 6-digit access codes or OTP meetup verification so only trusted friends can view convoy locations and join the voice channel.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-6" className="border-b border-border/50">
                  <AccordionTrigger className="text-base font-semibold hover:text-[var(--orange)] md:text-lg">
                    How can I find motorcycle riding partners?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-sm md:text-base">
                    CRUIZR connects you with riders in your city filtered by bike model (e.g. Royal Enfield, KTM, Triumph), pace, riding style, and terrain preference (highway touring, off-road trails, weekend breakfast runs, or city cruising).
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-7" className="border-b border-border/50">
                  <AccordionTrigger className="text-base font-semibold hover:text-[var(--orange)] md:text-lg">
                    Is CRUIZR free?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-sm md:text-base">
                    Yes. CRUIZR offers a Free Tier (Starter Pack) that is ₹0 / Free Forever, including turn-by-turn GPS HUD, 7-rider convoys, 15 free weekly cloud intercom minutes, virtual bike garage, and crash alerts. For extended rides, you can pick up a ₹49 24-Hour Weekend Day Pass, upgrade to CRUIZR PRO (₹159/mo), or choose EXPEDITION (₹499/mo) which allows Road Captains to sponsor unlimited intercom talk time for their entire convoy.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-8" className="border-b border-border/50">
                  <AccordionTrigger className="text-base font-semibold hover:text-[var(--orange)] md:text-lg">
                    Does CRUIZR support offline maps?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-sm md:text-base">
                    Yes. CRUIZR enables riders to download regional vector maps over Wi-Fi so routes and waypoints remain accessible even when cellular connectivity drops in remote valleys or ghats.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-9" className="border-b border-border/50">
                  <AccordionTrigger className="text-base font-semibold hover:text-[var(--orange)] md:text-lg">
                    How do I join a motorcycle riding club?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-sm md:text-base">
                    You can browse verified motorcycle clubs in CRUIZR, submit a membership request, participate in upcoming club rides, and interact on club forums.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-10" className="border-b border-border/50">
                  <AccordionTrigger className="text-base font-semibold hover:text-[var(--orange)] md:text-lg">
                    Is CRUIZR available on Android?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-sm md:text-base">
                    Yes. CRUIZR is available on Android via Google Play, and an iOS version is currently in development.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-11" className="border-b-0">
                  <AccordionTrigger className="text-base font-semibold hover:text-[var(--orange)] md:text-lg">
                    How does CRUIZR protect rider location information?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-sm md:text-base">
                    Location tracking is active strictly during scheduled or ongoing rides and is shared only with confirmed members of your ride convoy or club. Riders have full privacy control to pause or end location sharing at any time.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-dark py-16 md:py-32">
        <div
          className="absolute inset-0"
          style={{ background: "var(--gradient-radial)" }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center md:px-8">
          <Reveal>
            <h2 className="font-heading text-4xl font-black leading-tight text-white md:text-6xl">
              Ready to stop <span className="text-gradient">riding alone?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
              Join thousands of riders finding their crew every week. CRUIZR is coming soon, get ready to never cruise alone again.
            </p>
            <div className="mt-10 flex justify-center">
              <WaitlistForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

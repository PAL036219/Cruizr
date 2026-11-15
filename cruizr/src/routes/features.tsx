import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Users,
  MapPin,
  Radio,
  Lock,
  Trophy,
  Video,
  Wrench,
  WifiOff,
  Crown,
  Volume2,
  Compass,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Zap,
} from "lucide-react";
import { StoreBadges } from "../components/StoreBadges";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";

export const Route = createFileRoute("/features")({
  head: () => ({
    meta: [
      {
        title: "CRUIZR Features — 0G CruizrMesh, Live Convoy Radar & Intercom",
      },
      {
        name: "description",
        content:
          "Explore all CRUIZR production features: 0G Offline CruizrMesh P2P intercom, live GPS convoy radar, 999-rider peloton groups, high-G crash SOS, Virtual Bike Garage, and Convoy Sponsorship.",
      },
      {
        name: "keywords",
        content:
          "motorcycle ride tracking app, cruizrmesh offline, free motorcycle intercom app India, group motorcycle GPS tracking, motorcycle club management app, motorcycle crash detection app, road captain intercom priority, offline motorcycle maps, virtual bike garage",
      },
      {
        property: "og:title",
        content: "CRUIZR Features — 0G CruizrMesh, Live Convoy Radar & Intercom",
      },
      {
        property: "og:description",
        content:
          "India's dedicated motorcycle group riding platform: 0G CruizrMesh, live convoy radar, 120 km/h AI wind gate, high-G crash SOS, and Convoy Leader Pass.",
      },
      { property: "og:url", content: "https://www.cruizr.in/features" },
      {
        property: "og:image",
        content:
          "https://storage.googleapis.com/gpt-engineer-file-uploads/3xuYR1aDiFRPPjvXP3CgYQXGxhr1/social-images/social-1783841341750-Cruizr_Logo.webp",
      },
      {
        property: "og:image:alt",
        content: "CRUIZR Features — Complete Motorcycle Companion Platform",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "CRUIZR Features — 0G CruizrMesh, Live Convoy Radar & Intercom",
      },
      {
        name: "twitter:description",
        content:
          "Live convoy radar, 0G CruizrMesh P2P intercom, high-G crash SOS, 999-rider convoys, and Convoy Leader Pass.",
      },
      {
        name: "twitter:image",
        content:
          "https://storage.googleapis.com/gpt-engineer-file-uploads/3xuYR1aDiFRPPjvXP3CgYQXGxhr1/social-images/social-1783841341750-Cruizr_Logo.webp",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.cruizr.in/features" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": "https://www.cruizr.in/features#webpage",
              url: "https://www.cruizr.in/features",
              name: "CRUIZR Features — 0G CruizrMesh, Live Convoy Radar & Intercom",
              description:
                "Explore all live features of India's motorcycle companion app: CruizrMesh, group GPS tracking, club management, crash alerts, and more.",
              isPartOf: { "@id": "https://www.cruizr.in/#website" },
              breadcrumb: {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: "https://www.cruizr.in/",
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Features",
                    item: "https://www.cruizr.in/features",
                  },
                ],
              },
            },
          ],
        }),
      },
    ],
  }),
  component: FeaturesPage,
});

const FEATURE_CATEGORIES = [
  {
    category: "Communication & Audio",
    tagline: "Crystal-clear hands-free voice across mountains and highways",
    items: [
      {
        icon: WifiOff,
        title: "0G CruizrMesh™ P2P Walkie-Talkie",
        badge: "0G OFFLINE",
        color: "text-blue-400",
        body: "True peer-to-peer radio communication over Bluetooth and Wi-Fi Direct. When cellular signal drops to zero in Himalayan passes or Western Ghats valleys, phones daisy-chain directly together with zero data usage.",
      },
      {
        icon: Radio,
        title: "Long-Range Cloud Voice Relay",
        badge: "4G / 5G / WI-FI",
        color: "text-[var(--orange)]",
        body: "Powered by low-latency Agora RTC technology. Extends group audio over 50+ km so lead riders at highway toll plazas can coordinate smoothly with the tail sweeper without range dropouts.",
      },
      {
        icon: Volume2,
        title: "AI Wind Noise Gate (120 km/h)",
        badge: "SMART DSP",
        color: "text-emerald-400",
        body: "Intelligent audio gating tuned for Indian highway cruising speeds. Suppresses wind buffeting and loud engine exhaust noise so only pure vocal frequencies cut through your helmet earphones.",
      },
      {
        icon: Crown,
        title: "PTT Floor Priority & Convoy Sponsorship",
        badge: "MARSHAL RANKING",
        color: "text-purple-400",
        body: "Hierarchy that keeps large convoys safe: Rank 10 (Riders), Rank 80 (PRO Marshals), and Rank 90–100 (Road Captains). With EXPEDITION, the Road Captain's pass sponsors 100% free unlimited talk time for every joined rider.",
      },
    ],
  },
  {
    category: "Convoy Coordination & Radar",
    tagline: "Never lose a rider, never miss an exit",
    items: [
      {
        icon: MapPin,
        title: "Live Convoy Radar Map",
        badge: "REAL-TIME GPS",
        color: "text-[var(--cyan)]",
        body: "See every bike's real-time position, speed, and heading on an interactive vector map. Smooth marker animations prevent stuttering and let everyone see convoy spread at a glance.",
      },
      {
        icon: Users,
        title: "7-Rider to 999-Rider Peloton Groups",
        badge: "RALLY SCALING",
        color: "text-[var(--orange)]",
        body: "Free accounts create or join tight 7-bike squads. Upgrade to PRO or EXPEDITION to unlock massive 999-rider peloton convoys for club anniversaries, rallies, and state touring chapters.",
      },
      {
        icon: Compass,
        title: "Turn-by-Turn GPS HUD & Lean Angle",
        badge: "RIDER DASHBOARD",
        color: "text-amber-400",
        body: "A clean high-contrast cockpit dashboard showing digital speedometer, compass heading, route turns, and live lean-angle sensor readings built for bright sunlight and riding gloves.",
      },
      {
        icon: Lock,
        title: "Private PIN & OTP Meetup Verification",
        badge: "VERIFIED SAFETY",
        color: "text-emerald-400",
        body: "Lock down convoy coordinates with secure 6-digit access codes. At ride start, physical OTP check-ins confirm rider presence at the dhaba or petrol pump before engines roll.",
      },
    ],
  },
  {
    category: "Safety, Garage & Community",
    tagline: "Built to protect your machine and celebrate your journey",
    items: [
      {
        icon: ShieldAlert,
        title: "High-G Crash Detection & Emergency SOS",
        badge: "AUTONOMOUS TELEMETRY",
        color: "text-rose-400",
        body: "Monitors onboard accelerometers and gyroscopes for high-G impacts and unnatural bike orientations. Features a 10s audio cancel countdown before automated WhatsApp/SMS dispatch sends exact GPS coordinates to emergency contacts.",
      },
      {
        icon: Wrench,
        title: "Virtual Bike Garage",
        badge: "MACHINE HEALTH",
        color: "text-amber-400",
        body: "Manage your motorcycle's vital maintenance records in one spot. Tracks odometer mileage, next engine oil changes, chain lubrication, brake pad checks, and sends alerts for PUC and insurance expiry dates.",
      },
      {
        icon: Trophy,
        title: "Daily & Weekly Leaderboard Radar",
        badge: "COMMUNITY SPOTLIGHT",
        color: "text-yellow-400",
        body: "Compete on distance logged across solo and club rides. Top weekly riders get featured and tagged directly on our official Instagram Reels (@cruizrapp), earning Gold Crown and Purple Elite club badges.",
      },
      {
        icon: Video,
        title: "GoPro Telemetry Render Studio",
        badge: "METADATA OVERLAY",
        color: "text-cyan-400",
        body: "Extracts .gpmf sensor data directly from action camera files to generate MotoGP-style video overlays with speedometers, G-force meters, and route maps ready for Instagram Reels.",
      },
    ],
  },
];

function FeaturesPage() {
  return (
    <div className="relative overflow-hidden bg-background pt-20 pb-16 md:pt-32 md:pb-24">
      {/* Background gradients */}
      <div className="absolute top-0 inset-x-0 h-[600px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#111C2E] via-background to-background -z-10" />
      <div className="absolute -top-[20%] -right-[10%] h-[500px] w-[500px] rounded-full bg-[var(--orange)]/10 blur-[130px] pointer-events-none" />
      <div className="absolute -left-[10%] top-[25%] h-[500px] w-[500px] rounded-full bg-[var(--cyan)]/10 blur-[130px] pointer-events-none" />

      {/* HERO SECTION */}
      <section className="relative mx-auto max-w-5xl px-4 sm:px-6 md:px-8 text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--orange)]/30 bg-[var(--orange)]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[var(--orange)] mb-4">
            <Zap size={14} className="text-[var(--orange)]" />
            <span>Complete Biker Platform</span>
          </span>
          <h1 className="font-heading text-4xl font-black leading-tight text-foreground sm:text-5xl md:text-7xl">
            Engineered for Convoys. <br />
            <span className="text-gradient">Every Tool a Rider Actually Needs.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg leading-relaxed">
            Built from scratch for Indian motorcyclists and riding clubs — combining 0G CruizrMesh walkie-talkie, live GPS radar, high-G crash SOS, and full convoy sponsorship into a single high-performance app.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#features-breakdown"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--orange)] px-6 py-3 text-xs md:text-sm font-bold text-white shadow-lg transition-transform hover:scale-105"
            >
              <span>Explore All Features</span>
              <ArrowRight size={14} />
            </a>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-6 py-3 text-xs md:text-sm font-bold text-foreground hover:bg-card transition-colors"
            >
              <span>View Pricing Plans</span>
            </Link>
          </div>
        </Reveal>
      </section>

      {/* FEATURE PILLARS SECTION */}
      <section id="features-breakdown" className="mt-20 scroll-mt-28 mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
        <div className="space-y-20 md:space-y-28">
          {FEATURE_CATEGORIES.map((cat, catIdx) => (
            <div key={cat.category}>
              <Reveal>
                <div className="border-b border-border/60 pb-4 mb-10">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[var(--orange)]">
                    Pillar {catIdx + 1}
                  </span>
                  <h2 className="font-heading text-2xl md:text-4xl font-black text-foreground mt-1">
                    {cat.category}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    {cat.tagline}
                  </p>
                </div>
              </Reveal>

              <div className="grid gap-6 md:grid-cols-2">
                {cat.items.map((feat, fIdx) => (
                  <Reveal key={feat.title} delay={fIdx * 100}>
                    <div className="group relative flex h-full flex-col justify-between rounded-3xl border border-border/80 bg-card/70 p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--orange)]/40 hover:shadow-xl">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-5">
                          <div
                            className={`grid h-12 w-12 place-items-center rounded-2xl bg-muted/60 transition-transform duration-300 group-hover:scale-110 ${feat.color}`}
                          >
                            <feat.icon size={24} />
                          </div>
                          <span className="rounded-full bg-muted/50 border border-border/40 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-muted-foreground">
                            {feat.badge}
                          </span>
                        </div>
                        <h3 className="font-heading text-xl font-bold text-foreground">
                          {feat.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                          {feat.body}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground">
                        <span className="font-medium">Production Ready</span>
                        <span className="text-emerald-400 font-bold flex items-center gap-1">
                          ● Active
                        </span>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HARDWARE VS CRUIZR CALLOUT */}
      <section className="mt-24 mx-auto max-w-5xl px-4 sm:px-6 md:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#111C2E] via-card to-background p-8 md:p-12 shadow-2xl backdrop-blur-xl">
            <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-[var(--orange)]/10 blur-3xl pointer-events-none" />
            <div className="text-center max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--orange)]/20 border border-[var(--orange)]/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--orange)] mb-3">
                <Sparkles size={14} /> The CRUIZR Difference
              </span>
              <h3 className="font-heading text-2xl md:text-4xl font-black text-white">
                Replace ₹25,000+ Hardware with Your Smartphone
              </h3>
              <p className="mt-3 text-sm md:text-base text-white/70 leading-relaxed">
                Traditional Bluetooth helmet mesh communicators lock you into proprietary ecosystems, drop connection after 1.2 km, and cost ₹20,000+ per unit. CRUIZR works with standard earphones, scales to 999 riders, and provides both 0G offline CruizrMesh and unlimited 4G/5G cloud relay.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--orange)] px-6 py-3 text-xs md:text-sm font-bold text-white shadow-lg transition-transform hover:scale-105"
                >
                  <span>Explore Free & Pro Plans</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* CTA SECTION */}
      <section className="mt-20 border-t border-border/40 bg-dark py-16 sm:py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 md:px-8">
          <SectionHeading
            invert
            title={<span className="text-white">Start Riding with Your Crew Today</span>}
            subtitle={
              <span className="text-white/70">
                Download CRUIZR on Android, set up your garage, and invite your squad onto the live convoy radar.
              </span>
            }
          />
          <div className="mt-8 flex justify-center sm:mt-10">
            <StoreBadges dark />
          </div>
        </div>
      </section>
    </div>
  );
}

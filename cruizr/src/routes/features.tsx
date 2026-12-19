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
  ArrowRight,
  ShieldAlert,
  Check,
  Minus,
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
          "Explore all CRUIZR production features: 0G Offline CruizrMesh P2P intercom, live GPS convoy radar, 999-rider peloton groups, high-G crash SOS, Virtual Bike Garage, and My Riding Map heatmap.",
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
          "India's dedicated motorcycle group riding platform: 0G CruizrMesh, live convoy radar, 120 km/h AI wind gate, high-G crash SOS, and personal riding heatmap.",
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
          "Live convoy radar, 0G CruizrMesh P2P intercom, high-G crash SOS, 999-rider convoys, and personal riding map heatmap.",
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

const KEY_SPECS = [
  { value: "0G P2P", label: "Bluetooth + Wi-Fi Direct mesh" },
  { value: "999", label: "Max riders per peloton" },
  { value: "120 km/h", label: "Highway wind-gate DSP" },
  { value: "10 sec", label: "Crash SOS cancel window" },
];

const FEATURE_CATEGORIES = [
  {
    id: "communication",
    index: "01",
    category: "Communication & Audio",
    tagline:
      "Hands-free group voice built for highway wind noise and zero-signal mountain passes.",
    items: [
      {
        icon: WifiOff,
        title: "0G CruizrMesh™ P2P Walkie-Talkie",
        tag: "Offline Mesh",
        spec: "Bluetooth + Wi-Fi Direct • Zero cellular data",
        body: "Peer-to-peer radio over Bluetooth and Wi-Fi Direct. When mobile signal drops to zero in Himalayan passes or Western Ghats valleys, nearby phones daisy-chain directly together.",
      },
      {
        icon: Radio,
        title: "Long-Range Cloud Voice Relay",
        tag: "4G / 5G / Wi-Fi",
        spec: "Agora RTC • 50+ km convoy range",
        body: "Low-latency Agora RTC voice rooms keep lead riders at highway toll plazas connected to the tail sweeper without the 1 km dropout limits of Bluetooth headsets.",
      },
      {
        icon: Volume2,
        title: "AI Wind Noise Gate",
        tag: "Audio DSP",
        spec: "Tuned up to 120 km/h cruising speeds",
        body: "Real-time audio gating calibrated for Indian highway speeds. Cuts wind buffeting and exhaust drone so voice stays clear on standard wired or Bluetooth earphones.",
      },
      {
        icon: Crown,
        title: "PTT Floor Priority",
        tag: "Marshal Control",
        spec: "Ranks 10 / 80 / 90–100 • Instant safety override",
        body: "Clear hierarchy for large rides: Rank 10 Riders, Rank 80 PRO Marshals, and Rank 90–100 Road Captains so critical safety calls always cut through convoy chatter.",
      },
    ],
  },
  {
    id: "radar",
    index: "02",
    category: "Convoy Coordination & Radar",
    tagline:
      "Keep every rider accounted for from morning meetup to final destination.",
    items: [
      {
        icon: MapPin,
        title: "Live Convoy Radar Map",
        tag: "Real-Time GPS",
        spec: "Live heading, speed & spread tracking",
        body: "Track every bike's position, speed, and heading on an interactive vector map with smooth marker interpolation so you can read convoy spacing at a glance.",
      },
      {
        icon: Users,
        title: "7-Rider to 999-Rider Pelotons",
        tag: "Group Scaling",
        spec: "7 free • Up to 999 on PRO & EXPEDITION",
        body: "Free accounts host tight 7-bike weekend squads. PRO and EXPEDITION scale up to 999-rider convoys for club anniversaries, rallies, and inter-state tours.",
      },
      {
        icon: Compass,
        title: "Turn-by-Turn HUD & Lean Angle",
        tag: "Cockpit View",
        spec: "High-contrast • Glove-friendly layout",
        body: "A stripped-back cockpit showing digital speed, compass heading, route turns, and live lean-angle telemetry designed to stay readable in direct sunlight.",
      },
      {
        icon: Lock,
        title: "Private PIN & OTP Meetup Check-In",
        tag: "Access Control",
        spec: "6-digit convoy PIN • Physical start OTP",
        body: "Protect convoy routes with 6-digit access codes. Before rollout, physical OTP check-ins verify who has actually reached the dhaba or fuel stop.",
      },
    ],
  },
  {
    id: "safety-garage",
    index: "03",
    category: "Safety, Garage & Community",
    tagline:
      "Autonomous crash response, machine maintenance logs, and telemetry exports in one place.",
    items: [
      {
        icon: ShieldAlert,
        title: "High-G Crash Detection & SOS",
        tag: "Autonomous Safety",
        spec: "10s audio cancel • WhatsApp & SMS GPS pin",
        body: "Monitors phone accelerometers and gyroscopes for high-G impacts and abnormal bike tilt. Triggers a 10-second audio countdown before dispatching your exact GPS pin via WhatsApp and SMS.",
      },
      {
        icon: Wrench,
        title: "Virtual Bike Garage",
        tag: "Maintenance",
        spec: "Oil, chain, brakes, PUC & insurance alerts",
        body: "Log odometer mileage, oil intervals, chain lube, and brake pad checks in one place, with timely reminders before PUC or insurance policies expire.",
      },
      {
        icon: Trophy,
        title: "Daily & Weekly Leaderboard Radar",
        tag: "Clubs & Rankings",
        spec: "Solo & club distance • @cruizrapp features",
        body: "Track distance across solo runs and club rides. Top weekly riders earn Gold Crown and Purple Elite badges and get tagged on official @cruizrapp Instagram Reels.",
      },
      {
        icon: Video,
        title: "GoPro Telemetry Render Studio",
        tag: "Video Overlay",
        spec: "Native .gpmf sensor extraction",
        body: "Reads .gpmf metadata straight from action camera footage to render speedometers, G-force gauges, and route traces formatted for Reels and Shorts.",
      },
    ],
  },
];

const COMPARISON_ROWS = [
  {
    feature: "Upfront Hardware Cost",
    hardware: "₹20,000 – ₹35,000+ per helmet",
    cruizr: "₹0 (uses your phone & earphones)",
  },
  {
    feature: "Maximum Range",
    hardware: "1.2 – 1.6 km line-of-sight",
    cruizr: "50+ km over 4G/5G + 0G P2P mesh",
  },
  {
    feature: "Group Capacity",
    hardware: "Typically 4 – 15 riders",
    cruizr: "Up to 999 riders in one convoy",
  },
  {
    feature: "Brand Lock-In",
    hardware: "Proprietary mesh ecosystems",
    cruizr: "Works across any Android & headset",
  },
  {
    feature: "Crash SOS & Live Radar",
    hardware: "Not included",
    cruizr: "Built-in GPS radar & High-G SOS",
  },
];

function FeaturesPage() {
  return (
    <div className="bg-background pt-24 pb-0 md:pt-32">
      {/* HERO — Left-aligned editorial header */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--orange)]">
              Platform Capabilities
            </p>
            <h1 className="mt-4 font-heading text-4xl font-black tracking-tight text-foreground sm:text-5xl md:text-6xl leading-[1.06]">
              Built for Indian convoys.
              <span className="block text-muted-foreground">
                No ₹25k helmet hardware required.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              CRUIZR combines offline 0G P2P intercom, 4G/5G voice relay, live
              convoy GPS radar, high-G crash SOS, and a virtual bike garage into
              one focused riding system.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#communication"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--orange)] px-6 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
              >
                <span>Browse Specifications</span>
                <ArrowRight size={15} />
              </a>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted/50"
              >
                <span>Compare Plans</span>
              </Link>
            </div>
          </div>

          {/* Crisp Spec Strip */}
          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
            {KEY_SPECS.map((stat) => (
              <div key={stat.label} className="bg-card px-5 py-5 sm:px-6">
                <div className="font-heading text-2xl font-black tracking-tight text-foreground sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* STICKY SECTION INDEX */}
      <nav
        aria-label="Feature categories"
        className="sticky top-16 z-20 mt-14 border-y border-border/80 bg-background/90 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl items-center gap-6 overflow-x-auto px-4 py-3.5 text-xs font-semibold sm:px-6 md:px-8">
          {FEATURE_CATEGORIES.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="mr-1.5 font-mono text-[var(--orange)]">
                {cat.index}
              </span>
              {cat.category}
            </a>
          ))}
          <a
            href="#comparison"
            className="ml-auto whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground"
          >
            Hardware vs. CRUIZR
          </a>
        </div>
      </nav>

      {/* FEATURE PILLARS */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:px-8 md:py-24">
        <div className="space-y-24 md:space-y-32">
          {FEATURE_CATEGORIES.map((cat) => (
            <div key={cat.id} id={cat.id} className="scroll-mt-32">
              <Reveal>
                <div className="grid gap-4 pb-8 md:grid-cols-12 md:items-end">
                  <div className="md:col-span-7">
                    <span className="font-mono text-xs font-bold tracking-widest text-[var(--orange)]">
                      {cat.index} / PILLAR
                    </span>
                    <h2 className="mt-2 font-heading text-2xl font-black tracking-tight text-foreground sm:text-3xl md:text-4xl">
                      {cat.category}
                    </h2>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground md:col-span-5 md:text-right">
                    {cat.tagline}
                  </p>
                </div>
              </Reveal>

              {/* Architectural hairline 2x2 grid */}
              <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
                {cat.items.map((feat, fIdx) => (
                  <Reveal key={feat.title} delay={fIdx * 60}>
                    <article className="group flex h-full flex-col justify-between bg-card p-6 transition-colors hover:bg-muted/25 sm:p-8">
                      <div>
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors group-hover:border-[var(--orange)]/50 group-hover:text-[var(--orange)]">
                            <feat.icon size={19} strokeWidth={2} />
                          </div>
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                            {feat.tag}
                          </span>
                        </div>

                        <h3 className="mt-6 font-heading text-lg font-bold tracking-tight text-foreground sm:text-xl">
                          {feat.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                          {feat.body}
                        </p>
                      </div>

                      <div className="mt-7 border-t border-border/60 pt-4">
                        <span className="font-mono text-xs text-foreground/80">
                          {feat.spec}
                        </span>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MY RIDING MAP & HEATMAP SPOTLIGHT */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 md:px-8 md:pb-24">
        <Reveal>
          <div className="rounded-2xl border border-amber-500/35 bg-gradient-to-br from-amber-500/10 via-card to-card p-6 sm:p-8 md:p-10">
            <div className="grid gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-8">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-amber-400">
                  New • Personal Exploration
                </span>
                <h2 className="mt-2 font-heading text-2xl font-black tracking-tight text-foreground sm:text-3xl">
                  My Riding Map &amp; Route Coverage Heatmap
                </h2>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  See every highway, ghat, and state you have conquered on one glowing dark cartographic India map. Filter by This Week, This Month, or All Time, compare coverage with top riders, and track total km, ride time, average speed, and rides completed.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 md:col-span-4">
                {[
                  { value: "14+", label: "States tracked" },
                  { value: "3 Modes", label: "My Map • #1 • Compare" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-border bg-background/70 p-4 text-center">
                    <div className="font-heading text-lg font-black text-foreground">{stat.value}</div>
                    <div className="mt-0.5 text-[11px] text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* HARDWARE VS CRUIZR COMPARISON TABLE */}
      <section
        id="comparison"
        className="scroll-mt-32 border-t border-border/70 bg-muted/20 py-16 md:py-24"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 md:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--orange)]">
                Why Software Wins
              </p>
              <h2 className="mt-2 font-heading text-2xl font-black tracking-tight text-foreground sm:text-3xl md:text-4xl">
                Traditional Helmet Intercoms vs. CRUIZR
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Dedicated Bluetooth mesh units lock clubs into expensive
                hardware and drop off once a pack stretches past a kilometer.
                Here is how CRUIZR compares on the road.
              </p>
            </div>

            <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/40">
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Capability
                      </th>
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Bluetooth Helmet Units
                      </th>
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[var(--orange)]">
                        CRUIZR App
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/70">
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.feature} className="transition-colors hover:bg-muted/20">
                        <td className="px-6 py-4 font-semibold text-foreground">
                          {row.feature}
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">
                          <span className="inline-flex items-center gap-2">
                            <Minus size={14} className="shrink-0 opacity-50" />
                            {row.hardware}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-medium text-foreground">
                          <span className="inline-flex items-center gap-2">
                            <Check
                              size={15}
                              className="shrink-0 text-[var(--orange)]"
                            />
                            {row.cruizr}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between flex-wrap gap-4">
              <p className="text-xs text-muted-foreground">
                Works with any standard wired, neckband, or helmet Bluetooth
                earphones.
              </p>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 text-sm font-bold text-[var(--orange)] hover:underline"
              >
                <span>See Free, PRO &amp; EXPEDITION plans</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="border-t border-border/40 bg-dark py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 md:px-8">
          <SectionHeading
            invert
            title={
              <span className="text-white">
                Start Riding with Your Crew Today
              </span>
            }
            subtitle={
              <span className="text-white/70">
                Download CRUIZR on Android, set up your garage, and bring your
                squad onto the live convoy radar.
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

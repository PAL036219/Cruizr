import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Check,
  X,
  Crown,
  Rocket,
  ShieldAlert,
  MapPin,
  Radio,
  Zap,
  Sparkles,
  Users,
  Compass,
  Flame,
  Volume2,
  Clock,
  ChevronRight,
} from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { StoreBadges } from "../components/StoreBadges";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      {
        title: "CRUIZR Pricing & Plans — Free, Day Pass, PRO & Expedition",
      },
      {
        name: "description",
        content:
          "Explore CRUIZR plans: Free Forever (₹0), 24-Hour Weekend Day Pass (₹49), CRUIZR PRO (₹159/mo), and EXPEDITION Road Captain Tier (₹499/mo). Offline CruizrMesh, live convoy radar, cloud voice intercom & crash SOS.",
      },
      {
        name: "keywords",
        content:
          "motorcycle app pricing, CRUIZR PRO, cruizrmesh pricing, free motorcycle intercom app, motorcycle day pass, road captain app, motorcycle convoy sponsorship, motorcycle trip planner price, biker app plans India",
      },
      {
        property: "og:title",
        content: "CRUIZR Pricing & Plans — Free, Day Pass, PRO & Expedition",
      },
      {
        property: "og:description",
        content:
          "Pick the perfect plan for your ride. Free Starter Pack, 24-Hour Weekend Pass (₹49), CRUIZR PRO (₹159/mo), and EXPEDITION (₹499/mo) with full Convoy Leader Sponsorship.",
      },
      { property: "og:url", content: "https://www.cruizr.in/pricing" },
      {
        property: "og:image",
        content:
          "https://storage.googleapis.com/gpt-engineer-file-uploads/3xuYR1aDiFRPPjvXP3CgYQXGxhr1/social-images/social-1783841341750-Cruizr_Logo.webp",
      },
      {
        property: "og:image:alt",
        content: "CRUIZR App Pricing & Membership Plans",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:site_name", content: "CRUIZR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@cruizrapp" },
      {
        name: "twitter:title",
        content: "CRUIZR Pricing & Plans — Free, Day Pass, PRO & Expedition",
      },
      {
        name: "twitter:description",
        content:
          "Choose your tier: Free Forever (₹0), 24H Pass (₹49), PRO (₹159/mo), or EXPEDITION (₹499/mo) with complete convoy sponsorship.",
      },
      {
        name: "twitter:image",
        content:
          "https://storage.googleapis.com/gpt-engineer-file-uploads/3xuYR1aDiFRPPjvXP3CgYQXGxhr1/social-images/social-1783841341750-Cruizr_Logo.webp",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.cruizr.in/pricing" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": "https://www.cruizr.in/pricing#webpage",
              url: "https://www.cruizr.in/pricing",
              name: "CRUIZR Pricing & Plans — Free, Day Pass, PRO & Expedition",
              description:
                "Official pricing for CRUIZR motorcycle companion app: Free Starter, 24-Hour Day Pass, CRUIZR PRO, and EXPEDITION Road Captain tier.",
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
                    name: "Pricing",
                    item: "https://www.cruizr.in/pricing",
                  },
                ],
              },
            },
          ],
        }),
      },
    ],
  }),
  component: PricingPage,
});

interface Plan {
  id: string;
  name: string;
  tagline: string;
  badge?: string;
  priceDisplay: {
    monthly: string;
    yearly?: string;
    subtext: string;
    savingsBadge?: string;
  };
  targetAudience: string;
  colorScheme: "slate" | "amber" | "orange" | "purple";
  features: string[];
  highlightFeatures: { icon: any; title: string; desc: string }[];
  ctaText: string;
}

const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free Tier",
    tagline: "The Starter Pack",
    priceDisplay: {
      monthly: "₹0",
      subtext: "Free Forever",
    },
    targetAudience:
      "Casual weekend riders, solo commuters, and riders joining group convoys.",
    colorScheme: "slate",
    features: [
      "Turn-by-Turn GPS Navigation & HUD (Speedometer, Compass, Lean-Angle)",
      "7-Rider Convoy Group (Create or join group rides up to 7 bikes)",
      "15 Free Voice Minutes per week over cloud relay",
      "Full Convoy Leader Pass support (Free unlimited intercom when lead has EXPEDITION)",
      "Native High-G Emergency Crash Alert with 1-tap WhatsApp & SMS GPS pin",
      "Daily Leaderboard & Radar (Live nearby biker beacons)",
      "Virtual Bike Garage (Odometer, service dates, PUC & insurance expiry)",
      "Community Feed, Daily Moto Polls & Ride Q&A",
    ],
    highlightFeatures: [
      {
        icon: Compass,
        title: "GPS HUD & Radar",
        desc: "Speedometer, compass, lean angle, and live nearby rider beacons.",
      },
      {
        icon: Users,
        title: "7-Rider Convoys",
        desc: "Assemble your squad with live map tracking and safety check-ins.",
      },
      {
        icon: ShieldAlert,
        title: "Crash SOS",
        desc: "Instant high-G collision detection with 1-tap WhatsApp/SMS dispatch.",
      },
    ],
    ctaText: "Start Free Forever",
  },
  {
    id: "day-pass",
    name: "24-Hour Day Pass",
    tagline: "Weekend Warrior",
    priceDisplay: {
      monthly: "₹49",
      subtext: "24 Hours (Single Purchase, No Auto-Renewal)",
    },
    targetAudience:
      "Bikers who only ride on Sunday mornings or occasional long weekends.",
    colorScheme: "amber",
    features: [
      "24 Hours of Unlimited CruizrMesh (Zero cellular data needed)",
      "Automated Cloud Voice Relay Fallback (7.5s failover when separated)",
      "AI Wind Noise Gate (High-speed audio filtering at 120 km/h)",
      "Full Crash Detection & Mesh SOS (Alerts entire convoy if a bike stops abruptly)",
      "Amber 24H Pass Profile Badge (Stand out on the convoy radar)",
      "All Free Tier features included",
    ],
    highlightFeatures: [
      {
        icon: Zap,
        title: "Unlimited CruizrMesh",
        desc: "Zero-data P2P intercom for 24 hours of uninterrupted ride talk.",
      },
      {
        icon: Volume2,
        title: "AI Wind Noise Gate",
        desc: "Active suppression tuned for highway speeds up to 120 km/h.",
      },
      {
        icon: Clock,
        title: "No Auto-Renewal",
        desc: "Single ₹49 pass. Activates on demand for your weekend sprint.",
      },
    ],
    ctaText: "Get 24H Day Pass",
  },
  {
    id: "pro",
    name: "CRUIZR PRO",
    tagline: "Most Popular",
    badge: "⭐ MOST POPULAR",
    priceDisplay: {
      monthly: "₹159",
      yearly: "₹1,499",
      subtext: "per month",
      savingsBadge: "Save 21% with Annual",
    },
    targetAudience:
      "Daily riders, passionate tourers, and riders who want unlimited communication every day.",
    colorScheme: "orange",
    features: [
      "Unlimited Always-On CruizrMesh (Off-grid P2P walkie-talkie)",
      "Unlimited Long-Range Cloud Voice (Agora RTC relay across 50+ km)",
      "AI DSP Wind Noise Gate (Active filtering for full-face & modular helmets)",
      "Marshal Priority PTT (Rank 80 — Priority mic floor over standard riders)",
      "999-Rider Peloton Convoy (Removes the 7-rider limit for mega rallies)",
      "Automated AWS SMS Crash SOS (Real-time G-force telemetry & live map links)",
      "Offline 3D Topo Route Cache (1 route at a time for zero-connectivity zones)",
      "Gold Crown PRO Profile Badge (VIP status on profile & leaderboard)",
    ],
    highlightFeatures: [
      {
        icon: Radio,
        title: "Always-On Intercom",
        desc: "Unlimited CruizrMesh P2P and Agora cloud voice across 50+ km.",
      },
      {
        icon: Crown,
        title: "Marshal Priority (Rank 80)",
        desc: "Cut through chatter for critical route turns and safety commands.",
      },
      {
        icon: Users,
        title: "999-Rider Peloton",
        desc: "Host massive club rides and mega rallies without member limits.",
      },
    ],
    ctaText: "Upgrade to PRO",
  },
  {
    id: "expedition",
    name: "EXPEDITION",
    tagline: "Club & Road Captain Tier",
    badge: "👑 CAPTAIN'S CHOICE",
    priceDisplay: {
      monthly: "₹499",
      yearly: "₹4,499",
      subtext: "per month",
      savingsBadge: "Save 25% with Annual",
    },
    targetAudience:
      "Road Captains, Motorcycle Clubs (MCs), Touring Organizers & Marshals.",
    colorScheme: "purple",
    features: [
      "👑 CONVOY LEADER PASS: When you host, all joined riders get unlimited cloud & mesh intercom 100% free on your pass!",
      "Road Captain Priority PTT (Rank 90–100 — Highest mic priority; instantly mutes lower tiers for safety)",
      "1-Minute Convoy Clock Engine (Only 1 host minute deducted per elapsed minute for the entire convoy)",
      "All-India Offline 3D Vector Maps (Complete nationwide offline map packs)",
      "Priority Emergency Dispatch (Instant multi-contact crash broadcasting)",
      "Exclusive Purple Elite Club Badge & Verified Club Host Tag",
      "Unlimited 999-Rider Peloton Convoy & Always-On CruizrMesh",
      "Full access to all Pro features with maximum tier precedence",
    ],
    highlightFeatures: [
      {
        icon: Sparkles,
        title: "Convoy Sponsorship",
        desc: "Host a ride and sponsor unlimited talk-time for every rider in your convoy 100% free.",
      },
      {
        icon: Flame,
        title: "Captain Priority (Rank 90-100)",
        desc: "Absolute mic floor authority. Instantly overrides the channel for emergency safety calls.",
      },
      {
        icon: MapPin,
        title: "All-India Offline 3D",
        desc: "Nationwide high-resolution vector and topographic offline maps.",
      },
    ],
    ctaText: "Get Expedition Tier",
  },
];

const COMPARISON_ROWS = [
  {
    feature: "Turn-by-Turn GPS HUD",
    free: "✅",
    dayPass: "✅",
    pro: "✅",
    expedition: "✅",
    hint: "Live speedometer, compass, and lean-angle display",
  },
  {
    feature: "Crash Alert (WhatsApp & SMS)",
    free: "✅",
    dayPass: "✅",
    pro: "✅",
    expedition: "✅ (Priority)",
    hint: "High-G impact detection with GPS coordinate dispatch",
  },
  {
    feature: "Virtual Bike Garage & Expiry Alerts",
    free: "✅",
    dayPass: "✅",
    pro: "✅",
    expedition: "✅",
    hint: "Track service dates, odometer, insurance, and PUC expiry",
  },
  {
    feature: "Max Convoy Group Size",
    free: "7 Bikes",
    dayPass: "7 Bikes",
    pro: "999 Bikes",
    expedition: "999 Bikes",
    hint: "Peloton convoy support for large motorcycle club rallies",
  },
  {
    feature: "Off-Grid CruizrMesh (0G)",
    free: "Basic",
    dayPass: "24h Unlimited",
    pro: "Unlimited",
    expedition: "Unlimited",
    hint: "Peer-to-peer radio mesh when cellular network drops",
  },
  {
    feature: "Cloud Voice Relay (4G/5G)",
    free: "15 mins / week",
    dayPass: "24 Hours",
    pro: "Unlimited",
    expedition: "Unlimited",
    hint: "Agora low-latency long-range voice relay across 50+ km",
  },
  {
    feature: "AI Wind Noise Gate (120 km/h)",
    free: "❌",
    dayPass: "✅",
    pro: "✅",
    expedition: "✅",
    hint: "Active audio filtering for full-face and modular helmets",
  },
  {
    feature: "Sponsor Entire Convoy Free",
    free: "❌",
    dayPass: "❌",
    pro: "❌",
    expedition: "👑 YES (Convoy Pass)",
    hint: "Every joined rider talks unlimited on the Road Captain's pass",
  },
  {
    feature: "PTT Floor Priority",
    free: "Rank 10 (Rider)",
    dayPass: "Rank 10 (Rider)",
    pro: "Rank 80 (Marshal)",
    expedition: "Rank 90–100 (Lead)",
    hint: "Higher rank automatically overrides lower ranks for safety",
  },
  {
    feature: "Offline 3D Route Cache",
    free: "❌",
    dayPass: "❌",
    pro: "1 Route at a time",
    expedition: "All-India Offline",
    hint: "Topographic & vector maps stored locally on device",
  },
  {
    feature: "Profile VIP Badge",
    free: "Standard",
    dayPass: "Amber 24H",
    pro: "🥇 Gold PRO",
    expedition: "👑 Purple Elite Club",
    hint: "Displayed on the live radar, leaderboard, and rider profile",
  },
];

function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  return (
    <div className="relative overflow-hidden bg-background pt-24 md:pt-32">
      {/* Ambient background styling */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#111C2E] via-background to-background" />
      <div className="absolute -top-[25%] -right-[10%] h-[600px] w-[600px] rounded-full bg-[var(--orange)]/10 blur-[130px] pointer-events-none" />
      <div className="absolute -left-[10%] top-[20%] h-[500px] w-[500px] rounded-full bg-[var(--cyan)]/10 blur-[130px] pointer-events-none" />

      <main className="relative mx-auto max-w-7xl px-4 md:px-8 pb-32">
        {/* HEADER SECTION */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--orange)]/30 bg-[var(--orange)]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[var(--orange)] mb-4">
              <Sparkles size={14} className="text-[var(--orange)]" />
              <span>Transparent Biker Pricing</span>
            </span>
            <SectionHeading
              eyebrow="Plans & Memberships"
              title={
                <>
                  Never Ride Alone. <br className="hidden sm:inline" />
                  <span className="text-gradient">Choose Your Riding Tier.</span>
                </>
              }
              subtitle="From casual Sunday morning breakfast runs to massive 999-bike motorcycle rallies. Enjoy off-grid CruizrMesh, live convoy radar, and full convoy sponsorship."
            />

            {/* BILLING TOGGLE (Monthly vs Annual) */}
            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-border/80 bg-card/60 p-1.5 backdrop-blur-md shadow-lg">
              <button
                type="button"
                onClick={() => setBillingCycle("monthly")}
                className={`rounded-full px-5 py-2 text-xs md:text-sm font-bold transition-all ${
                  billingCycle === "monthly"
                    ? "bg-[var(--orange)] text-white shadow-md"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Monthly Billing
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle("yearly")}
                className={`flex items-center gap-2 rounded-full px-5 py-2 text-xs md:text-sm font-bold transition-all ${
                  billingCycle === "yearly"
                    ? "bg-[var(--orange)] text-white shadow-md"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span>Annual Billing</span>
                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-emerald-400">
                  Save up to 25%
                </span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* PRICING CARDS GRID */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
          {PLANS.map((plan, idx) => {
            const isPro = plan.id === "pro";
            const isExpedition = plan.id === "expedition";
            const isDayPass = plan.id === "day-pass";

            return (
              <Reveal key={plan.id} delay={idx * 100} className="h-full">
                <div
                  className={`relative flex h-full flex-col justify-between rounded-3xl border p-6 md:p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 ${
                    isPro
                      ? "border-[var(--orange)]/60 bg-gradient-to-b from-[var(--orange)]/15 via-card to-card shadow-[0_0_40px_rgba(255,107,53,0.18)]"
                      : isExpedition
                        ? "border-purple-500/60 bg-gradient-to-b from-purple-500/15 via-card to-card shadow-[0_0_40px_rgba(168,85,247,0.18)]"
                        : isDayPass
                          ? "border-amber-500/40 bg-gradient-to-b from-amber-500/10 via-card to-card shadow-lg"
                          : "border-border/70 bg-card/70 hover:border-border shadow-md"
                  }`}
                >
                  {/* Floating Badge */}
                  {plan.badge && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1 text-[10px] font-black uppercase tracking-wider text-white shadow-md ${
                          isPro
                            ? "bg-gradient-to-r from-[var(--orange)] to-amber-500"
                            : "bg-gradient-to-r from-purple-600 to-indigo-600"
                        }`}
                      >
                        {plan.badge}
                      </span>
                    </div>
                  )}

                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-heading text-xl font-black text-foreground">
                          {plan.name}
                        </h3>
                        <p className="text-xs font-semibold text-muted-foreground mt-0.5">
                          {plan.tagline}
                        </p>
                      </div>
                      {isExpedition && (
                        <div className="grid h-10 w-10 place-items-center rounded-xl bg-purple-500/20 text-purple-400">
                          <Crown size={22} />
                        </div>
                      )}
                      {isPro && (
                        <div className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--orange)]/20 text-[var(--orange)]">
                          <Rocket size={22} />
                        </div>
                      )}
                      {isDayPass && (
                        <div className="grid h-10 w-10 place-items-center rounded-xl bg-amber-500/20 text-amber-400">
                          <Clock size={22} />
                        </div>
                      )}
                      {plan.id === "free" && (
                        <div className="grid h-10 w-10 place-items-center rounded-xl bg-muted text-muted-foreground">
                          <Compass size={22} />
                        </div>
                      )}
                    </div>

                    {/* Price */}
                    <div className="mt-5 pb-5 border-b border-border/50">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-heading text-4xl font-black text-foreground">
                          {billingCycle === "yearly" && plan.priceDisplay.yearly
                            ? plan.priceDisplay.yearly
                            : plan.priceDisplay.monthly}
                        </span>
                        <span className="text-xs font-semibold text-muted-foreground">
                          {billingCycle === "yearly" && plan.priceDisplay.yearly
                            ? "/year"
                            : plan.priceDisplay.subtext}
                        </span>
                      </div>
                      {billingCycle === "yearly" && plan.priceDisplay.savingsBadge && (
                        <span className="mt-2 inline-block rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400">
                          {plan.priceDisplay.savingsBadge}
                        </span>
                      )}
                      <p className="mt-3 text-xs text-muted-foreground leading-relaxed line-clamp-2">
                        {plan.targetAudience}
                      </p>
                    </div>

                    {/* Key Highlights */}
                    <div className="mt-5 space-y-2.5">
                      {plan.highlightFeatures.map((hf, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2.5 rounded-xl bg-muted/40 p-2.5 text-xs"
                        >
                          <hf.icon
                            size={16}
                            className={`shrink-0 mt-0.5 ${
                              isPro
                                ? "text-[var(--orange)]"
                                : isExpedition
                                  ? "text-purple-400"
                                  : isDayPass
                                    ? "text-amber-400"
                                    : "text-muted-foreground"
                            }`}
                          />
                          <div>
                            <p className="font-bold text-foreground">
                              {hf.title}
                            </p>
                            <p className="text-[11px] text-muted-foreground mt-0.5">
                              {hf.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Feature List */}
                    <div className="mt-6">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-3">
                        Included Features:
                      </p>
                      <ul className="space-y-2.5 text-xs text-foreground/90">
                        {plan.features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2">
                            <Check
                              size={14}
                              className={`shrink-0 mt-0.5 ${
                                isPro
                                  ? "text-[var(--orange)]"
                                  : isExpedition
                                    ? "text-purple-400"
                                    : isDayPass
                                      ? "text-amber-400"
                                      : "text-emerald-500"
                              }`}
                            />
                            <span className="leading-snug">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <div className="mt-8 pt-5 border-t border-border/50">
                    <a
                      href="#download-section"
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl py-3 px-4 text-xs md:text-sm font-bold transition-all duration-300 ${
                        isPro
                          ? "bg-gradient-to-r from-[var(--orange)] to-amber-500 text-white shadow-lg hover:brightness-110 hover:scale-[1.02]"
                          : isExpedition
                            ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg hover:brightness-110 hover:scale-[1.02]"
                            : isDayPass
                              ? "bg-amber-500 text-black hover:bg-amber-400 shadow-md hover:scale-[1.02]"
                              : "bg-muted text-foreground hover:bg-muted/80"
                      }`}
                    >
                      <span>{plan.ctaText}</span>
                      <ChevronRight size={14} />
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* CONVOY LEADER SPONSORSHIP SPOTLIGHT CALLOUT */}
        <Reveal delay={200} className="mt-16">
          <div className="relative overflow-hidden rounded-3xl border border-purple-500/30 bg-gradient-to-r from-purple-950/40 via-[#111C2E] to-background p-8 md:p-12 shadow-2xl backdrop-blur-xl">
            <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />
            <div className="grid md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-500/20 border border-purple-500/40 px-3 py-1 text-xs font-black uppercase tracking-wider text-purple-300">
                  <Crown size={14} className="text-purple-400" />
                  <span>Captain Gamechanger</span>
                </span>
                <h3 className="mt-4 font-heading text-2xl md:text-4xl font-black text-white">
                  The Convoy Leader Pass: Sponsor Your Entire Club for Free
                </h3>
                <p className="mt-4 text-sm md:text-base text-white/80 leading-relaxed">
                  With <strong>EXPEDITION</strong>, you don't just upgrade
                  yourself — you empower your entire convoy. When a Road Captain
                  hosts a ride on CRUIZR, every joined rider receives{" "}
                  <strong>
                    100% free, unlimited cloud voice & mesh intercom
                  </strong>{" "}
                  sponsored on your pass, even if they are on the Free Tier!
                </p>
                <div className="mt-6 flex flex-wrap gap-4 text-xs text-white/90">
                  <div className="flex items-center gap-2">
                    <Check size={16} className="text-purple-400" />
                    <span>
                      1-Minute Convoy Clock Engine (1 host min per elapsed min)
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check size={16} className="text-purple-400" />
                    <span>Rank 90–100 Priority Overrides</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check size={16} className="text-purple-400" />
                    <span>Full All-India Offline Maps</span>
                  </div>
                </div>
              </div>
              <div className="md:col-span-4 rounded-2xl border border-white/10 bg-black/40 p-6 text-center">
                <p className="text-xs uppercase tracking-wider text-purple-300 font-bold">
                  Road Captain Membership
                </p>
                <div className="mt-2 text-4xl font-black text-white">
                  ₹499
                  <span className="text-sm font-semibold text-white/60">
                    {" "}
                    / month
                  </span>
                </div>
                <p className="mt-2 text-xs text-white/60">
                  Or ₹4,499/year (Save ₹1,489)
                </p>
                <a
                  href="#download-section"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 py-3 text-xs font-bold text-white shadow-lg transition-transform hover:scale-105"
                >
                  Lead with Expedition
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* COMPARISON MATRIX TABLE */}
        <Reveal delay={250} className="mt-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="font-heading text-2xl md:text-4xl font-black text-foreground">
              Full Plan Comparison Matrix
            </h3>
            <p className="text-sm text-muted-foreground mt-3">
              Compare capabilities side-by-side to choose the exact level of
              mesh range, convoy size, and audio priority your crew needs.
            </p>
          </div>

          <div className="rounded-3xl border border-border/70 bg-card/60 shadow-2xl backdrop-blur-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-border/60 bg-muted/30">
                    <th className="p-5 text-sm font-extrabold uppercase tracking-wider text-foreground w-[32%]">
                      Feature
                    </th>
                    <th className="p-5 text-center text-xs font-bold uppercase tracking-wider text-foreground w-[17%] border-l border-border/30">
                      FREE
                      <div className="text-muted-foreground font-normal normal-case text-xs mt-0.5">
                        ₹0
                      </div>
                    </th>
                    <th className="p-5 text-center text-xs font-bold uppercase tracking-wider text-amber-400 w-[17%] border-l border-border/30 bg-amber-500/5">
                      DAY PASS
                      <div className="text-muted-foreground font-normal normal-case text-xs mt-0.5">
                        ₹49 / 24H
                      </div>
                    </th>
                    <th className="p-5 text-center text-xs font-bold uppercase tracking-wider text-[var(--orange)] w-[17%] border-l border-border/30 bg-[var(--orange)]/5">
                      PRO
                      <div className="text-muted-foreground font-normal normal-case text-xs mt-0.5">
                        ₹159 / mo
                      </div>
                    </th>
                    <th className="p-5 text-center text-xs font-bold uppercase tracking-wider text-purple-400 w-[17%] border-l border-border/30 bg-purple-500/5">
                      EXPEDITION
                      <div className="text-muted-foreground font-normal normal-case text-xs mt-0.5">
                        ₹499 / mo
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30 text-xs md:text-sm">
                  {COMPARISON_ROWS.map((row, idx) => (
                    <tr
                      key={idx}
                      className="hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="p-4 px-5">
                        <div className="font-semibold text-foreground">
                          {row.feature}
                        </div>
                        <div className="text-[11px] text-muted-foreground mt-0.5">
                          {row.hint}
                        </div>
                      </td>
                      <td className="p-4 text-center border-l border-border/30 text-muted-foreground">
                        {row.free}
                      </td>
                      <td className="p-4 text-center border-l border-border/30 bg-amber-500/[0.02] font-medium text-foreground">
                        {row.dayPass}
                      </td>
                      <td className="p-4 text-center border-l border-border/30 bg-[var(--orange)]/[0.03] font-semibold text-foreground">
                        {row.pro}
                      </td>
                      <td className="p-4 text-center border-l border-border/30 bg-purple-500/[0.03] font-bold text-foreground">
                        {row.expedition}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        {/* WHY NOT EXPENSIVE HARDWARE */}
        <Reveal delay={250} className="mt-20 max-w-5xl mx-auto">
          <div className="rounded-3xl border border-white/10 bg-card/40 p-8 md:p-12 shadow-2xl backdrop-blur-xl">
            <h3 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-8">
              Why Spend <span className="text-rose-400 line-through">₹25,000+</span> on Traditional Hardware Communicators?
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-border/50 bg-background/50 p-6">
                <div className="flex items-center gap-2 text-rose-400 font-bold text-lg mb-4">
                  <X size={22} /> Traditional Hardware Mesh Units
                </div>
                <ul className="space-y-3 text-xs md:text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <X size={16} className="text-rose-500 shrink-0 mt-0.5" />
                    <span>₹18,000 to ₹35,000 cost leaves out 70% of club riders</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <X size={16} className="text-rose-500 shrink-0 mt-0.5" />
                    <span>RF signal disconnects around mountain bends over 1.2 km</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <X size={16} className="text-rose-500 shrink-0 mt-0.5" />
                    <span>Frustrating proprietary pairing across rival intercom brands</span>
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl border border-[var(--orange)]/40 bg-[var(--orange)]/10 p-6">
                <div className="flex items-center gap-2 text-[var(--orange)] font-bold text-lg mb-4">
                  <Check size={22} /> The CRUIZR Smartphone Advantage
                </div>
                <ul className="space-y-3 text-xs md:text-sm text-foreground/90 font-medium">
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span>Starts 100% Free; works with earphones you already own</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span>Dual failover: 0G CruizrMesh + unlimited range 4G/5G Agora cloud voice</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span>Integrated live GPS radar & emergency SOS right on the handlebars</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>

        {/* DOWNLOAD / APP CTA */}
        <Reveal delay={300} className="mt-20 text-center">
          <div id="download-section" className="scroll-mt-32">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground">
              Ready to Ride with Your Pack?
            </h3>
            <p className="text-sm md:text-base text-muted-foreground mt-2 mb-8 max-w-lg mx-auto">
              Download CRUIZR on Android, set up your garage, and start your first 7-rider convoy today.
            </p>
            <div className="flex justify-center">
              <StoreBadges />
            </div>
          </div>
        </Reveal>
      </main>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Check,
  X,
  Crown,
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
  Gift,
  Share2,
  ArrowRight,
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
          "Explore CRUIZR plans: Free Forever (₹0), 24-Hour Weekend Day Pass (₹49), CRUIZR PRO (₹159/mo), and EXPEDITION Road Captain Tier (₹499/mo). Share with 7 riders to get 1 Month CRUIZR PRO Free!",
      },
      {
        name: "keywords",
        content:
          "motorcycle app pricing, CRUIZR PRO, cruizrmesh pricing, free motorcycle intercom app, motorcycle day pass, road captain app, motorcycle convoy sponsorship, motorcycle trip planner price, biker app plans India, free cruizr pro referral offer",
      },
      {
        property: "og:title",
        content: "CRUIZR Pricing & Plans — Free, Day Pass, PRO & Expedition",
      },
      {
        property: "og:description",
        content:
          "Pick the perfect plan for your ride. Free Starter Pack, 24-Hour Weekend Pass (₹49), CRUIZR PRO (₹159/mo), and EXPEDITION (₹499/mo). Plus, refer 7 friends for 1 Month Free PRO!",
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
          "Choose your tier: Free Forever (₹0), 24H Pass (₹49), PRO (₹159/mo), or EXPEDITION (₹499/mo). Refer 7 riders to unlock 1 Month of Free PRO!",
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
                "Official pricing for CRUIZR motorcycle companion app: Free Starter, 24-Hour Day Pass, CRUIZR PRO, and EXPEDITION Road Captain tier with special 7-rider referral unlock.",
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
      {/* Background gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[var(--navy)] via-background to-background" />
      <div className="absolute -top-[30%] -right-[10%] h-[600px] w-[600px] rounded-full bg-[var(--orange)]/5 blur-[120px] pointer-events-none" />
      <div className="absolute -left-[10%] top-[20%] h-[500px] w-[500px] rounded-full bg-[var(--cyan)]/5 blur-[120px] pointer-events-none" />

      <main className="relative mx-auto max-w-7xl px-4 md:px-8 pb-32">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--orange)]/30 bg-[var(--orange)]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[var(--orange)] mb-4">
              <Sparkles size={14} className="text-[var(--orange)]" />
              <span>Transparent Biker-First Pricing</span>
            </span>
            <SectionHeading
              eyebrow="Pricing & Plans"
              title={
                <>
                  Built for Solo Riders, <br className="hidden sm:inline" />
                  <span className="text-gradient">Engineered for Motorcycle Clubs</span>
                </>
              }
              subtitle="Start 100% free forever. Upgrade on-demand for weekend sprints, daily commuting, or full convoy sponsorship."
            />
          </div>
        </Reveal>

        {/* =========================================================================
            VIRAL REFERRAL OFFER BANNER: SHARE WITH 7 PEOPLE -> GET 1 MONTH FREE PRO
            ========================================================================= */}
        <Reveal delay={100} className="mt-8 max-w-5xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl border-2 border-[var(--orange)]/50 bg-gradient-to-r from-[var(--orange)]/20 via-card/90 to-amber-500/15 p-6 md:p-8 shadow-2xl backdrop-blur-xl">
            <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-[var(--orange)]/25 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-amber-500/25 blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-start gap-4 text-left">
                <div className="h-14 w-14 shrink-0 rounded-2xl bg-gradient-to-br from-[var(--orange)] to-amber-500 p-0.5 shadow-lg flex items-center justify-center">
                  <div className="h-full w-full rounded-[14px] bg-[#0A0A0A] flex items-center justify-center">
                    <Gift className="h-7 w-7 text-[var(--orange)] animate-pulse" />
                  </div>
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--orange)]/20 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-[var(--orange)] mb-1.5">
                    <Share2 size={12} /> Special Rider Invite Offer
                  </div>
                  <h3 className="font-heading text-xl md:text-2xl font-black text-foreground">
                    Share with 7 Riders — Get <span className="text-gradient">CRUIZR PRO Free</span> for 1 Month!
                  </h3>
                  <p className="text-xs md:text-sm text-muted-foreground mt-1 max-w-xl">
                    Invite 7 biking buddies to join CRUIZR. As soon as they install and sign in with your link or code, your account is instantly upgraded to <strong>CRUIZR PRO (worth ₹159)</strong> 100% free. Unlimited CruizrMesh, AI wind noise gate, and 999-rider convoys unlocked!
                  </p>
                </div>
              </div>

              <div className="shrink-0 w-full md:w-auto flex flex-col sm:flex-row md:flex-col items-center gap-3">
                <a
                  href="#download-section"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--orange)] to-amber-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg hover:shadow-orange-500/25 hover:scale-[1.02] transition-all"
                >
                  <span>Claim Offer in App</span>
                  <ArrowRight size={16} />
                </a>
                <span className="text-[11px] text-muted-foreground tracking-wide">
                  ⚡ Instant activation in Garage profile
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* BILLING TOGGLE (MONTHLY / YEARLY) */}
        <Reveal delay={150} className="mt-12 flex justify-center">
          <div className="inline-flex items-center rounded-2xl border border-white/10 bg-card/60 p-1.5 backdrop-blur-xl shadow-lg">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`rounded-xl px-6 py-2.5 text-xs md:text-sm font-bold transition-all ${
                billingCycle === "monthly"
                  ? "bg-[var(--orange)] text-white shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`relative rounded-xl px-6 py-2.5 text-xs md:text-sm font-bold transition-all flex items-center gap-2 ${
                billingCycle === "yearly"
                  ? "bg-[var(--orange)] text-white shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>Annual Billing</span>
              <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-black text-emerald-400 border border-emerald-500/30">
                SAVE UP TO 25%
              </span>
            </button>
          </div>
        </Reveal>

        {/* 4-TIER CARDS GRID */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PLANS.map((plan, idx) => {
            const isPro = plan.id === "pro";
            const isExpedition = plan.id === "expedition";
            const isDayPass = plan.id === "day-pass";

            return (
              <Reveal
                key={plan.id}
                delay={200 + idx * 75}
                className={`flex flex-col rounded-3xl border p-6 md:p-7 backdrop-blur-xl transition-all duration-300 relative ${
                  isPro
                    ? "border-[var(--orange)]/60 bg-gradient-to-b from-[var(--orange)]/15 via-card/90 to-card shadow-2xl lg:-translate-y-3 z-10"
                    : isExpedition
                      ? "border-purple-500/50 bg-gradient-to-b from-purple-500/15 via-card/90 to-card shadow-xl"
                      : isDayPass
                        ? "border-amber-500/40 bg-card/60 hover:border-amber-500/60"
                        : "border-white/10 bg-card/40 hover:border-white/20"
                }`}
              >
                {/* Badge Header */}
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-black tracking-wider uppercase shadow-lg ${
                        isPro
                          ? "bg-[var(--orange)] text-white"
                          : "bg-purple-600 text-white"
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>
                )}

                {/* Plan Header */}
                <div className="pt-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {plan.tagline}
                  </div>
                  <h3 className="font-heading text-2xl font-black text-foreground mt-1">
                    {plan.name}
                  </h3>
                </div>

                {/* Price Display */}
                <div className="mt-5 pb-5 border-b border-border/40">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-heading text-4xl sm:text-5xl font-black tracking-tight text-foreground">
                      {billingCycle === "yearly" && plan.priceDisplay.yearly
                        ? plan.priceDisplay.yearly
                        : plan.priceDisplay.monthly}
                    </span>
                    <span className="text-xs text-muted-foreground font-medium">
                      {billingCycle === "yearly" && plan.priceDisplay.yearly
                        ? "/year"
                        : plan.priceDisplay.subtext}
                    </span>
                  </div>

                  {billingCycle === "yearly" && plan.priceDisplay.savingsBadge && (
                    <div className="mt-2">
                      <span className="inline-block text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                        {plan.priceDisplay.savingsBadge}
                      </span>
                    </div>
                  )}

                  {/* Target Rider Audience */}
                  <p className="mt-3 text-xs text-muted-foreground leading-relaxed min-h-[36px]">
                    {plan.targetAudience}
                  </p>
                </div>

                {/* Key Feature Highlights */}
                <div className="mt-5 space-y-3.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
                    Key Highlights
                  </div>
                  {plan.highlightFeatures.map((hf, hIdx) => {
                    const IconComponent = hf.icon;
                    return (
                      <div key={hIdx} className="flex items-start gap-2.5">
                        <div
                          className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${
                            isPro
                              ? "bg-[var(--orange)]/15 text-[var(--orange)]"
                              : isExpedition
                                ? "bg-purple-500/15 text-purple-400"
                                : isDayPass
                                  ? "bg-amber-500/15 text-amber-400"
                                  : "bg-white/5 text-muted-foreground"
                          }`}
                        >
                          <IconComponent size={14} />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-foreground">
                            {hf.title}
                          </div>
                          <div className="text-[11px] text-muted-foreground leading-tight">
                            {hf.desc}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* All Features Checklist */}
                <div className="mt-6 pt-5 border-t border-border/40 flex-grow space-y-2.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80 mb-2">
                    Included Features
                  </div>
                  {plan.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs text-foreground/90">
                      <Check
                        size={14}
                        className={`shrink-0 mt-0.5 ${
                          isPro
                            ? "text-[var(--orange)]"
                            : isExpedition
                              ? "text-purple-400"
                              : isDayPass
                                ? "text-amber-400"
                                : "text-emerald-400"
                        }`}
                      />
                      <span className="leading-tight">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <div className="mt-8 pt-4">
                  <a
                    href="#download-section"
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-xs md:text-sm font-bold tracking-wide transition-all shadow-md ${
                      isPro
                        ? "bg-[var(--orange)] hover:bg-[var(--orange)]/90 text-white shadow-orange-500/20 hover:scale-[1.02]"
                        : isExpedition
                          ? "bg-purple-600 hover:bg-purple-500 text-white shadow-purple-600/20 hover:scale-[1.02]"
                          : isDayPass
                            ? "bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40"
                            : "bg-white/10 hover:bg-white/15 text-foreground border border-white/10"
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ChevronRight size={14} />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* DETAILED FEATURE COMPARISON MATRIX TABLE */}
        <Reveal delay={200} className="mt-24 max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[var(--orange)]">
              Direct Comparison
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-black text-foreground mt-1">
              Compare All Capabilities
            </h3>
            <p className="text-xs md:text-sm text-muted-foreground mt-2">
              Every tier is engineered for the unpredictable realities of Indian motorcycle riding.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-card/60 backdrop-blur-xl shadow-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs md:text-sm">
                <thead>
                  <tr className="border-b border-border/40 bg-white/5">
                    <th className="p-4 px-5 font-bold text-foreground w-[36%]">
                      Capability
                    </th>
                    <th className="p-4 text-center font-bold text-muted-foreground w-[16%]">
                      Free Starter
                    </th>
                    <th className="p-4 text-center font-bold text-amber-400 w-[16%]">
                      24H Pass
                    </th>
                    <th className="p-4 text-center font-bold text-[var(--orange)] w-[16%] bg-[var(--orange)]/10">
                      CRUIZR PRO
                    </th>
                    <th className="p-4 text-center font-bold text-purple-400 w-[16%] bg-purple-500/10">
                      EXPEDITION
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/20">
                  {COMPARISON_ROWS.map((row, rIdx) => (
                    <tr
                      key={rIdx}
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
              Download CRUIZR on Android, set up your garage, and start your first 7-rider convoy today. Share with 7 friends to enjoy 1 Month of Free CRUIZR PRO!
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

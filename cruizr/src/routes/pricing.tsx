import { createFileRoute } from "@tanstack/react-router";
import {
  Check,
  Sparkles,
  ShieldCheck,
  Radio,
  MapPin,
} from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { StoreBadges } from "../components/StoreBadges";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      {
        title: "CRUIZR Pricing & Plans — Free Motorcycle App & Pro Upgrades",
      },
      {
        name: "description",
        content:
          "CRUIZR is 100% free during community launch! Enjoy live convoy GPS tracking, free voice intercom, and emergency rider safety alerts across India. Compare plans.",
      },
      {
        name: "keywords",
        content:
          "motorcycle app pricing, free motorcycle intercom app, CRUIZR free, mesh intercom pro, motorcycle trip planner price, CRUIZR subscription, biker app plans India",
      },
      {
        property: "og:title",
        content: "CRUIZR Pricing & Plans — 100% Free Motorcycle App",
      },
      {
        property: "og:description",
        content:
          "CRUIZR is currently 100% free for Indian riders and clubs. Live convoy tracking, free voice intercom, and rider safety features.",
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
        content: "CRUIZR Pricing & Plans — 100% Free Motorcycle App",
      },
      {
        name: "twitter:description",
        content:
          "CRUIZR is 100% free during community launch with live group tracking and hands-free voice intercom.",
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
              name: "CRUIZR Pricing & Plans — 100% Free Motorcycle App",
              description:
                "CRUIZR is 100% free during our community launch. All rider tools, convoy GPS, and intercom are free.",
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

/*
// =========================================================================
// FUTURE PRICING ARCHITECTURE (SAVED & PRESERVED FOR FULL RELEASE)
// =========================================================================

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
*/

function PricingPage() {
  return (
    <div className="relative overflow-hidden bg-background pt-24 md:pt-32">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[var(--navy)] via-background to-background" />
      <div className="absolute -top-[30%] -right-[10%] h-[600px] w-[600px] rounded-full bg-[var(--orange)]/5 blur-[120px] pointer-events-none" />
      <div className="absolute -left-[10%] top-[20%] h-[500px] w-[500px] rounded-full bg-[var(--cyan)]/5 blur-[120px] pointer-events-none" />

      <main className="relative mx-auto max-w-7xl px-4 md:px-8 pb-32">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-emerald-400 mb-4">
              <Sparkles size={14} className="text-emerald-400" />
              <span>Community First</span>
            </span>
            <SectionHeading
              eyebrow="Pricing"
              title={
                <>
                  CRUIZR is <span className="text-gradient">100% Free</span>
                </>
              }
              subtitle="Every tool, convoy radar, and intercom channel is free for riders and motorcycle clubs across India."
            />
          </div>
        </Reveal>

        {/* 100% FREE SHOWCASE HERO BANNER */}
        <Reveal delay={150} className="mt-12 max-w-4xl mx-auto">
          <div className="relative rounded-3xl border border-[var(--orange)]/30 bg-gradient-to-b from-[var(--orange)]/15 via-card/80 to-background p-8 md:p-14 shadow-2xl backdrop-blur-xl overflow-hidden text-center">
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-52 w-96 rounded-full bg-[var(--orange)]/20 blur-3xl pointer-events-none" />

            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-emerald-400 mb-6">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Free Forever for Riders</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tight">
              Ride Free. <span className="text-gradient">Never Cruise Alone.</span>
            </h2>

            <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              We believe great rides begin with community, not subscriptions. CRUIZR is currently <strong>100% free</strong> for individual riders, touring enthusiasts, and motorcycle clubs across India.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
                <Radio className="h-6 w-6 text-[var(--orange)] mb-3" />
                <h3 className="font-heading font-bold text-base text-foreground">
                  Free Voice Intercom
                </h3>
                <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                  Talk hands-free with your entire convoy over mobile networks or offline mesh. Zero expensive hardware needed.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
                <MapPin className="h-6 w-6 text-blue-400 mb-3" />
                <h3 className="font-heading font-bold text-base text-foreground">
                  Live GPS Convoy Radar
                </h3>
                <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                  Real-time multi-rider tracking with speed, distance, and heading so no one gets left behind at highway forks.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
                <ShieldCheck className="h-6 w-6 text-emerald-400 mb-3" />
                <h3 className="font-heading font-bold text-base text-foreground">
                  Rider Safety & SOS
                </h3>
                <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                  Native high-G collision detection with instant WhatsApp and SMS dispatch of your live GPS pin to family and friends.
                </p>
              </div>
            </div>

            {/* Included Features Bullet Grid */}
            <div className="mt-10 pt-8 border-t border-border/50 grid sm:grid-cols-2 gap-3 text-left text-xs md:text-sm text-foreground/90 max-w-2xl mx-auto">
              <div className="flex items-center gap-2.5">
                <Check size={16} className="text-emerald-400 shrink-0" />
                <span>Turn-by-Turn GPS Navigation & Cockpit HUD</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check size={16} className="text-emerald-400 shrink-0" />
                <span>Create & Join Multi-Rider Convoys</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check size={16} className="text-emerald-400 shrink-0" />
                <span>Virtual Bike Garage & Expiry Alerts</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check size={16} className="text-emerald-400 shrink-0" />
                <span>Daily & Weekly Leaderboard Radar</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check size={16} className="text-emerald-400 shrink-0" />
                <span>Private 6-Digit PIN & In-Person OTP Verification</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check size={16} className="text-emerald-400 shrink-0" />
                <span>Community Q&A and Ride Discovery Cards</span>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-border/40 flex flex-col sm:flex-row items-center justify-center gap-4">
              <span className="text-sm font-semibold text-foreground">
                Get started on the road today:
              </span>
              <StoreBadges />
            </div>
          </div>
        </Reveal>

        {/* WHY IT BEATS EXPENSIVE HARDWARE */}
        <Reveal delay={250} className="mt-20 max-w-4xl mx-auto">
          <div className="rounded-3xl border border-white/10 bg-card/40 p-8 md:p-12 shadow-2xl backdrop-blur-xl">
            <h3 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-8">
              Why Spend <span className="text-rose-400 line-through">₹25,000+</span> on Traditional Hardware Communicators?
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-border/50 bg-background/50 p-6">
                <div className="flex items-center gap-2 text-rose-400 font-bold text-base md:text-lg mb-4">
                  Traditional Hardware Units
                </div>
                <ul className="space-y-3 text-xs md:text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-rose-500 font-bold">✕</span>
                    <span>₹18,000 to ₹35,000 cost prevents 70% of club members from joining</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-500 font-bold">✕</span>
                    <span>Range drops after 1 to 2 kilometers or behind mountain curves</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-500 font-bold">✕</span>
                    <span>Frustrating proprietary pairing across rival brands</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[var(--orange)]/40 bg-[var(--orange)]/10 p-6">
                <div className="flex items-center gap-2 text-[var(--orange)] font-bold text-base md:text-lg mb-4">
                  The CRUIZR Advantage (Free)
                </div>
                <ul className="space-y-3 text-xs md:text-sm text-foreground/90 font-medium">
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span><strong>100% Free</strong> — works with the earphones and phone you already own</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span>Unlimited range across national highways and urban corridors</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span>Full live GPS convoy map, SOS alerts, and garage management</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>

        {/* BOTTOM CTA */}
        <Reveal delay={300} className="mt-20 text-center">
          <p className="text-lg font-medium text-foreground mb-6">
            Ready to stop riding alone?
          </p>
          <div className="flex justify-center">
            <StoreBadges />
          </div>
        </Reveal>
      </main>
    </div>
  );
}

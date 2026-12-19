import { createFileRoute } from "@tanstack/react-router";
import { 
  WifiOff, 
  Video, 
  Trophy, 
  CreditCard, 
  ShieldAlert,
  Compass,
  CheckCircle2,
  Zap,
  Radio,
  ArrowRight
} from "lucide-react";
import { Reveal } from "../components/Reveal";
import { StoreBadges } from "../components/StoreBadges";

export const Route = createFileRoute("/roadmap")({
  head: () => ({
    meta: [
      { title: "CRUIZR Product Milestones & Shipped Features — Complete & Live" },
      {
        name: "description",
        content: "Explore CRUIZR's shipped architecture and milestones. Everything is built and live: Offline CruizrMesh, live convoy radar, free VOX intercom, crash SOS alerts, and EXPEDITION Convoy Sponsorship.",
      },
      {
        name: "keywords",
        content: "CRUIZR roadmap, shipped motorcycle features, cruizrmesh live, motorcycle intercom app, motorcycle convoy radar, completed motorcycle app features",
      },
      { property: "og:title", content: "CRUIZR Product Milestones & Shipped Features — Complete & Live" },
      {
        property: "og:description",
        content: "Every core feature is built and shipped. Discover CruizrMesh P2P intercom, live GPS radar, emergency SOS, and Convoy Leader Pass.",
      },
      { property: "og:url", content: "https://www.cruizr.in/roadmap" },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/3xuYR1aDiFRPPjvXP3CgYQXGxhr1/social-images/social-1783841341750-Cruizr_Logo.webp" },
      { property: "og:image:alt", content: "CRUIZR Shipped Milestones & Features" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:site_name", content: "CRUIZR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@cruizrapp" },
      { name: "twitter:title", content: "CRUIZR Product Milestones — Everything Built & Live" },
      { name: "twitter:description", content: "100% completed & shipped: CruizrMesh 0G audio, live convoy radar, GoPro telemetry, crash SOS, and Convoy Sponsorship." },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/3xuYR1aDiFRPPjvXP3CgYQXGxhr1/social-images/social-1783841341750-Cruizr_Logo.webp" },
    ],
    links: [{ rel: "canonical", href: "https://www.cruizr.in/roadmap" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": "https://www.cruizr.in/roadmap#webpage",
              url: "https://www.cruizr.in/roadmap",
              name: "CRUIZR Product Milestones & Shipped Features",
              description: "The complete list of shipped and production-ready features for CRUIZR motorcycle companion app.",
              isPartOf: { "@id": "https://www.cruizr.in/#website" },
              breadcrumb: {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: "https://www.cruizr.in/" },
                  { "@type": "ListItem", position: 2, name: "Roadmap & Milestones", item: "https://www.cruizr.in/roadmap" },
                ],
              },
            },
          ],
        }),
      },
    ],
  }),
  component: Roadmap,
});

function Roadmap() {
  const completedFeatures = [
    {
      icon: WifiOff,
      title: "The Offline CruizrMesh™ Network",
      status: "SHIPPED & LIVE",
      subtitle: "Zero Cellular Data Required (0G)",
      description: "Our proprietary NearbyP2PDriver utilizes Bluetooth and Wi-Fi Direct so when you ride through remote mountain passes with zero cell signal, phones daisy-chain directly together.",
      bullets: [
        "Offline Walkie-Talkie: Real-time voice packets transmitted phone-to-phone across the mesh.",
        "Offline Radar Blips: See your entire convoy's GPS positions on the map without 4G/5G.",
        "Auto-Cloud Failover: 7.5s automated failover to Agora RTC data relay whenever cell signal returns.",
      ],
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      border: "border-blue-500/30",
      glow: "hover:shadow-blue-500/10",
    },
    {
      icon: Compass,
      title: "Explore Rides & Route Discovery",
      status: "SHIPPED & LIVE",
      subtitle: "Interactive cards & live map explorer",
      description: "A comprehensive route and community ride discovery screen designed for effortless convoy meetups with customized ride cards.",
      bullets: [
        "Visual Ride Cards: Route difficulty, distance, departure time, pace, and confirmed rider avatars.",
        "Smart Geofencing: Filter rides by Near Me, This Weekend, Ghats, Off-Road, or Highway Cruises.",
        "Instant Convoy Access: 1-tap join with private 6-digit PIN or OTP meetup verification.",
      ],
      color: "text-purple-400",
      bg: "bg-purple-500/10",
      border: "border-purple-500/30",
      glow: "hover:shadow-purple-500/10",
    },
    {
      icon: Radio,
      title: "Multi-Tier Audio & PTT Floor Priority",
      status: "SHIPPED & LIVE",
      subtitle: "Hands-free VOX & Marshalling ranks",
      description: "Crystal-clear convoy intercom engineered with active noise gating, mic rank hierarchy, and full helmet compatibility.",
      bullets: [
        "AI Wind Noise Gate: High-speed audio suppression tuned for speeds up to 120 km/h.",
        "Floor Priority Hierarchy: Rank 10 (Riders), Rank 80 (PRO Marshals), and Rank 90-100 (EXPEDITION Road Captains).",
        "Instant Mic Override: Critical safety warnings from the Lead immediately cut through chatter.",
      ],
      color: "text-[var(--orange)]",
      bg: "bg-[var(--orange)]/10",
      border: "border-[var(--orange)]/30",
      glow: "hover:shadow-[var(--orange)]/10",
    },
    {
      icon: ShieldAlert,
      title: "High-G Crash Detection & Emergency SOS",
      status: "SHIPPED & LIVE",
      subtitle: "Automated telemetry & multi-contact dispatch",
      description: "Continuous accelerometer and gyroscope monitoring detects sudden high-G impacts, abnormal deceleration, and fallen bikes.",
      bullets: [
        "10-Second Cancel Window: Audio alarm countdown prevents false alarms on bumpy dirt tracks.",
        "Automated WhatsApp & SMS Dispatch: Broadcasts exact live GPS pins to emergency contacts and nearby riders.",
        "Convoy SOS Beacon: Flashes immediate visual red alerts across every member's handlebar HUD.",
      ],
      color: "text-rose-400",
      bg: "bg-rose-500/10",
      border: "border-rose-500/30",
      glow: "hover:shadow-rose-500/10",
    },
    {
      icon: CreditCard,
      title: "Full 4-Tier Membership Architecture",
      status: "SHIPPED & LIVE",
      subtitle: "Free, 24H Pass, PRO & EXPEDITION",
      description: "Flexible options for every kind of rider — from occasional Sunday breakfast cruisers to massive 999-bike touring clubs.",
      bullets: [
        "Free Starter Pack (₹0): Turn-by-Turn GPS HUD, 7-rider convoys, and 15 free voice minutes/week.",
        "24-Hour Day Pass (₹49): Unlimited CruizrMesh and AI noise gate for weekend runs with zero auto-renewal.",
        "CRUIZR PRO (₹159/mo): Unlimited CruizrMesh, 999-rider peloton convoy, and Marshal Priority (Rank 80).",
        "EXPEDITION (₹379/mo): Captain Priority (Rank 90-100), Priority Emergency Dispatch, and All-India offline 3D maps.",
      ],
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/30",
      glow: "hover:shadow-emerald-500/10",
    },
    {
      icon: Trophy,
      title: "Daily & Weekly Leaderboard Radar",
      status: "SHIPPED & LIVE",
      subtitle: "Instagram Spotlight & profile crowns",
      description: "Log your kilometers, top the weekly mileage rankings, and gain recognition across our active rider community.",
      bullets: [
        "Dynamic Mileage Radar: Live leaderboard calculated daily, weekly, and monthly.",
        "Official Instagram Reels: Weekly #1 champion honored with a dedicated reel on @cruizrapp.",
        "Profile Badges: Stand out with Amber 24H, Gold PRO Crown, or Purple Elite Club insignias.",
      ],
      color: "text-amber-400",
      bg: "bg-amber-500/10",
      border: "border-amber-500/30",
      glow: "hover:shadow-amber-500/10",
    },
    {
      icon: Video,
      title: "GoPro Telemetry Render Engine",
      status: "SHIPPED & LIVE",
      subtitle: "Extracts .gpmf sensor metadata",
      description: "Sync your camera footage with CRUIZR to overlay MotoGP-style HUD telemetry directly onto your ride videos.",
      bullets: [
        "Telemetry HUD: Speedometer, lean-angle arc, G-force meter, and live GPS map breadcrumbs.",
        "Social Reel Export: 9:16 vertical exports ready for Instagram Reels and YouTube Shorts.",
      ],
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
      border: "border-cyan-500/30",
      glow: "hover:shadow-cyan-500/10",
    },
  ];

  return (
    <div className="min-h-screen bg-background pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden relative">
      {/* Background gradients */}
      <div className="absolute top-0 inset-x-0 h-[600px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#111C2E] via-background to-background -z-10" />
      <div className="absolute -top-[20%] -right-[10%] h-[500px] w-[500px] rounded-full bg-[var(--orange)]/10 blur-[130px] pointer-events-none" />
      <div className="absolute -left-[10%] top-[25%] h-[500px] w-[500px] rounded-full bg-purple-500/10 blur-[130px] pointer-events-none" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 md:px-8">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-emerald-400 shadow-sm mb-4">
              <CheckCircle2 size={14} className="text-emerald-400" />
              <span>Production Complete & Shipped</span>
            </span>
            <h1 className="mt-3 font-heading text-4xl font-black tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[4rem]">
              Built for the Road. <br />
              <span className="text-gradient">Fully Complete & Live.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg leading-relaxed">
              Every major milestone has been built, tested, and shipped into the CRUIZR application. From off-grid CruizrMesh to live convoy sponsorship, here is the complete operational platform.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--orange)] px-6 py-3 text-xs md:text-sm font-bold text-white shadow-lg transition-transform hover:scale-105"
              >
                <span>View All 4 Plans</span>
                <ArrowRight size={14} />
              </a>
              <a
                href="#download-section"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-6 py-3 text-xs md:text-sm font-bold text-foreground hover:bg-card transition-colors"
              >
                <span>Get App on Android</span>
              </a>
            </div>
          </div>
        </Reveal>

        {/* SUMMARY STATS BAR */}
        <Reveal delay={150}>
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 rounded-3xl border border-border/70 bg-card/50 p-6 backdrop-blur-xl shadow-xl text-center">
            <div>
              <p className="text-3xl font-black text-emerald-400">100%</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mt-1">Core Features Live</p>
            </div>
            <div>
              <p className="text-3xl font-black text-[var(--orange)]">0G</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mt-1">CruizrMesh Offline</p>
            </div>
            <div>
              <p className="text-3xl font-black text-purple-400">999</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mt-1">Peloton Convoy Limit</p>
            </div>
            <div>
              <p className="text-3xl font-black text-blue-400">&lt; 7.5s</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mt-1">Auto-Failover Relay</p>
            </div>
          </div>
        </Reveal>

        {/* MILESTONE FEATURE CARDS */}
        <div className="mt-12 space-y-6 sm:space-y-8 md:mt-16">
          {completedFeatures.map((feature, index) => (
            <Reveal key={index} delay={index * 80}>
              <div
                className={`group relative flex flex-col gap-4 rounded-3xl border bg-card p-6 sm:p-7 md:flex-row md:gap-8 md:p-8 transition-all duration-300 hover:-translate-y-1 shadow-lg ${feature.border} ${feature.glow}`}
              >
                {/* Icon Column */}
                <div className="flex flex-row items-center gap-4 md:flex-col md:items-start md:flex-shrink-0">
                  <div
                    className={`grid h-14 w-14 sm:h-16 sm:w-16 flex-shrink-0 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${feature.bg} ${feature.color}`}
                  >
                    <feature.icon size={28} className="sm:h-8 sm:w-8" />
                  </div>

                  {/* Mobile Title View */}
                  <div className="md:hidden">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-emerald-400">
                        <CheckCircle2 size={10} /> {feature.status}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-bold leading-tight text-foreground sm:text-xl mt-1">
                      {feature.title}
                    </h3>
                    <p className={`mt-0.5 text-xs font-semibold uppercase tracking-wider ${feature.color}`}>
                      {feature.subtitle}
                    </p>
                  </div>
                </div>

                {/* Content Column */}
                <div className="flex-1">
                  {/* Desktop Title View */}
                  <div className="hidden md:block">
                    <div className="flex items-center justify-between">
                      <h3 className="font-heading text-2xl font-bold text-foreground">
                        {feature.title}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-400">
                        <CheckCircle2 size={12} /> {feature.status}
                      </span>
                    </div>
                    <p className={`mt-1 text-xs font-bold uppercase tracking-wider ${feature.color}`}>
                      {feature.subtitle}
                    </p>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {feature.description}
                  </p>

                  <div className="mt-5 h-px w-full bg-border/50" />

                  <ul className="mt-5 space-y-2.5">
                    {feature.bullets.map((bullet, i) => {
                      const [boldPart, ...rest] = bullet.split(": ");
                      return (
                        <li key={i} className="flex items-start gap-2.5">
                          <CheckCircle2
                            size={16}
                            className={`shrink-0 mt-0.5 ${feature.color}`}
                          />
                          <span className="text-xs sm:text-sm leading-relaxed text-foreground/90">
                            {rest.length > 0 ? (
                              <>
                                <strong className="font-semibold text-foreground">
                                  {boldPart}:
                                </strong>{" "}
                                {rest.join(": ")}
                              </>
                            ) : (
                              bullet
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* BOTTOM CALL TO ACTION */}
        <Reveal delay={250} className="mt-20 text-center">
          <div id="download-section" className="rounded-3xl border border-white/10 bg-card/40 p-8 md:p-14 shadow-2xl backdrop-blur-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--orange)]/15 border border-[var(--orange)]/30 px-3 py-1 text-xs font-black uppercase tracking-wider text-[var(--orange)] mb-4">
              <Zap size={14} /> Ready for the road
            </span>
            <h3 className="text-3xl md:text-5xl font-black text-foreground tracking-tight">
              Experience the Full Suite Today
            </h3>
            <p className="mx-auto mt-4 max-w-xl text-sm md:text-base text-muted-foreground leading-relaxed">
              Every feature listed above is live and ready on Android. Download CRUIZR now and experience the new standard of group motorcycle riding.
            </p>
            <div className="mt-8 flex justify-center">
              <StoreBadges />
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

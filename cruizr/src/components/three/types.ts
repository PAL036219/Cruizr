export type ConvoyChapterId =
  | "hero"
  | "intercom"
  | "radar"
  | "safety"
  | "garage"
  | "heatmap"
  | "outro";

export interface ConvoyChapter {
  id: ConvoyChapterId;
  index: string;
  label: string;
  shortLabel: string;
  badge: string;
  title: string;
  highlight: string;
  description: string;
  accent: string;
  /** Scroll range [start, end] in normalized 0..1 progress */
  range: [number, number];
  /** Side where the text card sits on desktop so it never overlaps the 3D phone */
  textSide: "left" | "right" | "center";
  specs: string[];
  ctaLabel?: string;
  ctaTo?: "/features" | "/pricing" | "/roadmap";
}

export const CRUIZR_PALETTE = {
  bgDeep: "#07080D",
  navy: "#1A1A2E",
  navyDark: "#12121F",
  orange: "#FF6B35",
  cyan: "#00D2FF",
  rose: "#F43F5E",
  emerald: "#10B981",
  amber: "#F59E0B",
  purple: "#A855F7",
} as const;

export const CONVOY_CHAPTERS: ConvoyChapter[] = [
  {
    id: "hero",
    index: "00",
    label: "Live Convoy",
    shortLabel: "Start",
    badge: "Works Offline • Zero Hardware Needed",
    title: "Offline Motorcycle Intercom,",
    highlight: "Live Radar & Crash Safety.",
    description:
      "Turn any phone and standard earphones into an off-grid 0G mesh intercom with live convoy GPS and automatic Crash SOS.",
    accent: CRUIZR_PALETTE.orange,
    range: [0, 0.12],
    textSide: "left",
    specs: [
      "Zero-Hardware Intercom",
      "0G Offline Mesh",
      "Automatic Crash SOS",
      "Live Convoy Radar",
    ],
  },
  {
    id: "intercom",
    index: "01",
    label: "0G CruizrMesh Intercom",
    shortLabel: "Intercom",
    badge: "0G CruizrMesh™ • 4G/5G Relay",
    title: "Helmet Intercom Without",
    highlight: "₹25,000 Hardware.",
    description:
      "Peer-to-peer radio over Bluetooth & Wi-Fi Direct keeps phones daisy-chained with zero cell signal. Auto-fails over to Agora RTC 50+ km cloud voice with a 120 km/h AI wind noise gate.",
    accent: CRUIZR_PALETTE.orange,
    range: [0.12, 0.28],
    textSide: "left",
    specs: [
      "0G Bluetooth + Wi-Fi Direct Mesh",
      "Agora RTC 50+ km Relay (7.5s failover)",
      "AI Wind Noise Gate up to 120 km/h",
      "Rank 90–100 Captain / Rank 80 Marshal PTT",
    ],
    ctaLabel: "Explore audio specs",
    ctaTo: "/features",
  },
  {
    id: "radar",
    index: "02",
    label: "Live Convoy Radar",
    shortLabel: "Radar",
    badge: "Real-Time GPS • Up to 999 Riders",
    title: "Track Your Whole Pack",
    highlight: "On One Live Radar.",
    description:
      "See every rider's real-time GPS position, speed, heading, and spacing on offline-ready vector maps. Scale from 7-bike weekend squads to 999-rider club pelotons with private 6-digit PINs.",
    accent: CRUIZR_PALETTE.cyan,
    range: [0.28, 0.44],
    textSide: "right",
    specs: [
      "7-Rider Free to 999-Rider Pelotons",
      "Turn-by-Turn HUD & Live Lean Angle",
      "Offline 3D Vector & Topo Maps",
      "6-Digit Private PIN & OTP Check-In",
    ],
    ctaLabel: "See radar features",
    ctaTo: "/features",
  },
  {
    id: "safety",
    index: "03",
    label: "High-G Crash SOS",
    shortLabel: "Crash SOS",
    badge: "Autonomous Safety Telemetry",
    title: "High-G Crash Detection",
    highlight: "& Instant SOS Dispatch.",
    description:
      "Continuous accelerometer and gyroscope monitoring detects sudden impacts and abnormal bike tilt. A 10-second audio cancel window prevents false alarms before broadcasting your live GPS pin.",
    accent: CRUIZR_PALETTE.rose,
    range: [0.44, 0.6],
    textSide: "left",
    specs: [
      "High-G Impact & Tilt Sensors",
      "10-Second Audio Cancel Countdown",
      "WhatsApp & SMS Live GPS Dispatch",
      "Convoy-Wide Red Handlebar HUD Beacon",
    ],
    ctaLabel: "Safety details",
    ctaTo: "/roadmap",
  },
  {
    id: "garage",
    index: "04",
    label: "Garage, Clubs & Telemetry",
    shortLabel: "Garage",
    badge: "All-In-One Rider Ecosystem",
    title: "Virtual Garage, Clubs",
    highlight: "& GoPro HUD Studio.",
    description:
      "Log odometer mileage, oil, chain & brake checks with PUC and insurance expiry alerts. Climb weekly mileage leaderboards and extract .gpmf GoPro telemetry straight into Reels.",
    accent: CRUIZR_PALETTE.emerald,
    range: [0.6, 0.75],
    textSide: "right",
    specs: [
      "Odometer, Service, PUC & Insurance Alerts",
      "Daily & Weekly Leaderboard Crowns",
      "Verified Public & Women-Only Clubs",
      "GoPro .gpmf Speed & Lean Video Overlay",
    ],
    ctaLabel: "Compare plans",
    ctaTo: "/pricing",
  },
  {
    id: "heatmap",
    index: "05",
    label: "Map Covered & Heatmap",
    shortLabel: "Map",
    badge: "Fog-of-War • Ride Heatmap",
    title: "See Every Road",
    highlight: "You've Conquered.",
    description:
      "Track every highway, ghat, and state you've ridden on a personal fog-of-war exploration map. Watch unvisited regions light up as your total kilometres, districts, and badges grow.",
    accent: CRUIZR_PALETTE.amber,
    range: [0.75, 0.9],
    textSide: "left",
    specs: [
      "Personal Fog-of-War Ride Map",
      "% Explored & Total KM Tracker",
      "States & Districts Unlocked",
      "Glowing Conquered Route Trails",
    ],
    ctaLabel: "Explore features",
    ctaTo: "/features",
  },
  {
    id: "outro",
    index: "06",
    label: "Ride Together",
    shortLabel: "Join",
    badge: "Free Forever Starter Pack • Android Live",
    title: "Never Cruise",
    highlight: "Alone.",
    description:
      "Start free with live GPS HUD, 7-rider convoys, 15 weekly voice mins, garage alerts, and Crash SOS. Upgrade anytime with a ₹49 Day Pass, PRO, or Expedition Road Captain tier.",
    accent: CRUIZR_PALETTE.orange,
    range: [0.9, 1],
    textSide: "center",
    specs: [
      "FREE 7-Day PRO Pass on Download",
      "₹0 Free Forever Starter",
      "₹49 Day Pass • ₹159 PRO • ₹379 Exp",
      "No Card Required to Start",
    ],
    ctaLabel: "View all plans",
    ctaTo: "/pricing",
  },
];

export function getActiveChapter(progress: number): {
  chapter: ConvoyChapter;
  index: number;
  localProgress: number;
} {
  const clamped = Math.max(0, Math.min(1, progress));
  for (let i = 0; i < CONVOY_CHAPTERS.length; i++) {
    const ch = CONVOY_CHAPTERS[i];
    if (clamped >= ch.range[0] && (clamped < ch.range[1] || i === CONVOY_CHAPTERS.length - 1)) {
      const span = Math.max(0.0001, ch.range[1] - ch.range[0]);
      return {
        chapter: ch,
        index: i,
        localProgress: Math.max(0, Math.min(1, (clamped - ch.range[0]) / span)),
      };
    }
  }
  return { chapter: CONVOY_CHAPTERS[0], index: 0, localProgress: 0 };
}

import { createFileRoute } from "@tanstack/react-router";
import liveGpsPanelImg from "../assets/03-live-gps-panel.webp";
import sosPanelImg from "../assets/04-sos-panel.webp";
import {
  PLAY_STORE_URL,
  SeoExploreLinks,
  SeoFaqSection,
  SeoFinalCta,
  type SeoFaqItem,
} from "../components/SeoPageBlocks";

const PAGE_URL = "https://www.cruizr.in/group-ride-tracking";
const PAGE_TITLE = "Live Bike Group Tracking & Crash SOS App | CRUIZR";
const PAGE_DESC =
  "Track every rider live on one GPS map with Rider Left Behind alerts, offline maps & automatic crash SOS. Built for Indian group bike rides.";

const FAQS: SeoFaqItem[] = [
  {
    q: "How does live location group ride tracking work on CRUIZR?",
    a: "Create a ride or hit Instant Ride, share your convoy code, and every rider who joins appears on a single shared GPS map so lead and sweep riders always know where the pack is.",
  },
  {
    q: "What is the Rider Left Behind alert?",
    a: "If a rider slows down unexpectedly, misses a highway turn, or stops behind the pack—like Rohan stopping 2.1 km back—CRUIZR notifies the convoy so nobody is left stranded alone.",
  },
  {
    q: "Does route navigation keep working when mobile data drops?",
    a: "Yes. CRUIZR includes offline maps alongside offline phone-to-phone intercom, keeping your convoy oriented through ghats, hills, and patchy rural highways.",
  },
  {
    q: "What happens if a crash is detected?",
    a: "CRUIZR monitors sudden impact events and triggers an SOS screen with quick confirmation buttons ('I'm OK' or 'Help is coming') while sharing your live location with your convoy and emergency contacts.",
  },
];

export const Route = createFileRoute("/group-ride-tracking")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESC },
      {
        name: "keywords",
        content:
          "bike group tracking app, group ride app, live location group ride, crash detection bike app, bike ride planner app, rider left behind alert",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESC },
      { property: "og:url", content: PAGE_URL },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.cruizr.in/og-cruizr.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESC },
      { name: "twitter:image", content: "https://www.cruizr.in/og-cruizr.png" },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.cruizr.in/" },
                { "@type": "ListItem", position: 2, name: "Group Ride Tracking", item: PAGE_URL },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: FAQS.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }),
      },
    ],
  }),
  component: GroupRideTrackingPage,
});

function GroupRideTrackingPage() {
  return (
    <div className="bg-[#F3F4FF] text-[#111111]">
      <section className="pt-28 pb-14 md:pt-36 md:pb-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#FF6A00] border border-[#E6E7F5] shadow-sm">
              Bike Group Tracking App
            </span>
            <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.06] text-[#111111] sm:text-5xl md:text-6xl">
              Live Group Ride Tracking &amp; Rider Left Behind Alerts.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#5F636E]">
              Stop pulling over every 15 minutes to check WhatsApp live location pins. Watch every bike in your convoy move on one live map with automatic Rider Left Behind and crash SOS protection.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center rounded-full bg-[#111111] px-8 text-[15px] font-semibold text-white hover:scale-[1.02] transition-transform"
              >
                Get it on Google Play
              </a>
              <a
                href="/#features"
                className="inline-flex h-14 items-center justify-center rounded-full border-2 border-[#111111] bg-white px-7 text-[15px] font-semibold text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
              >
                See all features
              </a>
            </div>
            <p className="mt-3 text-xs text-[#5F636E]">
              1,000+ riders · 42+ clubs · Android live, iOS coming soon
            </p>
          </div>
          <div className="lg:col-span-5 flex justify-center gap-4">
            <div className="overflow-hidden rounded-[24px] bg-white p-2.5 shadow-card border border-[#E6E7F5] max-w-[230px]">
              <img
                src={liveGpsPanelImg}
                alt="CRUIZR live GPS convoy map showing riders across India"
                width={820}
                height={1457}
                className="rounded-[18px] w-full h-auto"
              />
            </div>
            <div className="overflow-hidden rounded-[24px] bg-[#111111] p-2.5 shadow-card border border-[#DC2626]/40 max-w-[230px] translate-y-6">
              <img
                src={sosPanelImg}
                alt="CRUIZR crash detection SOS and Rider Left Behind alert"
                width={720}
                height={1280}
                className="rounded-[18px] w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white border-y border-[#E3E5F5]">
        <div className="mx-auto max-w-4xl px-5 md:px-8 space-y-6 text-[#3E424D] leading-relaxed">
          <h2 className="font-serif text-3xl font-bold text-[#111111] sm:text-4xl">
            How live convoy tracking keeps every Indian group ride together
          </h2>
          <p>
            Anyone who has swept or led a weekend motorcycle ride in India knows how quickly a neat formation stretches out. A slow truck on a single-lane state highway, a missed expressway exit near Pune, or a sudden puncture in the ghats can split a 10-bike pack by several kilometres in minutes. Standard messaging apps force riders to take their gloves off, unlock their phones, and juggle expiring location-sharing links that were never built for moving convoys.
          </p>
          <p>
            CRUIZR replaces scattered group chats with one purpose-built convoy screen. Once your group joins with a shared convoy code—or launches an <strong>Instant Ride</strong> at the meetup point—every participant&apos;s live GPS pin updates smoothly on one unified route map. You can immediately tell who is ahead at the breakfast dhaba, who is cruising in the middle pack, and whether someone stopped unexpectedly for fuel.
          </p>

          <h3 className="font-serif text-2xl font-bold text-[#111111] pt-2">
            Rider Left Behind: automatic peace of mind for lead and tail riders
          </h3>
          <p>
            “Arre, Rohan peeche reh gaya!” shouldn&apos;t happen ten kilometres after someone stopped on the shoulder. CRUIZR actively watches pack separation and triggers a clear <strong>Rider Left Behind</strong> alert whenever a teammate falls noticeably behind the convoy. Instead of guessing in mirrors or shouting over wind noise, the lead rider gets a timely prompt so the pack can slow down or regroup safely.
          </p>

          <h3 className="font-serif text-2xl font-bold text-[#111111] pt-2">
            Built-in Crash Detection, SOS &amp; Offline Maps
          </h3>
          <p>
            Safety doesn&apos;t stop at keeping formation. CRUIZR pairs convoy GPS with automatic crash detection. If a hard impact occurs, the app surfaces an immediate SOS prompt with two clear actions—<strong>&ldquo;I&apos;m OK&rdquo;</strong> or <strong>&ldquo;Help is coming&rdquo;</strong>—and dispatches your live GPS coordinates to your convoy and emergency contacts if you need help. Alongside offline maps for low-network mountain terrain and offline phone-to-phone intercom, your group stays connected from flag-off to finish.
          </p>
          <p>
            Every completed ride also feeds into your personal <strong>My Riding Map</strong>—turning every highway and ghat road you cover orange—and logs mileage toward <strong>Leader Bhai</strong> daily challenges and <strong>My Garage</strong> service reminders. Start on the Free Starter plan, grab a ₹49 Day Pass for a weekend run, or upgrade to Pro at ₹159/month.
          </p>
        </div>
      </section>

      <SeoFaqSection items={FAQS} />
      <SeoExploreLinks currentPath="/group-ride-tracking" />
      <SeoFinalCta />
    </div>
  );
}

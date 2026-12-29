import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import clubsPanelImg from "../assets/06-clubs-panel.webp";
import leaderBhaiPanelImg from "../assets/05-leader-bhai-panel.webp";
import {
  PLAY_STORE_URL,
  SeoExploreLinks,
  SeoFaqSection,
  SeoFinalCta,
  type SeoFaqItem,
} from "../components/SeoPageBlocks";

const PAGE_URL = "https://www.cruizr.in/motorcycle-clubs-india";
const PAGE_TITLE = "Motorcycle Clubs India — Ride Together on CRUIZR";
const PAGE_DESC =
  "Join 42+ motorcycle clubs across India on CRUIZR. Plan group rides, track convoys live, chat offline & run daily challenges. Free on Android.";

const WHATSAPP_CLUB_URL =
  "https://api.whatsapp.com/send?text=Hi%20CRUIZR%20team%2C%20I%20want%20to%20bring%20my%20riding%20club%20to%20CRUIZR!";

const FAQS: SeoFaqItem[] = [
  {
    q: "How do motorcycle clubs in India use CRUIZR?",
    a: "Over 42+ riding clubs use CRUIZR to host public or private club pages, post weekend rides, share 1-tap convoy join codes, track every member live on the highway, and run hands-free group intercom without ₹35,000 hardware units.",
  },
  {
    q: "Can solo riders find a riding club in their city?",
    a: "Yes. Browse verified public clubs on the Clubs tab by city or riding style, request to join, and introduce yourself on club chats or the community Q&A forum.",
  },
  {
    q: "What are Leader Bhai daily challenges?",
    a: "Leader Bhai turns distance goals into fun group targets—like leading a 71 km ride with your whole gang together—while building friendly competition on the club leaderboard.",
  },
  {
    q: "Does it cost anything to bring a club onto CRUIZR?",
    a: "Creating and managing a riding club on CRUIZR starts free on our Free Starter plan, with optional ₹49 Day Passes or ₹159/month Pro upgrades for individual riders.",
  },
];

export const Route = createFileRoute("/motorcycle-clubs-india")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESC },
      {
        name: "keywords",
        content:
          "motorcycle club app India, motorcycle clubs India, bike ride planner app, group ride app, biker community India, CRUIZR clubs",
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
                { "@type": "ListItem", position: 2, name: "Motorcycle Clubs India", item: PAGE_URL },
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
  component: MotorcycleClubsIndiaPage,
});

function MotorcycleClubsIndiaPage() {
  return (
    <div className="bg-[#F3F4FF] text-[#111111]">
      <section className="pt-28 pb-14 md:pt-36 md:pb-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#FF6A00] border border-[#E6E7F5] shadow-sm">
              42+ Riding Clubs Live
            </span>
            <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.06] text-[#111111] sm:text-5xl md:text-6xl">
              Built for Motorcycle Clubs Across India.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#5F636E]">
              Organise Sunday breakfast runs, verify who is rolling out, keep 15+ bikes connected with zero-signal phone intercom, and give every member a place to ride together.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={WHATSAPP_CLUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#111111] px-8 text-[15px] font-semibold text-white hover:scale-[1.02] transition-transform"
              >
                <MessageCircle size={18} />
                Bring your club on WhatsApp
              </a>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center rounded-full border-2 border-[#111111] bg-white px-7 text-[15px] font-semibold text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
              >
                Get it on Google Play
              </a>
            </div>
            <p className="mt-3 text-xs text-[#5F636E]">
              1,000+ riders · 42+ clubs · Android live, iOS coming soon
            </p>
          </div>
          <div className="lg:col-span-5 flex justify-center gap-4">
            <div className="overflow-hidden rounded-[24px] bg-white p-2.5 shadow-card border border-[#E6E7F5] max-w-[230px]">
              <img
                src={clubsPanelImg}
                alt="CRUIZR Find Your People riding clubs screen with 42+ clubs"
                width={720}
                height={1280}
                className="rounded-[18px] w-full h-auto"
              />
            </div>
            <div className="overflow-hidden rounded-[24px] bg-white p-2.5 shadow-card border border-[#E6E7F5] max-w-[230px] translate-y-6">
              <img
                src={leaderBhaiPanelImg}
                alt="CRUIZR Leader Bhai daily challenge and club leaderboard"
                width={820}
                height={1457}
                className="rounded-[18px] w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white border-y border-[#E3E5F5]">
        <div className="mx-auto max-w-4xl px-5 md:px-8 space-y-6 text-[#3E424D] leading-relaxed">
          <h2 className="font-serif text-3xl font-bold text-[#111111] sm:text-4xl">
            Why Indian motorcycle clubs outgrow WhatsApp groups
          </h2>
          <p>
            Almost every riding club in India starts on a WhatsApp group. That works fine when five friends ride to Lonavala or Nandi Hills, but once your club grows to 20, 40, or 100 members, planning a ride turns into pure chaos. Meetup pin updates get buried under 200 morning memes, nobody knows who actually confirmed, and when a rider gets stuck in traffic or drops behind, the lead rider doesn&apos;t find out until the next toll plaza.
          </p>
          <p>
            On top of planning headaches, traditional helmet communicators leave half the club silent because every member needs to purchase a ₹35,000 unit before they can join the voice channel. CRUIZR brings club discovery, ride planning, offline phone intercom, live convoy GPS, and safety alerts together so every new member with a smartphone and earphones can ride as part of the team from day one.
          </p>

          <h3 className="font-serif text-2xl font-bold text-[#111111] pt-2">
            Tools built for Road Captains and club admins
          </h3>
          <p>
            With 42+ clubs and 1,000+ riders already active on CRUIZR, club leads can set up a dedicated club home, publish upcoming weekend runs with clear meetup points, or kick off spontaneous evening chai sprints using <strong>Instant Ride</strong>. One shareable convoy code brings your entire crew onto the same live map, backed by <strong>Rider Left Behind</strong> alerts and automatic <strong>Crash Detection SOS</strong>.
          </p>

          <h3 className="font-serif text-2xl font-bold text-[#111111] pt-2">
            Keep momentum between Sundays with Leader Bhai, My Riding Map &amp; Q&amp;A
          </h3>
          <p>
            Great riding clubs stay close even on weekdays. Members can compare progress in <strong>Leader Bhai</strong> daily challenges, watch roads light up orange inside <strong>My Riding Map</strong>, ask gear or route advice in the rider <strong>Q&amp;A forum</strong>, and track oil changes, fuel, PUC, RC, and insurance expiry dates inside <strong>My Garage</strong>.
          </p>
          <p>
            Ready to bring your chapter or weekend squad onboard? Reach out directly on WhatsApp or start free on Google Play (Free Starter, ₹49 Day Pass, or ₹159/month Pro; iOS coming soon).
          </p>
        </div>
      </section>

      <SeoFaqSection items={FAQS} />
      <SeoExploreLinks currentPath="/motorcycle-clubs-india" />
      <SeoFinalCta />
    </div>
  );
}

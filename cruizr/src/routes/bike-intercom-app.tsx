import { createFileRoute } from "@tanstack/react-router";
import { Check, Minus } from "lucide-react";
import intercomPanelImg from "../assets/02-intercom-panel.webp";
import {
  PLAY_STORE_URL,
  SeoExploreLinks,
  SeoFaqSection,
  SeoFinalCta,
  type SeoFaqItem,
} from "../components/SeoPageBlocks";

const PAGE_URL = "https://www.cruizr.in/bike-intercom-app";
const PAGE_TITLE = "Bike Intercom App With Zero Signal | CRUIZR India";
const PAGE_DESC =
  "Use CRUIZR's offline bike intercom app on your existing phone. No ₹35,000 hardware unit per rider needed. Free on Android, iOS coming soon.";

const FAQS: SeoFaqItem[] = [
  {
    q: "How does an offline bike intercom app work without mobile network?",
    a: "CRUIZR creates a direct phone-to-phone connection between nearby riders in your convoy. When your group rides into ghats, tunnels, or mountain passes with zero cellular signal, voice packets travel directly between phones and seamlessly switch back to mobile data when network returns.",
  },
  {
    q: "Why choose CRUIZR over a ₹35,000 helmet intercom unit?",
    a: "Dedicated helmet intercom hardware works well when everyone owns the same unit, but equipping a 10-bike Sunday group means every single rider must spend around ₹35,000. CRUIZR turns the smartphone and wired or Bluetooth earphones each rider already owns into a shared group intercom at ₹0 hardware cost.",
  },
  {
    q: "Which earphones or helmet speakers work with CRUIZR?",
    a: "Any standard wired earphones, Bluetooth neckband, TWS earbuds, or existing helmet Bluetooth speaker kit connected to your Android phone works with CRUIZR.",
  },
  {
    q: "Is the bike intercom app free, and what about iOS?",
    a: "Yes. CRUIZR offers a Free Starter tier, a ₹49 Day Pass for weekend sprints, and Pro at ₹159/month. Android is live on Google Play today, and iOS is coming soon.",
  },
];

export const Route = createFileRoute("/bike-intercom-app")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESC },
      {
        name: "keywords",
        content:
          "bike intercom app, motorcycle intercom app, offline intercom app, helmet intercom alternative, intercom without network, CRUIZR intercom",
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
                { "@type": "ListItem", position: 2, name: "Bike Intercom App", item: PAGE_URL },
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
  component: BikeIntercomAppPage,
});

function BikeIntercomAppPage() {
  return (
    <div className="bg-[#F3F4FF] text-[#111111]">
      {/* Hero */}
      <section className="pt-28 pb-14 md:pt-36 md:pb-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#FF6A00] border border-[#E6E7F5] shadow-sm">
              Offline Intercom App
            </span>
            <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.06] text-[#111111] sm:text-5xl md:text-6xl">
              Bike Intercom App That Works With Zero Signal.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#5F636E]">
              Every rider doesn&apos;t need a ₹35,000 helmet unit just to coordinate chai stops and highway turns. CRUIZR turns the smartphone in your pocket into an offline phone-to-phone group intercom.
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
                href="/#pricing"
                className="inline-flex h-14 items-center justify-center rounded-full border-2 border-[#111111] bg-white px-7 text-[15px] font-semibold text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
              >
                See Free, ₹49 &amp; ₹159 plans
              </a>
            </div>
            <p className="mt-3 text-xs text-[#5F636E]">
              Android live on Google Play · iOS coming soon
            </p>
          </div>
          <div className="lg:col-span-5 flex justify-center">
            <div className="overflow-hidden rounded-[28px] bg-white p-3 shadow-card border border-[#E6E7F5] max-w-[340px]">
              <img
                src={intercomPanelImg}
                alt="CRUIZR offline bike intercom app panel comparing ₹35,000 hardware vs ₹0 phone intercom"
                width={820}
                height={1457}
                className="rounded-[22px] w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Deep Explanation (600+ words of genuinely helpful rider content) */}
      <section className="py-12 md:py-16 bg-white border-y border-[#E3E5F5]">
        <div className="mx-auto max-w-4xl px-5 md:px-8 space-y-6 text-[#3E424D] leading-relaxed">
          <h2 className="font-serif text-3xl font-bold text-[#111111] sm:text-4xl">
            Why Indian group rides need an offline phone intercom
          </h2>
          <p>
            If you&apos;ve ever ridden up to Nandi Hills, crossed Tamhini Ghat in the monsoon, or climbed mountain passes towards Ladakh, you already know how group communication breaks down on Indian roads. Half the crew relies on WhatsApp voice notes at fuel stops, two riders carry premium Bluetooth helmet communicators, and everyone else rides blind without knowing when the lead rider took a turn.
          </p>
          <p>
            The biggest hurdle with traditional helmet hardware isn&apos;t reliability—it&apos;s cost and adoption across a real-world club. For hardware intercoms to work seamlessly, every single rider in your Sunday breakfast group or weekend touring pack must buy a unit costing roughly ₹20,000 to ₹35,000. On a 12-bike ride, that adds up to over ₹4 lakh in collective gear before anyone even starts their engine. New riders, pillion passengers, and friends borrowing a spare helmet end up left out of the conversation.
          </p>
          <h3 className="font-serif text-2xl font-bold text-[#111111] pt-2">
            Built around the smartphone and earphones you already own
          </h3>
          <p>
            CRUIZR solves the adoption problem by moving the motorcycle intercom directly onto Android phones. Join 1,000+ riders and 42+ clubs across India who keep their entire pack on a single voice channel using ordinary wired earphones, Bluetooth neckbands, or existing helmet audio speakers. There is zero extra charging brick to mount on your helmet and zero proprietary pairing dance between rival headset brands.
          </p>
          <p>
            Even better, Indian highways, hill stations, and forest stretches regularly drop from 5G to zero bars. Instead of forcing you to drop back to hand signals, CRUIZR supports offline phone-to-phone group intercom so nearby riders stay connected when cellular coverage disappears. As soon as your pack hits highway towers again, voice automatically bridges over cellular data alongside live GPS convoy tracking, Crash Detection SOS, and Rider Left Behind alerts.
          </p>

          {/* Comparison Table */}
          <div className="pt-4">
            <h2 className="font-serif text-2xl font-bold text-[#111111] sm:text-3xl mb-5">
              ₹35,000 Hardware Intercom vs. CRUIZR on Your Phone
            </h2>
            <div className="overflow-x-auto rounded-[24px] border border-[#E3E5F5] bg-[#F3F4FF]">
              <table className="w-full min-w-[540px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E3E5F5] bg-white">
                    <th className="px-5 py-4 font-bold text-[#111111]">What matters on a ride</th>
                    <th className="px-5 py-4 font-bold text-[#5F636E]">₹35,000 Hardware Unit</th>
                    <th className="px-5 py-4 font-bold text-[#FF6A00]">CRUIZR Bike Intercom App</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3E5F5]">
                  {[
                    {
                      k: "Upfront cost per rider",
                      old: "Every rider needs a ₹35,000 unit",
                      now: "₹0 hardware — uses your existing phone",
                    },
                    {
                      k: "Works with zero signal",
                      old: "Short-range RF between matched units",
                      now: "Offline phone-to-phone group intercom",
                    },
                    {
                      k: "When group spreads out on highways",
                      old: "Drops once out of direct radio range",
                      now: "Bridges seamlessly over cellular data",
                    },
                    {
                      k: "Who can join the voice channel",
                      old: "Only riders owning compatible headsets",
                      now: "Anyone with a phone & earphones",
                    },
                    {
                      k: "Live GPS, SOS & Rider Left Behind",
                      old: "Not included",
                      now: "Built into the same ride screen",
                    },
                    {
                      k: "Pricing",
                      old: "₹20,000–₹35,000+ upfront per helmet",
                      now: "Free Starter, ₹49 Day Pass, ₹159/mo Pro",
                    },
                  ].map((r) => (
                    <tr key={r.k}>
                      <td className="px-5 py-4 font-semibold text-[#111111]">{r.k}</td>
                      <td className="px-5 py-4 text-[#5F636E]">
                        <span className="inline-flex items-center gap-2">
                          <Minus size={14} className="shrink-0 opacity-60" />
                          {r.old}
                        </span>
                      </td>
                      <td className="px-5 py-4 font-medium text-[#111111]">
                        <span className="inline-flex items-center gap-2">
                          <Check size={15} className="shrink-0 text-[#FF6A00]" />
                          {r.now}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <h3 className="font-serif text-2xl font-bold text-[#111111] pt-4">
            How to start an offline intercom session in 30 seconds
          </h3>
          <p>
            Open CRUIZR, tap <strong>Start Group Ride</strong> (or <strong>Instant Ride</strong>), and share the convoy code with your crew on WhatsApp. Put on your regular earphones, mount your phone, and roll out. Whether you are cruising at dawn to Murthal, leading a 15-bike club through Western Ghats fog, or exploring new roads to turn your My Riding Map orange, every voice command stays clear without spending ₹35,000 per helmet.
          </p>
        </div>
      </section>

      <SeoFaqSection items={FAQS} />
      <SeoExploreLinks currentPath="/bike-intercom-app" />
      <SeoFinalCta />
    </div>
  );
}

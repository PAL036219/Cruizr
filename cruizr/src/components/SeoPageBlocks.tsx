import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.cruizr.app";

export interface SeoFaqItem {
  q: string;
  a: string;
}

export function SeoFaqSection({
  heading = "Frequently asked questions",
  items,
}: {
  heading?: string;
  items: SeoFaqItem[];
}) {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <h2 className="font-serif text-3xl font-bold text-[#111111] sm:text-4xl text-center">
          {heading}
        </h2>
        <div className="mt-8 rounded-[28px] bg-white p-6 sm:p-8 shadow-card border border-[#E6E7F5]">
          <Accordion type="single" collapsible className="w-full">
            {items.map((item, idx) => (
              <AccordionItem
                key={item.q}
                value={`seo-faq-${idx}`}
                className={
                  idx === items.length - 1 ? "border-b-0" : "border-b border-[#E6E7F5]"
                }
              >
                <AccordionTrigger className="py-5 text-left text-base font-semibold text-[#111111] hover:text-[#FF6A00] hover:no-underline [&>svg]:text-[#111111]">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[15px] leading-relaxed text-[#5F636E]">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

export function SeoExploreLinks({
  currentPath,
}: {
  currentPath: "/bike-intercom-app" | "/group-ride-tracking" | "/motorcycle-clubs-india";
}) {
  const pages = [
    {
      to: "/bike-intercom-app" as const,
      title: "Offline Bike Intercom App",
      desc: "Talk with zero signal using the smartphone you already carry.",
    },
    {
      to: "/group-ride-tracking" as const,
      title: "Group Ride Tracking & SOS",
      desc: "Live convoy GPS, Rider Left Behind alerts, and crash detection.",
    },
    {
      to: "/motorcycle-clubs-india" as const,
      title: "Motorcycle Clubs in India",
      desc: "Organise club runs across 42+ Indian riding groups.",
    },
  ].filter((p) => p.to !== currentPath);

  return (
    <section className="py-12">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <h2 className="font-serif text-2xl font-bold text-[#111111] sm:text-3xl">
          More from CRUIZR
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          {pages.map((p) => (
            <Link
              key={p.to}
              to={p.to}
              className="group rounded-[24px] bg-white p-6 shadow-card border border-[#E6E7F5] transition-transform hover:-translate-y-0.5"
            >
              <h3 className="font-serif text-xl font-bold text-[#111111] group-hover:text-[#FF6A00] transition-colors">
                {p.title}
              </h3>
              <p className="mt-2 text-sm text-[#5F636E]">{p.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#111111]">
                Read guide <ArrowRight size={13} />
              </span>
            </Link>
          ))}
          <a
            href="/#pricing"
            className="group rounded-[24px] bg-white p-6 shadow-card border border-[#E6E7F5] transition-transform hover:-translate-y-0.5"
          >
            <h3 className="font-serif text-xl font-bold text-[#111111] group-hover:text-[#FF6A00] transition-colors">
              Simple Rider Pricing
            </h3>
            <p className="mt-2 text-sm text-[#5F636E]">
              Free Starter, ₹49 Day Pass, or ₹159/month Pro on Android.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#111111]">
              Compare plans <ArrowRight size={13} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function SeoFinalCta() {
  return (
    <section className="bg-[#111111] py-16 md:py-24 text-white">
      <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
        <h2 className="font-serif text-4xl font-bold text-white sm:text-5xl">
          Never cruise alone.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-base text-white/75">
          Join 1,000+ riders and 42+ clubs across India. Start free on Android — iOS coming soon.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center justify-center rounded-full bg-white px-8 text-[15px] font-semibold text-[#111111] hover:bg-[#FF6A00] hover:text-white transition-colors"
          >
            Get it on Google Play
          </a>
          <a
            href="/#features"
            className="inline-flex h-14 items-center justify-center rounded-full border-2 border-white/30 px-8 text-[15px] font-semibold text-white hover:border-white transition-colors"
          >
            Explore homepage features
          </a>
        </div>
      </div>
    </section>
  );
}

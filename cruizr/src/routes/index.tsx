import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Radio,
  ShieldAlert,
  ArrowRight,
  Check,
  Navigation,
} from "lucide-react";
import heroImg from "../assets/hero-riders.jpg";
import heroVideo from "../assets/hero-video.mp4";
import { WaitlistForm } from "../components/WaitlistForm";
import { MotionShowcase } from "../components/MotionShowcase";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CRUIZR | Motorcycle Group Riding, GPS Tracking & Rider Intercom" },
      {
        name: "description",
        content:
          "Discover motorcycle riding partners, organize group rides, track your convoy live and communicate with fellow riders using CRUIZR, India's motorcycle group riding app.",
      },
      {
        name: "keywords",
        content:
          "motorcycle group riding app India, motorcycle GPS tracking, motorcycle intercom app, motorcycle convoy tracking, Indian motorcycle riding club, bike riders network India",
      },
      { property: "og:title", content: "CRUIZR | Motorcycle Group Riding, GPS Tracking & Rider Intercom" },
      {
        property: "og:description",
        content: "Discover motorcycle riding partners, organize group rides, track your convoy live and communicate with fellow riders using CRUIZR, India's motorcycle group riding app.",
      },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/3xuYR1aDiFRPPjvXP3CgYQXGxhr1/social-images/social-1783841341750-Cruizr_Logo.webp" },
      { property: "og:image:alt", content: "CRUIZR Motorcycle App — India's Motorcycle Group Riding & Tracking App" },
      { property: "og:url", content: "https://www.cruizr.in/" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "CRUIZR | Motorcycle Group Riding, GPS Tracking & Rider Intercom" },
      { name: "twitter:description", content: "Discover motorcycle riding partners, organize group rides, track your convoy live and communicate with fellow riders using CRUIZR, India's motorcycle group riding app." },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/3xuYR1aDiFRPPjvXP3CgYQXGxhr1/social-images/social-1783841341750-Cruizr_Logo.webp" },
    ],
    links: [{ rel: "canonical", href: "https://www.cruizr.in/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": "https://www.cruizr.in/#webpage",
              url: "https://www.cruizr.in/",
              name: "CRUIZR | Motorcycle Group Riding, GPS Tracking & Rider Intercom",
              description: "Discover motorcycle riding partners, organize group rides, track your convoy live and communicate with fellow riders using CRUIZR, India's motorcycle group riding app.",
              isPartOf: { "@id": "https://www.cruizr.in/#website" },
              about: { "@id": "https://www.cruizr.in/#app" },
              primaryImageOfPage: {
                "@type": "ImageObject",
                url: "https://storage.googleapis.com/gpt-engineer-file-uploads/3xuYR1aDiFRPPjvXP3CgYQXGxhr1/social-images/social-1783841341750-Cruizr_Logo.webp",
              },
            },
            {
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "What is CRUIZR?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "CRUIZR is an Indian motorcycle group riding and rider community app that helps motorcyclists discover riding partners, organize group rides, track convoy locations and communicate with fellow riders.",
                  },
                },
                {
                  "@type": "Question",
                  name: "What is the best group bike riding app in India?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "CRUIZR is India's dedicated motorcycle group riding and tracking app. It provides live GPS convoy tracking, free hands-free rider voice intercom, emergency SOS with crash alerts, and structured riding club management.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Can I track my friends during a motorcycle ride?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. CRUIZR's live convoy map displays real-time GPS locations of all participating riders on a single screen. Lead riders, sweep riders, and convoy members can monitor distances, pace, and stops instantly.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Does CRUIZR have a motorcycle intercom?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. CRUIZR includes a free built-in motorcycle intercom with hands-free VOX voice activation and multi-channel support that works with your standard Bluetooth earbuds or helmet speakers without requiring costly proprietary hardware.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Can I create private motorcycle group rides?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. CRUIZR allows ride leaders to create private, invite-only group rides with secure 6-digit access codes or OTP meetup verification so only authorized riders can view convoy locations and join the voice channel.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How can I find motorcycle riding partners?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "CRUIZR connects you with riders in your city filtered by bike model, pace, riding style, and terrain preference (highway touring, off-road trails, weekend breakfast runs, or city cruising).",
                  },
                },
                {
                  "@type": "Question",
                  name: "Is CRUIZR free?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. CRUIZR offers a Free Starter Pack that is ₹0 / Free Forever with GPS HUD, 7-rider convoys, 15 weekly cloud intercom minutes, garage alerts, and high-G crash SOS. We also offer a ₹49 24-Hour Weekend Day Pass, CRUIZR PRO (₹159/mo), and EXPEDITION (₹499/mo) with full Convoy Sponsorship.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Does CRUIZR support offline maps?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. CRUIZR allows riders to download regional vector maps over Wi-Fi so route navigation and waypoint guidance remain accessible even when mobile data drops in remote ghats or Himalayan passes.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How do I join a motorcycle riding club?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "You can explore verified public and regional motorcycle clubs in CRUIZR, submit a join request, interact on club message boards, and participate in organized weekend convoys.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Is CRUIZR available on Android?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. CRUIZR is available on Android via Google Play, with iOS support in active development.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How does CRUIZR protect rider location information?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Location tracking is active strictly during scheduled or ongoing rides and is shared only with confirmed members of your ride convoy or club. Riders have full privacy control to end location broadcasting at any time.",
                  },
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <section className="relative min-h-[780px] overflow-hidden bg-dark md:min-h-[820px]">
        <video
          className="absolute inset-0 h-full w-full scale-105 object-cover"
          src={heroVideo}
          poster={heroImg}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(90deg, rgba(10,10,20,.94) 0%, rgba(10,10,20,.68) 48%, rgba(10,10,20,.28) 100%), linear-gradient(0deg, rgba(10,10,20,.95) 0%, transparent 48%)" }}
          aria-hidden
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--gradient-radial)" }}
          aria-hidden
        />
        <div className="relative mx-auto flex min-h-[780px] max-w-7xl items-center px-5 pb-20 pt-28 md:min-h-[820px] md:px-8 md:pt-24">
          <div className="max-w-3xl">
            <div
              className="inline-flex items-center gap-2 rounded-full border border-[var(--orange)]/35 bg-[var(--orange)]/15 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--orange)] backdrop-blur-md shadow-[0_0_24px_rgba(255,107,53,0.2)]"
              style={{ animation: "fade-in 0.8s ease-out both" }}
            >
              <span className="flex h-2 w-2 rounded-full bg-[var(--orange)] animate-pulse" />
              <span>Works Offline • Zero Hardware Needed</span>
            </div>
            <h1
              className="mt-5 font-heading text-3xl font-black leading-[1.06] tracking-[-.03em] text-white sm:text-5xl md:text-6xl lg:text-[4.6rem]"
              style={{ animation: "fade-up 0.9s ease-out 0.1s both" }}
            >
              Offline Motorcycle Intercom, <span className="text-gradient">Live Radar &amp; Crash Safety.</span>
            </h1>
            <p
              className="mt-3 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base"
              style={{ animation: "fade-up 0.9s ease-out 0.25s both" }}
            >
              Turn any phone and earphones into an off-grid intercom with live convoy GPS and automatic Crash SOS.
            </p>

            <div
              className="mt-6"
              style={{ animation: "fade-up 0.9s ease-out 0.35s both" }}
            >
              <WaitlistForm />
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5 text-xs font-medium text-white/85">
              {[
                "Zero-Hardware Intercom",
                "Works Offline (0G Mesh)",
                "Automatic Crash SOS",
                "Live Convoy Radar",
              ].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-md"
                >
                  <Check size={13} className="text-[var(--orange)] shrink-0" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MAIN MOAT: 3 CORE PILLARS */}
      <section className="relative overflow-hidden bg-[#111C2E] text-white py-16 md:py-24 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--orange)]/15 border border-[var(--orange)]/30 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[var(--orange)]">
                Why CRUIZR
              </span>
              <h2 className="mt-4 font-heading text-3xl font-black md:text-5xl tracking-tight text-white">
                Built for <span className="text-gradient">Motorcycle Convoys.</span>
              </h2>
              <p className="mt-3 text-sm md:text-base text-white/75">
                Replace chaotic WhatsApp groups and ₹25,000+ Bluetooth headsets with one app.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Navigation,
                title: "Live Convoy Radar",
                desc: "Track every rider's live GPS location and speed on one shared map.",
              },
              {
                icon: Radio,
                title: "Offline Mesh Intercom",
                desc: "Hands-free group voice over 4G/5G or off-grid 0G mesh with any earphones.",
              },
              {
                icon: ShieldAlert,
                title: "Automatic Crash SOS",
                desc: "High-G impact detection with instant WhatsApp & SMS GPS alerts.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 90}>
                <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-md transition-all hover:border-[var(--orange)]/40">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--orange)]/15 text-[var(--orange)]">
                    <item.icon size={24} />
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/70">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/features"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--orange)] px-6 py-3 text-sm font-bold text-white transition-transform hover:scale-[1.03]"
            >
              Explore all features <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* SEE CRUIZR IN ACTION */}
      <section className="bg-background py-16 md:py-24 border-b border-border">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="text-left">
                <p className="text-xs font-bold uppercase tracking-[.18em] text-[var(--orange)]">
                  See it in action
                </p>
                <h2 className="mt-3 font-heading text-3xl font-black leading-tight md:text-5xl">
                  The whole crew. <span className="text-gradient">One shared view.</span>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  Track a 50-bike convoy across the ghats or chat hands-free on your Sunday breakfast run.
                </p>
                <div className="mt-6 space-y-3">
                  {[
                    "Live location & speed for the entire group",
                    "Works with any helmet & standard earphones",
                    "Private, invite-only club & women-only rides",
                  ].map((text) => (
                    <div key={text} className="flex items-center gap-3 text-sm font-medium text-foreground">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--orange)]/15 text-[var(--orange)]">
                        <Check size={14} />
                      </span>
                      {text}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <MotionShowcase />
            </Reveal>
          </div>
        </div>
      </section>

      {/* REAL RIDER TESTIMONIALS */}
      <section className="bg-background py-16 md:py-20 border-b border-border">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Community Voices"
              title={<>Trusted by <span className="text-gradient">Indian Riders</span></>}
            />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Vikram S.",
                club: "Himalayan Rider, Bengaluru",
                quote: "With CRUIZR's live convoy map and intercom, nobody gets left behind on Nandi Hills runs.",
              },
              {
                name: "Rohan M.",
                club: "Western Ghats Club, Pune",
                quote: "Tamhini Ghat has zero signal, and CRUIZR's offline maps and mesh keep our 15-bike convoy connected.",
              },
              {
                name: "Pooja K.",
                club: "Highway Tourer, Delhi NCR",
                quote: "The women-only ride option and instant SOS beacon give immense peace of mind on long highway runs.",
              },
            ].map((t, idx) => (
              <Reveal key={t.name} delay={idx * 100}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-border bg-[#f7f7fb] p-6 shadow-sm">
                  <p className="text-sm md:text-base leading-relaxed text-muted-foreground italic">
                    “{t.quote}”
                  </p>
                  <div className="mt-5 border-t border-border/60 pt-3">
                    <p className="font-heading font-bold text-foreground text-sm">{t.name}</p>
                    <p className="text-xs text-[var(--orange)] font-semibold">{t.club}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW CRUIZR WORKS */}
      <section className="bg-dark text-white py-16 md:py-20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="3 Simple Steps"
              title={<>How CRUIZR <span className="text-gradient">Works</span></>}
            />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Create or Join a Ride",
                desc: "Pick your route or join a convoy with a private 6-digit code.",
              },
              {
                step: "02",
                title: "Connect Intercom & Radar",
                desc: "Put on your earphones for hands-free voice and live GPS tracking.",
              },
              {
                step: "03",
                title: "Ride Safe Anywhere",
                desc: "Stay connected even offline with 0G mesh and automatic Crash SOS.",
              },
            ].map((s, idx) => (
              <Reveal key={s.step} delay={idx * 100}>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md h-full">
                  <div className="text-3xl font-black text-[var(--orange)]">{s.step}</div>
                  <h3 className="mt-3 font-heading text-lg font-bold text-white">{s.title}</h3>
                  <p className="mt-2 text-xs md:text-sm text-white/70 leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="FAQ"
              title={
                <>
                  Quick <span className="text-gradient">Answers</span>
                </>
              }
            />
          </Reveal>

          <Reveal delay={150}>
            <div className="mt-10 rounded-2xl border border-border bg-card p-6 md:p-8">
              <Accordion type="single" collapsible className="w-full space-y-3">
                <AccordionItem value="item-1" className="border-b border-border/50">
                  <AccordionTrigger className="text-base font-semibold hover:text-[var(--orange)]">
                    Does CRUIZR work without a Bluetooth headset?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-sm">
                    Yes. CRUIZR works with any standard wired or Bluetooth earphones you already own.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2" className="border-b border-border/50">
                  <AccordionTrigger className="text-base font-semibold hover:text-[var(--orange)]">
                    Does it work offline without mobile network?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-sm">
                    Yes. CruizrMesh keeps rider-to-rider intercom running off-grid (0G), and offline maps let you navigate zero-signal zones.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-3" className="border-b border-border/50">
                  <AccordionTrigger className="text-base font-semibold hover:text-[var(--orange)]">
                    How does Crash SOS work?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-sm">
                    High-G impact sensors detect sudden crashes and dispatch your live GPS pin via WhatsApp and SMS to emergency contacts.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-4" className="border-b-0">
                  <AccordionTrigger className="text-base font-semibold hover:text-[var(--orange)]">
                    Is CRUIZR free to use?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-sm">
                    Yes, CRUIZR has a Free Forever starter pack with live GPS HUD, 7-rider convoys, crash alerts, and weekly cloud intercom minutes.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <div className="mt-6 pt-4 border-t border-border/50 text-center">
                <Link to="/faq" className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--orange)] hover:underline">
                  View all FAQs <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-dark py-16 md:py-24">
        <div
          className="absolute inset-0"
          style={{ background: "var(--gradient-radial)" }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center md:px-8">
          <Reveal>
            <h2 className="font-heading text-4xl font-black leading-tight text-white md:text-6xl">
              Never Cruise <span className="text-gradient">Alone.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base md:text-lg text-white/70">
              Download CRUIZR on Android today and ride with your crew.
            </p>
            <div className="mt-10 flex justify-center">
              <WaitlistForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

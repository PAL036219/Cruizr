import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Send, MessageSquare } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { toast } from "sonner";

export const Route = createFileRoute("/feedback")({
  head: () => ({
    meta: [
      { title: "Rider Feedback & Feature Requests — Help Build CRUIZR" },
      {
        name: "description",
        content: "Share your thoughts, report issues, and vote on upcoming motorcycle features with the CRUIZR team. We build the app based on real biker feedback.",
      },
      {
        name: "keywords",
        content: "CRUIZR feedback, motorcycle app feedback, request motorcycle features, biker community suggestions",
      },
      { property: "og:title", content: "Rider Feedback & Feature Requests — CRUIZR" },
      {
        property: "og:description",
        content: "Help us shape the ultimate motorcycle companion app. Submit feature suggestions and report bugs directly to our development team.",
      },
      { property: "og:url", content: "https://www.cruizr.in/feedback" },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/3xuYR1aDiFRPPjvXP3CgYQXGxhr1/social-images/social-1783841341750-Cruizr_Logo.webp" },
      { property: "og:image:alt", content: "CRUIZR Rider Feedback" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:site_name", content: "CRUIZR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@cruizrapp" },
      { name: "twitter:title", content: "Rider Feedback & Feature Requests — CRUIZR" },
      { name: "twitter:description", content: "Help us shape the ultimate motorcycle companion app. Submit feature suggestions and feedback." },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/3xuYR1aDiFRPPjvXP3CgYQXGxhr1/social-images/social-1783841341750-Cruizr_Logo.webp" },
    ],
    links: [{ rel: "canonical", href: "https://www.cruizr.in/feedback" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": "https://www.cruizr.in/feedback#webpage",
              url: "https://www.cruizr.in/feedback",
              name: "CRUIZR Rider Feedback & Feature Requests",
              description: "Submit feedback, suggest features, and report bugs for CRUIZR app.",
              isPartOf: { "@id": "https://www.cruizr.in/#website" },
              breadcrumb: {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: "https://www.cruizr.in/" },
                  { "@type": "ListItem", position: 2, name: "Feedback", item: "https://www.cruizr.in/feedback" },
                ],
              },
            },
          ],
        }),
      },
    ],
  }),
  component: Feedback,
});

function Feedback() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    try {
      const response = await fetch("https://formspree.io/f/mzebdbol", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      if (response.ok) {
        toast.success("Feedback submitted successfully!", {
          description: "Thank you for helping us shape the future of CRUIZR.",
        });
        form.reset();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        toast.error("Oops! There was a problem submitting your feedback.");
      }
    } catch (error) {
      toast.error("Network error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-24 md:pt-32">
      <div className="mx-auto max-w-2xl px-5 md:px-8">
        <Reveal>
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-[var(--orange)] shadow-sm">
              <MessageSquare size={14} />
              <span>Quick Feedback</span>
            </div>
            <h1 className="mt-5 font-heading text-4xl font-black tracking-tight text-foreground md:text-5xl">
              Help us build <span className="text-gradient">better rides</span>
            </h1>
            <p className="mx-auto mt-3 max-w-md text-base text-muted-foreground">
              Share an idea, report a bug, or tell us what you'd love to see next. Takes less than 30 seconds.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-elegant)]">
            <form onSubmit={handleSubmit} className="space-y-6 p-6 md:p-10">
              {/* Type */}
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-foreground">
                  What is this about?
                </Label>
                <RadioGroup
                  defaultValue="feature-idea"
                  name="feedback-type"
                  className="grid gap-2.5 sm:grid-cols-3"
                >
                  {[
                    { value: "feature-idea", label: "Feature Idea" },
                    { value: "bug-report", label: "Bug Report" },
                    { value: "general", label: "General" },
                  ].map((option) => (
                    <div
                      key={option.value}
                      className="flex items-center space-x-2 rounded-xl border border-border bg-background px-3.5 py-3 transition-colors hover:border-[var(--orange)]/40 hover:bg-muted/40"
                    >
                      <RadioGroupItem value={option.value} id={`type-${option.value}`} />
                      <Label
                        htmlFor={`type-${option.value}`}
                        className="w-full cursor-pointer text-sm font-medium"
                      >
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              {/* Message */}
              <div className="space-y-2.5">
                <Label htmlFor="message" className="text-sm font-semibold text-foreground">
                  Your feedback
                </Label>
                <Textarea
                  id="message"
                  name="Message"
                  required
                  placeholder="Tell us what's working well, what broke, or what feature you want..."
                  className="min-h-[140px] resize-y rounded-xl bg-background text-sm sm:text-base"
                />
              </div>

              {/* Optional Email */}
              <div className="space-y-2.5">
                <Label htmlFor="email" className="text-sm font-semibold text-foreground">
                  Email <span className="font-normal text-muted-foreground">(optional)</span>
                </Label>
                <Input
                  id="email"
                  name="Email"
                  type="email"
                  placeholder="your@email.com"
                  className="h-12 rounded-xl bg-background"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-12 w-full rounded-full bg-[var(--orange)] text-sm font-bold text-white transition-all hover:scale-[1.01] hover:bg-[#e0561b] hover:shadow-[0_8px_24px_rgba(255,107,43,0.3)] sm:text-base"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/25 border-t-white" />
                    <span>Sending...</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Send size={17} />
                    <span>Send Feedback</span>
                  </div>
                )}
              </Button>
            </form>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

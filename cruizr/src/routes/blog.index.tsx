import { createFileRoute, Link } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useState, useMemo } from "react";
import { Calendar, Clock, ArrowRight, BookOpen, Compass, Search } from "lucide-react";
import matter from "gray-matter";
import { Reveal } from "../components/Reveal";

export interface BlogPostSummary {
  slug: string;
  title: string;
  metaTitle?: string;
  metaDesc?: string;
  author?: string;
  date?: string;
  readTime?: string;
  category?: string;
}

const fetchAllBlogPosts = createServerFn({ method: "GET" }).handler(
  async (): Promise<BlogPostSummary[]> => {
    try {
      const allFiles = import.meta.glob("../content/blog/*.md", {
        query: "?raw",
        import: "default",
      });

      const posts: BlogPostSummary[] = [];

      for (const [filePath, resolver] of Object.entries(allFiles)) {
        try {
          const contentRaw = (await resolver()) as string;
          const { data } = matter(contentRaw);
          const slug = filePath.replace("../content/blog/", "").replace(".md", "");

          posts.push({
            slug,
            title: data.title || slug.replace(/-/g, " "),
            metaTitle: data.metaTitle,
            metaDesc: data.metaDesc,
            author: data.author || "CRUIZR Biker Club",
            date: data.date || "Recent",
            readTime: data.readTime || "5 min read",
            category: data.category || "Motorcycle Guides",
          });
        } catch (err) {
          console.error(`Error parsing blog post ${filePath}:`, err);
        }
      }

      // Sort newest first if date is parseable
      return posts.sort((a, b) => {
        const timeA = a.date ? new Date(a.date).getTime() : 0;
        const timeB = b.date ? new Date(b.date).getTime() : 0;
        return (isNaN(timeB) ? 0 : timeB) - (isNaN(timeA) ? 0 : timeA);
      });
    } catch (error) {
      console.error("Failed to read blog markdown files", error);
      return [];
    }
  }
);

export const Route = createFileRoute("/blog/")({
  loader: async () => {
    const posts = await fetchAllBlogPosts();
    return { posts };
  },
  head: ({ loaderData }) => {
    const posts = loaderData?.posts || [];
    return {
      meta: [
        { title: "CRUIZR Blog — Bike Intercom & Group Ride Guides" },
        {
          name: "description",
          content:
            "Guides on offline bike intercoms, group ride planning, motorcycle clubs in India, and rider safety from CRUIZR.",
        },
        {
          name: "keywords",
          content:
            "bike intercom app, offline intercom, group ride tracking, motorcycle clubs India, bike ride planner app, CRUIZR blog",
        },
        { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
        { property: "og:title", content: "CRUIZR Blog — Bike Intercom & Group Ride Guides" },
        {
          property: "og:description",
          content:
            "Guides on offline bike intercoms, group ride planning, and motorcycle clubs across India.",
        },
        { property: "og:url", content: "https://www.cruizr.in/blog" },
        { property: "og:type", content: "website" },
        { property: "og:locale", content: "en_IN" },
        { property: "og:image", content: "https://www.cruizr.in/og-cruizr.png" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:site", content: "@cruizrapp" },
        { name: "twitter:title", content: "CRUIZR Blog — Bike Intercom & Group Ride Guides" },
        {
          name: "twitter:description",
          content:
            "Motorcycle route guides, offline intercom tips, and group riding playbooks from CRUIZR.",
        },
        { name: "twitter:image", content: "https://www.cruizr.in/og-cruizr.png" },
      ],
      links: [{ rel: "canonical", href: "https://www.cruizr.in/blog" }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": "https://www.cruizr.in/blog/#collection",
            url: "https://www.cruizr.in/blog",
            name: "CRUIZR Biker Blog",
            description: "Curated motorcycle route guides, reviews, and community insights for Indian riders.",
            isPartOf: { "@id": "https://www.cruizr.in/#website" },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: posts.map((post, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                url: `https://www.cruizr.in/blog/${post.slug}`,
                name: post.title,
              })),
            },
          }),
        },
      ],
    };
  },
  component: BlogIndexPage,
});

function BlogIndexPage() {
  const { posts } = Route.useLoaderData();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const set = new Set<string>();
    posts.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return ["All", ...Array.from(set)];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesSearch =
        search.trim() === "" ||
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        (post.metaDesc && post.metaDesc.toLowerCase().includes(search.toLowerCase())) ||
        post.slug.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [posts, search, selectedCategory]);

  const DRAFT_OUTLINES = [
    {
      title: "Best bike intercom options in India",
      targetKeyword: "bike intercom app / helmet intercom alternative",
      outline: [
        "1. Real cost of equipping a 10-bike club (~₹35,000 per hardware unit vs phone intercom)",
        "2. How offline phone-to-phone intercom bridges zero-signal mountain & ghat stretches",
        "3. Wired vs Bluetooth earphones inside full-face helmets on Indian highways",
      ],
    },
    {
      title: "How to plan a group bike ride",
      targetKeyword: "group ride app / bike ride planner app",
      outline: [
        "1. Setting meetup points, fuel stops & departure rules without WhatsApp clutter",
        "2. Inviting the crew with one convoy code & assigning Lead / Sweep roles",
        "3. Keeping track of pace on highway runs & using Instant Ride for quick sprints",
      ],
    },
    {
      title: "What to do when a rider is left behind",
      targetKeyword: "bike group tracking app / live location group ride",
      outline: [
        "1. Why blind intersections & toll plazas break Indian convoys apart",
        "2. Using Rider Left Behind alerts before separation grows past safe distance",
        "3. Checking in via offline intercom or Crash Detection SOS if a bike stops",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#F3F4FF] text-[#111111]">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-28 pb-14 md:pt-36 md:pb-20">
        <div className="relative mx-auto max-w-5xl px-4 text-center md:px-8">
          <Reveal>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E6E7F5] bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#FF6A00] shadow-sm">
              <BookOpen className="h-3.5 w-3.5" />
              <span>CRUIZR Journal</span>
            </div>
            <h1 className="font-serif text-4xl font-bold text-[#111111] sm:text-5xl md:text-6xl">
              Rider Routes, Guides &amp; Playbooks
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-[#5F636E] md:text-lg">
              Curated weekend runs, offline intercom guides, group ride safety tips, and motorcycle club stories across India.
            </p>
          </Reveal>

          {/* Search bar */}
          <Reveal delay={150}>
            <div className="mx-auto mt-8 max-w-md">
              <div className="relative flex items-center">
                <Search className="absolute left-4 h-5 w-5 text-[#5F636E] pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search rides, bikes, routes..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-full border border-[#E3E5F5] bg-white py-3.5 pl-12 pr-4 text-sm text-[#111111] placeholder-[#6B7080] shadow-sm outline-none transition focus:border-[#111111]"
                />
              </div>
            </div>
          </Reveal>

          {/* Category Filter Pills */}
          {categories.length > 1 && (
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    selectedCategory === cat
                      ? "bg-[#111111] text-white"
                      : "bg-white text-[#5F636E] border border-[#E3E5F5] hover:text-[#111111]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* STARTER DRAFT OUTLINES (Explicitly marked Draft — Not Published) */}
      <section className="mx-auto max-w-7xl px-4 pb-12 md:px-8">
        <div className="rounded-[28px] bg-white p-6 sm:p-8 border border-[#E6E7F5] shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-block rounded-full bg-[#FF6A00]/12 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FF6A00]">
                Editorial Pipeline · Draft Outlines
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-[#111111] sm:text-3xl">
                Upcoming Guides (Draft Outlines)
              </h2>
            </div>
            <p className="text-xs text-[#5F636E]">
              Structured outlines ready for full articles — not published yet.
            </p>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {DRAFT_OUTLINES.map((draft) => (
              <article
                key={draft.title}
                className="rounded-2xl bg-[#F3F4FF] p-5 border border-[#E3E5F5]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#111111] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    Draft Outline
                  </span>
                  <span className="text-[11px] font-medium text-[#5F636E] truncate">
                    {draft.targetKeyword}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-xl font-bold text-[#111111]">
                  {draft.title}
                </h3>
                <ul className="mt-3 space-y-1.5 text-xs text-[#5F636E] leading-relaxed">
                  {draft.outline.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PUBLISHED ARTICLES GRID */}
      <section className="mx-auto max-w-7xl px-4 pb-20 pt-4 md:px-8 md:pb-24">
        {filteredPosts.length === 0 ? (
          <div className="py-20 text-center">
            <Compass className="mx-auto h-12 w-12 text-[#5F636E]/50" />
            <h3 className="mt-4 text-lg font-semibold text-[#111111]">No articles found</h3>
            <p className="mt-1 text-sm text-[#5F636E]">
              Try searching for something else or reset your category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
              className="mt-4 inline-flex h-11 items-center rounded-full bg-[#111111] px-6 text-xs font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 40}>
                <article className="group flex h-full flex-col justify-between rounded-[24px] border border-[#E6E7F5] bg-white p-6 shadow-card transition-transform duration-300 hover:-translate-y-0.5">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#5F636E]">
                      <span className="rounded-full bg-[#FF6A00]/12 px-2.5 py-0.5 font-semibold text-[#FF6A00]">
                        {post.category}
                      </span>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    <h2 className="mt-4 font-serif text-xl font-bold leading-snug text-[#111111] transition group-hover:text-[#FF6A00]">
                      <Link
                        to="/blog/$postSlug"
                        params={{ postSlug: post.slug }}
                        className="focus:outline-none"
                      >
                        {post.title}
                      </Link>
                    </h2>

                    {post.metaDesc && (
                      <p className="mt-3 line-clamp-3 text-sm text-[#5F636E] leading-relaxed">
                        {post.metaDesc}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E6E7F5] pt-4 text-xs text-[#5F636E]">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{post.date}</span>
                    </div>

                    <Link
                      to="/blog/$postSlug"
                      params={{ postSlug: post.slug }}
                      className="inline-flex items-center gap-1 font-semibold text-[#111111] transition group-hover:text-[#FF6A00] group-hover:translate-x-0.5"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

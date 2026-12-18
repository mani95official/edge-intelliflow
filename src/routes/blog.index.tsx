import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { blogArticles as articles } from "@/lib/blog-data";

const SITE_URL = "https://edgeintellitech.com";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Engineering Blog & Insights — EdgeintelliTech" },
      {
        name: "description",
        content:
          "Engineering insights on Next.js, Node.js, Python, AI Model Development, Edge AI, and Smart IoT architectures.",
      },
      { property: "og:title", content: "Engineering Blog & Insights — EdgeintelliTech" },
      {
        property: "og:description",
        content: "Actionable strategy and technical guides for product directors and engineering leads.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL + "/blog" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Engineering Blog & Insights — EdgeintelliTech" },
      {
        name: "twitter:description",
        content: "Engineering insights on Edge AI, software platforms, and industrial IoT architectures.",
      },
    ],
    links: [{ rel: "canonical", href: SITE_URL + "/blog" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "EdgeintelliTech Engineering Blog & Insights",
          url: SITE_URL + "/blog",
          publisher: { "@type": "Organization", name: "EdgeintelliTech", url: SITE_URL },
          blogPost: articles.map((a) => ({
            "@type": "BlogPosting",
            headline: a.title,
            description: a.summary,
            url: `${SITE_URL}/blog/${a.slug}`,
          })),
        }),
      },
    ],
  }),
  component: BlogIndexPage,
});

const categories = ["All", "Edge AI", "AIoT", "Healthcare", "Industrial"];

function BlogIndexPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredArticles =
    activeCategory === "All" ? articles : articles.filter((a) => a.category === activeCategory);

  return (
    <div className="bg-background text-foreground">
      {/* Centered Hero */}
      <section className="pt-12 pb-8 md:pt-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-card px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-brand shadow-sm">
              § Strategy &amp; Insights
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
              Engineering <span className="text-brand">Insights</span> &amp; Guides.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">
              Architectural blueprints, technical breakdowns, and practical insights for teams building scalable software, AI, and connected IoT systems.
            </p>
          </div>

          {/* Pill Category Filter */}
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-5 py-2 text-xs font-medium cursor-pointer ${
                  activeCategory === cat
                    ? "bg-foreground text-background shadow-sm"
                    : "bg-card text-muted-foreground shadow-sm hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Articles Grid */}
      <section className="py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((art) => {
              const Icon = art.icon;
              return (
                <Link
                  key={art.slug}
                  to="/blog/$slug"
                  params={{ slug: art.slug }}
                  className="flex flex-col justify-between rounded-3xl bg-card p-7 shadow-sm hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
                      <span className="rounded-full bg-brand-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand">
                        {art.category}
                      </span>
                      <span>{art.readTime}</span>
                    </div>

                    <h2 className="mt-5 text-xl font-semibold leading-snug tracking-tight text-foreground">
                      {art.title}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{art.summary}</p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-5">
                    <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                      <Icon className="size-4 text-brand" />
                      <span>{art.date}</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-background px-3.5 py-1.5 text-xs font-medium text-foreground">
                      Read <ArrowUpRight className="size-3.5 text-brand" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Rounded Dark CTA */}
      <section className="pt-6 pb-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-[28px] bg-foreground p-8 text-background md:flex-row md:items-center md:p-14">
            <div>
              <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-5xl">
                Have a software, AI, or IoT project in mind?
              </h2>
              <p className="mt-3 max-w-xl text-sm text-background/70 md:text-base">
                Speak with our engineering team to turn your architecture into a production-ready product.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-card px-7 py-4 text-sm font-medium text-foreground hover:bg-brand hover:text-white"
            >
              Get started <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

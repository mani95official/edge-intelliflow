import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Clock, Calendar, ShieldCheck, Mail, ArrowUpRight } from "lucide-react";
import { blogPosts } from "@/lib/blog-data";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const data = blogPosts[params.slug];
    if (!data) {
      throw notFound();
    }
    return data;
  },
  head: ({ loaderData }) => {
    const SITE_URL = "https://edgeintellitech.com";
    if (!loaderData) {
      return {
        meta: [
          { title: "Insights & Articles — EdgeintelliTech" },
          { name: "description", content: "Technical deep-dives, industry perspectives, and engineering guides." },
        ],
      };
    }
    return {
      meta: [
        { title: `${loaderData.title} — EdgeintelliTech Insights` },
        { name: "description", content: loaderData.subtitle },
        { property: "og:title", content: `${loaderData.title} — EdgeintelliTech Insights` },
        { property: "og:description", content: loaderData.subtitle },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `${SITE_URL}/blog/${loaderData.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: `${loaderData.title} — EdgeintelliTech Insights` },
        { name: "twitter:description", content: loaderData.subtitle },
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}/blog/${loaderData.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": loaderData.title,
            "description": loaderData.summary,
            "datePublished": "2026-06-13T00:00:00Z",
            "author": {
              "@type": "Person",
              "name": loaderData.author
            },
            "publisher": {
              "@type": "Organization",
              "name": "EdgeintelliTech",
              "logo": {
                "@type": "ImageObject",
                "url": `${SITE_URL}/favicon.svg`
              }
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": `${SITE_URL}/blog/${loaderData.slug}`
            }
          }),
        },
      ],
    };
  },
  component: BlogPostComponent,
});

function BlogPostComponent() {
  const article = Route.useLoaderData();

  return (
    <div className="min-h-screen bg-background">
      {/* Main Blog Post Content Area */}
      <article className="mx-auto max-w-4xl px-5 py-10 md:py-16 md:px-8">
        <div className="mb-8 flex items-center justify-between">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-xs font-medium text-foreground shadow-sm hover:bg-foreground hover:text-background"
          >
            <ArrowLeft className="size-3.5" />
            Back to blog
          </Link>
          <span className="rounded-full bg-card px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-muted-foreground shadow-sm">
            {article.category}
          </span>
        </div>

        <div className="rounded-3xl bg-card p-7 shadow-sm md:p-12">
          {/* Post Metadata Headers */}
          <header className="space-y-5">
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground font-mono">
              <span className="rounded-full bg-brand-soft px-3 py-1 font-semibold uppercase tracking-wider text-brand">
                {article.category}
              </span>
              <div className="flex items-center gap-1.5">
                <Calendar className="size-3.5" />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="size-3.5" />
                <span>{article.readTime}</span>
              </div>
            </div>

            <h1 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl text-foreground">
              {article.title}
            </h1>

            <p className="text-base md:text-lg text-muted-foreground leading-relaxed border-l-2 border-brand pl-4 py-1">
              {article.subtitle}
            </p>

            <div className="flex items-center gap-3 pt-2 border-b border-border pb-6">
              <div className="size-9 rounded-full bg-brand-soft flex items-center justify-center font-mono text-xs font-semibold text-brand">
                ET
              </div>
              <div className="text-xs">
                <div className="font-semibold text-foreground">{article.author}</div>
                <div className="text-muted-foreground">EdgeintelliTech Engineering</div>
              </div>
            </div>
          </header>

          {/* Dynamic content paragraphs */}
          <div className="mt-8 space-y-6 text-base text-muted-foreground leading-relaxed">
            {article.content.map((p, idx) => (
              <p key={idx} dangerouslySetInnerHTML={{ __html: p }} />
            ))}
          </div>
        </div>

        {/* High-Intent Conversion CTA Card */}
        <section className="mt-10 rounded-[28px] bg-foreground text-background p-8 md:p-10 space-y-5 shadow-sm">
          <div className="flex items-center gap-2 text-[#60A5FA] font-mono text-xs uppercase tracking-widest">
            <ShieldCheck className="size-5" />
            <span>EdgeintelliTech Engineering</span>
          </div>

          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl leading-tight text-white">
            {article.ctaTitle}
          </h2>

          <p className="text-sm md:text-base text-background/80 leading-relaxed">
            {article.ctaText}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <Link
              to={article.ctaLink}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-card text-foreground font-medium text-sm px-6 py-3.5 hover:bg-brand hover:text-white"
            >
              {article.ctaButtonText}
              <ArrowUpRight className="size-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 border border-background/20 text-background hover:bg-background/10 font-semibold text-sm px-6 py-4"
            >
              <Mail className="size-4" />
              Inquire via Hello@edgeintellitech.com
            </Link>
          </div>
        </section>

      </article>
    </div>
  );
}

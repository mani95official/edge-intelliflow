import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { services } from "@/lib/services-data";

const SITE_URL = "https://edgeintellitech.com";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services — Software, Rapid Delivery, AI & IoT | EdgeintelliTech" },
      { name: "description", content: "Enterprise Software Services, Rapid Software Development, AI Model Development, IoT Development, and Smart Device Development for Home, Industry, and Agriculture." },
      { property: "og:title", content: "Services — EdgeintelliTech" },
      { property: "og:description", content: "Next.js, Node.js, Python, AI Model Development, and Smart IoT Device Engineering." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL + "/services" },
      { property: "og:image", content: SITE_URL + "/images/service-software-rapid.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Services — EdgeintelliTech" },
      { name: "twitter:description", content: "Software Services, Rapid Development, AI Models & IoT Engineering." },
    ],
    links: [{ rel: "canonical", href: SITE_URL + "/services" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: services.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: s.title,
            url: `${SITE_URL}/services/${s.slug}`,
          })),
        }),
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="bg-background pt-12 pb-8 md:pt-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-card px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-brand shadow-sm">
              § Services / 01 — 05
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
              Enterprise <span className="text-brand">Software, AI &amp; IoT</span> Services.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">
              From Rapid Software Development in Next.js, Node.js, and Python to custom AI models and Smart Device Engineering for Home, Industry, and Agriculture.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-10 md:py-14">
        <div className="mx-auto max-w-7xl space-y-8 px-5 md:px-8">
          {services.map((s) => (
            <div key={s.slug} id={s.slug} className="scroll-mt-24 rounded-3xl bg-card p-6 shadow-sm md:p-10">
              <div className="grid gap-10 md:grid-cols-12">
                <div className="md:col-span-5">
                  <Link
                    to={`/services/${s.slug}` as any}
                    className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3.5 py-1 font-mono text-xs font-semibold text-brand"
                  >
                    {s.number} →
                  </Link>
                  <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
                    <Link to={`/services/${s.slug}` as any} className="hover:text-brand">
                      {s.title}
                    </Link>
                  </h2>
                  <p className="mt-2 font-display italic text-muted-foreground md:text-base">{s.tagline}</p>
                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">{s.description}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      to={`/services/${s.slug}` as any}
                      className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background hover:bg-brand"
                    >
                      View details <ArrowUpRight className="size-4" />
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-full bg-background px-5 py-2.5 text-sm font-medium text-foreground hover:bg-foreground hover:text-background"
                    >
                      Discuss this service
                    </Link>
                  </div>
                </div>
                <div className="md:col-span-7 space-y-6">
                  <div className="overflow-hidden rounded-2xl bg-background">
                    <img
                      src={s.image}
                      alt={s.imageAlt}
                      className="aspect-[16/9] w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <Link to={`/services/${s.slug}` as any} className="block">
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {s.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 rounded-2xl bg-background p-4">
                          <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Link>
                </div>
              </div>
            </div>
          ))}

          {/* Managed cPanel & VPS Hosting Service Callout */}
          <div className="scroll-mt-24 rounded-3xl border border-brand-tint bg-white p-6 shadow-sm md:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3.5 py-1 font-mono text-xs font-semibold text-brand">
                  HOSTING · PER YEAR
                </span>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                  Managed cPanel &amp; VPS Server Hosting
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                  All EdgeintelliTech software platforms are one-time purchases with lifetime access — never SaaS-billed. When you need reliable infrastructure, we provide managed <strong className="text-foreground">cPanel</strong> and <strong className="text-foreground">VPS Hosting (Per Year)</strong> with full data privacy, SSL security, and optional minimal fixed-cost AMC for new feature updates.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  to={"/hosting" as any}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1E3A8A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2563EB]"
                >
                  Explore Hosting Plans <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background pt-6 pb-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-[28px] bg-foreground p-8 text-background md:flex-row md:items-center md:p-14">
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-5xl">
              Not sure which fits? <span className="text-brand-tint">Tell us the problem.</span>
            </h2>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-card px-7 py-4 text-sm font-medium text-foreground hover:bg-brand hover:text-white"
            >
              Talk to engineering <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

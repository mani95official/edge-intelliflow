import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { products, type Product } from "@/lib/products-data";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { SelfHostedOwnership } from "@/components/self-hosted-ownership";

const SITE_URL = "https://edgeintellitech.com";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData, params }) => {
    const p = loaderData?.product;
    const title = p ? `${p.title} — EdgeintelliTech` : "Product — EdgeintelliTech";
    const description = p ? `${p.tagline}. ${p.overview}` : "Product specification.";
    const url = `${SITE_URL}/products/${params.slug}`;
    const image = p ? `${SITE_URL}${p.image}` : `${SITE_URL}/images/hero-enterprise.jpg`;

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { property: "og:url", content: url },
        { property: "og:image", content: image },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: p
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": p.category === "software" ? "SoftwareApplication" : "Product",
                name: p.title,
                description: p.overview,
                image,
                applicationCategory: p.category === "software" ? "BusinessApplication" : undefined,
                operatingSystem: p.category === "software" ? "Web" : undefined,
                brand: { "@type": "Brand", name: "EdgeintelliTech" },
                manufacturer: { "@type": "Organization", name: "EdgeintelliTech", url: SITE_URL },
                url,
              }),
            },
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
                  { "@type": "ListItem", position: 2, name: "Products", item: SITE_URL + "/products" },
                  { "@type": "ListItem", position: 3, name: p.title, item: url },
                ],
              }),
            },
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: p.faqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.q,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: faq.a,
                  },
                })),
              }),
            },
          ]
        : [],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-5 py-32 text-center">
      <h1 className="text-4xl font-semibold">Product not found</h1>
      <Link to={"/products" as any} className="mt-6 inline-block text-brand underline">
        Back to all products
      </Link>
    </div>
  ),
  component: ProductDetail,
});

function ProductDetail() {
  const { product: p } = Route.useLoaderData() as { product: Product };

  return (
    <>
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-5 pt-14 pb-16 md:px-8 md:pt-20">
          <Link
            to={"/products" as any}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" /> All products
          </Link>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="font-mono text-xs uppercase tracking-widest text-brand">
                {p.number} — {p.categoryLabel}
              </div>
              <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                {p.title}
              </h1>
              <p className="mt-2 text-lg font-medium text-brand">{p.tagline}</p>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground">{p.overview}</p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">{p.extendedOverview}</p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-foreground px-6 py-3.5 text-sm font-medium text-background hover:bg-brand"
                >
                  Request Demo &amp; Pricing <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="overflow-hidden rounded-2xl border border-border/80 bg-secondary shadow-md">
                <img
                  src={p.image}
                  alt={p.imageAlt}
                  className="aspect-[16/10] w-full object-cover"
                  loading="eager"
                />
              </div>
              <div className="rounded-2xl border border-border/80 p-6 shadow-sm">
                <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                  Target Industries
                </div>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {p.industries.map((ind) => (
                    <li key={ind} className="rounded-full border border-brand-tint bg-brand-soft px-3 py-1 text-xs text-brand">
                      {ind}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Visuals (3 Images with Info) */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
            <span className="text-brand">§</span> Feature Walkthrough
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            Inside {p.shortTitle}
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {p.featureGallery.map((item, idx) => (
              <div
                key={item.title}
                className="flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-background shadow-sm"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-border/60 bg-secondary">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="inline-block w-fit rounded-full bg-brand-soft px-2.5 py-0.5 font-mono text-xs font-semibold text-brand">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Modules & Features */}
      <section className="border-b border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
            <span className="text-brand">§</span> Key Modules &amp; Capabilities
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            What {p.shortTitle} Delivers
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {p.features.map((f, idx) => (
              <div key={f.title} className="rounded-2xl border border-border/80 bg-background p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-brand font-semibold">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <Check className="size-4 text-brand" />
                </div>
                <h3 className="mt-3 text-lg font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.description}</p>
              </div>
            ))}
          </div>

          {p.applications && p.applications.length > 0 && (
            <div className="mt-12 border border-border bg-background p-6 md:p-8">
              <h3 className="text-lg font-semibold text-foreground">Applications &amp; Use Cases</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {p.applications.map((app) => (
                  <li key={app} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="size-4 shrink-0 text-brand mt-0.5" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-10 rounded-2xl border border-brand-tint bg-brand-soft p-6 md:p-8">
            <div className="text-xs font-mono uppercase tracking-widest text-brand">Business Value</div>
            <p className="mt-2 text-base font-medium leading-relaxed text-foreground">{p.businessValue}</p>
          </div>
        </div>
      </section>

      {/* Self-Hosted Lifetime Ownership */}
      <SelfHostedOwnership compact />

      {/* FAQs */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-4xl px-5 py-16 md:px-8 md:py-24">
          <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
            <span className="text-brand">§</span> Frequently Asked Questions
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
            {p.shortTitle} — Common Questions
          </h2>
          <Accordion type="single" collapsible className="mt-8 border-t border-border">
            {p.faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger className="text-left text-base font-medium">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-foreground text-background">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-16 md:flex-row md:items-center md:px-8">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight md:text-4xl">
              Interested in {p.shortTitle}?
            </h2>
            <p className="mt-2 text-sm text-background/70">
              Schedule a live walkthrough or discuss custom deployment with our engineering team.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3.5 text-sm font-medium text-white hover:bg-background hover:text-foreground"
          >
            Request Consultation <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

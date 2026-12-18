import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { softwareProducts, iotProducts, products } from "@/lib/products-data";
import { SelfHostedOwnership } from "@/components/self-hosted-ownership";

const SITE_URL = "https://edgeintellitech.com";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products — Software & Smart IoT Solutions | EdgeintelliTech" },
      {
        name: "description",
        content:
          "Explore EdgeintelliTech's enterprise software and IoT product portfolio: DMC360deg Software, Real Estate 3D Plot & CRM, Virtual Material Studio, JalTrack Smart Water Management, Solar Agriculture IoT, and Custom IoT Prototypes.",
      },
      {
        name: "keywords",
        content:
          "DMC360deg Software, Real Estate 3D Plot and CRM, Virtual Material Studio, JalTrack, Solar Agriculture IoT, IoT Prototype Development, Travel ERP, 3D Property Visualization",
      },
      { property: "og:title", content: "Software & IoT Product Portfolio — EdgeintelliTech" },
      {
        property: "og:description",
        content:
          "Industry-specific enterprise software platforms and smart connected IoT solutions.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL + "/products" },
      { property: "og:image", content: SITE_URL + "/images/product-dmc360.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Software & IoT Product Portfolio — EdgeintelliTech" },
      {
        name: "twitter:description",
        content:
          "DMC360deg, Real Estate 3D Plot & CRM, Virtual Material Studio, JalTrack, and Solar Agriculture IoT.",
      },
    ],
    links: [{ rel: "canonical", href: SITE_URL + "/products" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "EdgeintelliTech Software and IoT Products",
          itemListElement: products.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.title,
            url: `${SITE_URL}/products/${p.slug}`,
          })),
        }),
      },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-background pt-12 pb-8 md:pt-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-card px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-brand shadow-sm">
              § Product Portfolio
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
              Enterprise <span className="text-brand">Software</span> &amp; Connected <span className="text-brand">IoT</span> Products.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">
              One-time purchase, self-hosted enterprise software with lifetime access — zero SaaS billing — alongside smart IoT hardware engineered for full data privacy and measurable ROI.
            </p>
          </div>
        </div>
      </section>

      <SelfHostedOwnership compact />

      {/* Software Products */}
      <section className="bg-background py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-8">
            <span className="inline-block rounded-full bg-card px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-brand shadow-sm">
              01 — Software Products
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              Enterprise Web &amp; 3D Visualisation Platforms
            </h2>
          </div>

          <div className="space-y-8">
            {softwareProducts.map((p) => (
              <article
                key={p.slug}
                className="grid gap-8 rounded-3xl bg-card p-6 shadow-sm md:grid-cols-12 md:p-8"
              >
                <div className="md:col-span-5 space-y-3">
                  <div className="overflow-hidden rounded-2xl bg-background">
                    <img
                      src={p.image}
                      alt={p.imageAlt}
                      className="aspect-[16/10] w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {p.featureGallery.map((fg) => (
                      <div key={fg.title} className="overflow-hidden rounded-xl bg-background">
                        <img
                          src={fg.image}
                          alt={fg.imageAlt}
                          className="aspect-[16/10] w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="md:col-span-7 flex flex-col">
                  <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground">
                    <span className="rounded-full bg-brand-soft px-3 py-0.5 text-brand font-semibold">
                      {p.number}
                    </span>
                    <span>{p.subtitle}</span>
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">{p.title}</h3>
                  <p className="mt-1 text-sm font-medium text-brand">{p.tagline}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.overview}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.extendedOverview}</p>

                  <div className="mt-6 grid gap-2 sm:grid-cols-2">
                    {p.features.slice(0, 6).map((f) => (
                      <div key={f.title} className="flex items-start gap-2 text-xs text-foreground">
                        <Check className="size-3.5 shrink-0 text-brand mt-0.5" />
                        <span>{f.title}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      to={`/products/${p.slug}` as any}
                      className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background hover:bg-brand"
                    >
                      View Full Features <ArrowUpRight className="size-4" />
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-full bg-background px-5 py-2.5 text-sm font-medium text-foreground hover:bg-foreground hover:text-background"
                    >
                      Request Product Demo
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* IoT Products */}
      <section className="bg-background py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-8">
            <span className="inline-block rounded-full bg-card px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-brand shadow-sm">
              02 — IoT &amp; Smart Device Portfolio
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              Smart Connected Solutions &amp; Custom IoT Engineering
            </h2>
          </div>

          <div className="space-y-8">
            {iotProducts.map((p) => (
              <article
                key={p.slug}
                className="grid gap-8 rounded-3xl bg-card p-6 shadow-sm md:grid-cols-12 md:p-8"
              >
                <div className="md:col-span-5 space-y-3">
                  <div className="overflow-hidden rounded-2xl bg-background">
                    <img
                      src={p.image}
                      alt={p.imageAlt}
                      className="aspect-[16/10] w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {p.featureGallery.map((fg) => (
                      <div key={fg.title} className="overflow-hidden rounded-xl bg-background">
                        <img
                          src={fg.image}
                          alt={fg.imageAlt}
                          className="aspect-[16/10] w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="md:col-span-7 flex flex-col">
                  <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground">
                    <span className="rounded-full bg-brand-soft px-3 py-0.5 text-brand font-semibold">
                      {p.number}
                    </span>
                    <span>{p.subtitle}</span>
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">{p.title}</h3>
                  <p className="mt-1 text-sm font-medium text-brand">{p.tagline}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.overview}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.extendedOverview}</p>

                  <div className="mt-6 grid gap-2 sm:grid-cols-2">
                    {p.features.slice(0, 6).map((f) => (
                      <div key={f.title} className="flex items-start gap-2 text-xs text-foreground">
                        <Check className="size-3.5 shrink-0 text-brand mt-0.5" />
                        <span>{f.title}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      to={`/products/${p.slug}` as any}
                      className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background hover:bg-brand"
                    >
                      View Technical Details <ArrowUpRight className="size-4" />
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-full bg-background px-5 py-2.5 text-sm font-medium text-foreground hover:bg-foreground hover:text-background"
                    >
                      Enquire Now
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

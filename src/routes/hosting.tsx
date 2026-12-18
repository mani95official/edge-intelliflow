import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Check,
  Server,
  HardDrive,
  ShieldCheck,
  Lock,
  RefreshCw,
  ChevronsRight,
} from "lucide-react";
import { SelfHostedOwnership } from "@/components/self-hosted-ownership";

const SITE_URL = "https://edgeintellitech.com";

export const Route = createFileRoute("/hosting")({
  head: () => ({
    meta: [
      {
        title: "Server & Hosting Services (cPanel & VPS Per Year) | EdgeintelliTech",
      },
      {
        name: "description",
        content:
          "Managed annual cPanel and VPS server hosting (Per Year) for self-hosted enterprise software. Full data privacy, SSL security, automated backups, and minimal fixed-cost AMC for new feature implementations.",
      },
      {
        name: "keywords",
        content:
          "cPanel hosting per year, VPS server hosting per year, self-hosted software hosting, enterprise VPS hosting India, AMC annual maintenance contract software",
      },
      {
        property: "og:title",
        content: "Managed cPanel & VPS Server Hosting (Per Year) — EdgeintelliTech",
      },
      {
        property: "og:description",
        content:
          "Dedicated annual cPanel and VPS server infrastructure for your one-time purchase, self-hosted software platforms.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL + "/hosting" },
    ],
    links: [{ rel: "canonical", href: SITE_URL + "/hosting" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Managed cPanel & VPS Hosting Service (Per Year)",
          provider: {
            "@type": "Organization",
            name: "EdgeintelliTech",
            url: SITE_URL,
          },
          description:
            "Annual cPanel and VPS server hosting for self-hosted enterprise software with full data privacy, SSL security, and optional fixed-cost AMC for feature updates.",
          serviceType: "Managed Web & VPS Hosting",
          areaServed: "Global",
        }),
      },
    ],
  }),
  component: HostingPage,
});

const hostingPlans = [
  {
    badge: "Annual Plan · Per Year",
    name: "Managed cPanel Hosting",
    billing: "Billed Per Year",
    icon: HardDrive,
    summary:
      "Ideal for business websites, lightweight portals, and standard self-hosted web deployments requiring straightforward annual management.",
    highlighted: false,
    features: [
      "Full cPanel control panel & domain DNS setup",
      "Free SSL certificates & HTTPS enforcement",
      "Isolated database & private file storage",
      "Automated weekly/daily off-site backups",
      "Business email accounts & webmail access",
      "99.9% uptime monitoring & security patching",
    ],
  },
  {
    badge: "Recommended · Per Year",
    name: "Managed VPS Hosting",
    billing: "Billed Per Year",
    icon: Server,
    summary:
      "Engineered for high-traffic self-hosted enterprise platforms — DMC360deg, Real Estate 3D Plot & CRM, Virtual Material Studio, POS Multi-Store, and IoT backends.",
    highlighted: true,
    features: [
      "Allocated vCPU, NVMe SSD storage & guaranteed RAM",
      "Full isolated environment for Next.js, Node.js & Python",
      "Strict data privacy — isolated cloud VPS deployment",
      "Firewall hardening, DDoS protection & SSL setup",
      "Automated daily snapshots & zero-downtime restarts",
      "Pre-configured for PostgreSQL, Redis & IoT MQTT brokers",
    ],
  },
];

function HostingPage() {
  return (
    <>
      {/* White Executive Hero */}
      <section className="border-b border-border bg-white text-[#0F172A]">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-tint bg-brand-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#1E3A8A]">
              <span>●</span> Server &amp; Hosting Services (Per Year)
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-[#0F172A] md:text-6xl">
              Managed <span className="text-[#2563EB]">cPanel &amp; VPS</span> Hosting for Self-Hosted Software.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#475569] md:text-lg">
              You own your software with a one-time purchase and lifetime access. We provision and manage enterprise <strong className="text-[#0F172A]">cPanel</strong> and <strong className="text-[#0F172A]">VPS Hosting</strong> powered by trusted cloud infrastructure, billed transparently <strong className="text-[#0F172A]">per year</strong>.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2563EB]"
              >
                <span>Request Server Quote</span>
                <ChevronsRight className="size-4" />
              </Link>
              <Link
                to={"/products" as any}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] hover:border-[#1E3A8A]"
              >
                View Lifetime Software Products <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* cPanel & VPS Annual Plans */}
      <section className="bg-background py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#1E3A8A]">
              ✻ Annual Infrastructure Plans
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] md:text-5xl">
              Choose cPanel or VPS — Billed Per Year
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              Predictable annual server pricing with full root isolation, SSL security, and complete data privacy.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {hostingPlans.map((plan) => {
              const Icon = plan.icon;
              return (
                <div
                  key={plan.name}
                  className={`flex flex-col justify-between rounded-3xl p-8 shadow-sm ${
                    plan.highlighted
                      ? "bg-[#0F172A] text-white"
                      : "border border-border bg-white text-[#0F172A]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-mono font-semibold ${
                          plan.highlighted
                            ? "bg-[#2563EB] text-white"
                            : "bg-brand-soft text-[#1E3A8A]"
                        }`}
                      >
                        {plan.badge}
                      </span>
                      <span
                        className={`flex size-11 items-center justify-center rounded-2xl ${
                          plan.highlighted
                            ? "bg-white/10 text-[#60A5FA]"
                            : "bg-brand-soft text-[#1E3A8A]"
                        }`}
                      >
                        <Icon className="size-5" />
                      </span>
                    </div>

                    <h3 className="mt-6 text-2xl font-semibold tracking-tight md:text-3xl">
                      {plan.name}
                    </h3>
                    <div
                      className={`mt-1 text-xs font-mono uppercase tracking-wider ${
                        plan.highlighted ? "text-[#60A5FA]" : "text-[#1E3A8A]"
                      }`}
                    >
                      {plan.billing}
                    </div>
                    <p
                      className={`mt-4 text-sm leading-relaxed ${
                        plan.highlighted ? "text-white/80" : "text-muted-foreground"
                      }`}
                    >
                      {plan.summary}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm">
                          <Check
                            className={`mt-0.5 size-4 shrink-0 ${
                              plan.highlighted ? "text-[#60A5FA]" : "text-[#1E3A8A]"
                            }`}
                          />
                          <span className={plan.highlighted ? "text-white/90" : "text-[#0F172A]"}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6 border-t border-current/10">
                    <Link
                      to="/contact"
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold ${
                        plan.highlighted
                          ? "bg-[#2563EB] text-white hover:bg-white hover:text-[#0F172A]"
                          : "bg-[#0F172A] text-white hover:bg-[#2563EB]"
                      }`}
                    >
                      Book {plan.name} <ArrowUpRight className="size-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AMC & Security Highlights */}
      <section className="border-y border-border bg-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-border bg-background p-7">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-soft text-[#1E3A8A]">
                <ShieldCheck className="size-5" />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-[#0F172A]">Secure Your Data</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                Encrypted transport, isolated server instances, role-based access, and automated daily backups protect every transaction and record.
              </p>
            </div>

            <div className="rounded-3xl border border-border bg-background p-7">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-soft text-[#1E3A8A]">
                <Lock className="size-5" />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-[#0F172A]">100% Data Privacy</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                Unlike multi-tenant SaaS vendors, your database lives exclusively in your isolated hosting environment — giving you full sovereignty and compliance control.
              </p>
            </div>

            <div className="rounded-3xl border border-border bg-[#2563EB] p-7 text-white">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-white/15 text-white">
                <RefreshCw className="size-5" />
              </span>
              <h3 className="mt-5 text-xl font-semibold">
                AMC for New Feature Updates
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                Optional Annual Maintenance Contract (AMC) at a minimal fixed cost keeps your self-hosted platform updated with upcoming new feature implementations and priority support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Pillar Self-Hosted Ownership */}
      <SelfHostedOwnership />
    </>
  );
}

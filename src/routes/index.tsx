import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Check,
  Code2,
  Cpu,
  Brain,
  Radio,
  Home,
  Factory,
  Sprout,
  Zap,
  Phone,
  ChevronsRight,
  Briefcase,
  TrendingUp,
  Layers,
} from "lucide-react";
import { services } from "@/lib/services-data";
import { softwareProducts, iotProducts } from "@/lib/products-data";
import { ClientsSlider } from "@/components/clients-slider";
import { SelfHostedOwnership } from "@/components/self-hosted-ownership";

const SITE_URL = "https://edgeintellitech.com";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "EdgeintelliTech — Software Engineering, AI Model Development & Smart IoT Solutions",
      },
      {
        name: "description",
        content:
          "Established technology partner for Next.js, Node.js, Python, Rapid Software Development, AI Model Development, and Smart IoT Device Development for Home, Industry, and Agriculture. Creators of DMC360deg, Real Estate 3D Plot & CRM, Virtual Material Studio, POS Multi-Store, and JalTrack.",
      },
      {
        name: "keywords",
        content:
          "Next.js development, Node.js backend, Python AI model development, Rapid Software Development, IoT development, Smart Device Development, Home Industry Agriculture IoT, DMC360deg Software, Real Estate 3D Plot and CRM, Virtual Material Studio, POS Multi-Store, JalTrack, Solar Agriculture IoT",
      },
      {
        property: "og:title",
        content: "EdgeintelliTech — Enterprise Software, AI & Smart IoT Engineering",
      },
      {
        property: "og:description",
        content:
          "Full-stack software services, rapid MVP delivery, AI model engineering, and ready-to-deploy Software & IoT products.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL + "/" },
      { property: "og:image", content: SITE_URL + "/images/hero-enterprise.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "EdgeintelliTech — Enterprise Software, AI & Smart IoT Engineering",
      },
      {
        name: "twitter:description",
        content:
          "Next.js, Node.js, Python, AI Model Development, IoT Development, and Enterprise Software Products.",
      },
      { name: "twitter:image", content: SITE_URL + "/images/hero-enterprise.jpg" },
    ],
    links: [{ rel: "canonical", href: SITE_URL + "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "EdgeintelliTech",
          url: SITE_URL,
          logo: SITE_URL + "/favicon.svg",
          description:
            "Enterprise software engineering, rapid software development, AI model development, and smart IoT device development for home, industry, and agriculture.",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Ramanys Mayuri, Saravanampatti",
            addressLocality: "Coimbatore",
            addressRegion: "Tamil Nadu",
            postalCode: "641035",
            addressCountry: "IN",
          },
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+91-87546-33465",
            email: "hello@edgeintellitech.com",
            contactType: "sales",
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "EdgeintelliTech",
          url: SITE_URL,
        }),
      },
    ],
  }),
  component: HomePage,
});

const technologies = [
  {
    name: "Next.js",
    category: "Web & SEO Architecture",
    desc: "Server-rendered enterprise web applications, self-hosted portals, and high-converting SEO platforms.",
    icon: Code2,
  },
  {
    name: "Node.js",
    category: "Scalable APIs & Real-Time",
    desc: "High-concurrency backend services, multi-tenant APIs, WebSockets, and IoT cloud integrations.",
    icon: Zap,
  },
  {
    name: "Python",
    category: "Data & Automation Core",
    desc: "Data engineering, FastAPI microservices, computer vision pipelines, and enterprise automation.",
    icon: Code2,
  },
  {
    name: "AI Model Development",
    category: "Machine Learning & Edge AI",
    desc: "Custom predictive models, anomaly detection, computer vision, and on-device TinyML inference.",
    icon: Brain,
  },
  {
    name: "IoT Development",
    category: "Hardware, Firmware & Cloud",
    desc: "Custom PCB design, ESP32/STM32 firmware, LoRa/MQTT telemetry, and end-to-end PoC engineering.",
    icon: Radio,
  },
  {
    name: "Smart Device Development",
    category: "Home · Industry · Agriculture",
    desc: "Connected automation systems engineered for smart homes, industrial plants, and solar-powered farms.",
    icon: Cpu,
  },
];

const featuredArticles = [
  {
    slug: "enterprise-aiot-architecture",
    title: "Architectural Blueprints for Enterprise AIoT",
    category: "AIoT",
    date: "June 08, 2026",
    summary:
      "How to design scalable, secure, and resilient Artificial Intelligence of Things systems with real-time telemetry and operations dashboards.",
  },
  {
    slug: "tinyml-hardware-selection-guide",
    title: "Choosing the Right Hardware for TinyML: ESP32 vs. STM32 vs. Nordic nRF52",
    category: "Edge AI",
    date: "June 13, 2026",
    summary:
      "A technical breakdown of microcontroller choices for commercial IoT and Edge AI products from prototype to production.",
  },
  {
    slug: "industrial-aiot-predictive-maintenance",
    title: "Stopping Catastrophic Downtime: The ROI of Industrial AIoT",
    category: "Industrial",
    date: "May 28, 2026",
    summary:
      "How industrial operations teams use connected sensors and anomaly detection to predict failures before equipment downtime occurs.",
  },
];

const serviceCardIcons = [Briefcase, TrendingUp, Layers];

function HomePage() {
  const topThreeServices = services.slice(0, 3);
  const remainingServices = services.slice(3);

  return (
    <>
      {/* WHITE EXECUTIVE HERO */}
      <section className="border-b border-border bg-white text-[#0F172A]">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-tint bg-brand-soft px-4 py-1.5 text-xs font-semibold text-[#1E3A8A]">
                <span>●</span> Next.js · Node.js · Python · AI &amp; Smart IoT
              </div>
              <h1 className="mt-6 text-4xl font-bold uppercase leading-[1.06] tracking-tight text-[#0F172A] md:text-5xl lg:text-6xl">
                Next — Gen Top Notch{" "}
                <span className="text-[#2563EB]">Software &amp; IoT</span> Solutions
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#475569] md:text-base">
                EdgeintelliTech delivers Rapid Software Development, custom AI Model Engineering, and connected Smart Device Platforms for Home, Industry, and Agriculture — alongside one-time purchase, self-hosted Enterprise Software with lifetime access and Smart IoT products.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  to={"/products" as any}
                  className="inline-flex items-center gap-3 rounded-full border border-[#0F172A] bg-[#0F172A] py-1.5 pl-5 pr-1.5 text-sm font-medium text-white hover:bg-[#2563EB] hover:border-[#2563EB]"
                >
                  <span>Explore Products</span>
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#2563EB] text-white">
                    <ChevronsRight className="size-4" />
                  </span>
                </Link>

                <a href="tel:+918754633465" className="inline-flex items-center gap-3 group">
                  <span className="flex size-11 items-center justify-center rounded-full border border-brand-tint bg-brand-soft text-[#1E3A8A]">
                    <Phone className="size-4" />
                  </span>
                  <span className="text-left">
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
                      Call Us
                    </span>
                    <span className="block text-sm font-semibold text-[#0F172A] group-hover:text-[#2563EB]">
                      +91 87546 33465
                    </span>
                  </span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-border bg-secondary shadow-xl">
                <img
                  src="/images/hero-enterprise.jpg"
                  alt="EdgeintelliTech enterprise software engineering, AI systems, and IoT hardware laboratory"
                  className="aspect-[16/10] w-full object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR CLIENTS SLIDER */}
      <ClientsSlider />

      {/* SERVICES SECTION (WHITE / LIME / DEEP FOREST 3-CARD LAYOUT) */}
      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-end gap-6 md:grid-cols-12">
            <div className="md:col-span-7">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#1E3A8A]">
                ✻ Our Services
              </div>
              <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl">
                Essential capabilities for modern business success
              </h2>
            </div>
            <div className="md:col-span-5 flex flex-col items-start md:items-end gap-4">
              <p className="text-sm leading-relaxed text-muted-foreground md:text-right">
                Integrated Software Services, Rapid MVP Delivery, AI Model Engineering, and Smart IoT Development built for measurable enterprise growth.
              </p>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#2563EB] hover:text-white"
              >
                All Services <ChevronsRight className="size-3.5" />
              </Link>
            </div>
          </div>

          {/* 3-Card Asymmetric Color Treatment matching reference */}
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {topThreeServices.map((s, idx) => {
              const Icon = serviceCardIcons[idx] ?? Briefcase;
              const isLime = idx === 1;
              const isDark = idx === 2;

              return (
                <div
                  key={s.slug}
                  className={`flex flex-col justify-between rounded-3xl p-8 shadow-sm ${
                    isLime
                      ? "bg-[#2563EB] text-white"
                      : isDark
                        ? "bg-[#0F172A] text-white"
                        : "bg-card text-foreground border border-border/60"
                  }`}
                >
                  <div>
                    <div
                      className={`flex size-12 items-center justify-center rounded-2xl ${
                        isLime
                          ? "bg-[#0F172A]/10 text-white"
                          : isDark
                            ? "bg-white/10 text-[#60A5FA]"
                            : "bg-background text-[#1E3A8A]"
                      }`}
                    >
                      <Icon className="size-6" />
                    </div>
                    <h3 className="mt-6 text-2xl font-semibold leading-snug">{s.title}</h3>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        isLime
                          ? "text-white/80"
                          : isDark
                            ? "text-white/80"
                            : "text-muted-foreground"
                      }`}
                    >
                      {s.description}
                    </p>
                  </div>

                  <div className="mt-8">
                    <Link
                      to={`/services/${s.slug}` as any}
                      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold ${
                        isLime
                          ? "bg-[#0F172A] text-white hover:bg-white hover:text-[#0F172A]"
                          : isDark
                            ? "bg-[#2563EB] text-white hover:bg-white hover:text-[#0F172A]"
                            : "bg-background text-foreground border border-border hover:bg-[#0F172A] hover:text-white"
                      }`}
                    >
                      Explore More <ChevronsRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Remaining IoT & Smart Device Services */}
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {remainingServices.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}` as any}
                className="flex flex-col justify-between rounded-3xl border border-border/60 bg-card p-8 shadow-sm hover:border-[#1E3A8A]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-brand-soft px-3 py-1 font-mono text-xs font-semibold text-[#1E3A8A]">
                      {s.number} · {s.tagline}
                    </span>
                    <ArrowUpRight className="size-4 text-[#1E3A8A]" />
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold text-foreground">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {s.items.slice(0, 4).map((item) => (
                    <span key={item} className="rounded-full bg-background px-3 py-1 text-xs text-foreground">
                      {item}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHO WE ARE / ABOUT BENTO SECTION */}
      <section className="bg-card py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Photo & Lime Stat Bento */}
            <div className="lg:col-span-6 space-y-5">
              <div className="overflow-hidden rounded-3xl bg-background">
                <img
                  src="/images/service-software-rapid.jpg"
                  alt="EdgeintelliTech software and AI engineering team"
                  className="aspect-[16/10] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="grid grid-cols-12 gap-5">
                <div className="col-span-5 flex flex-col justify-center rounded-3xl bg-[#2563EB] p-6 text-center text-white">
                  <div className="text-3xl font-bold md:text-4xl">7+</div>
                  <div className="mt-2 text-xs font-semibold leading-snug">
                    Flagship Software &amp; IoT Products
                  </div>
                </div>
                <div className="col-span-7 overflow-hidden rounded-3xl bg-background">
                  <img
                    src="/images/iot-prototype.jpg"
                    alt="EdgeintelliTech IoT hardware engineering workbench"
                    className="h-full w-full object-cover min-h-[140px]"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Right Who We Are Content */}
            <div className="lg:col-span-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#1E3A8A]">
                ✻ Who We Are
              </div>
              <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl">
                Comprehensive solution for enterprise excellence
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">
                EdgeintelliTech unites Next.js, Node.js, Python, custom AI model development, and smart IoT hardware engineering under one roof — helping businesses launch scalable software platforms and connected automation systems faster.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] py-2 pl-5 pr-2 text-sm font-semibold text-white hover:bg-[#0F172A] hover:text-white"
                >
                  <span>More About Us</span>
                  <span className="flex size-7 items-center justify-center rounded-full bg-[#0F172A] text-white">
                    <ChevronsRight className="size-4" />
                  </span>
                </Link>

                <div className="flex items-center gap-3">
                  <img
                    src="/images/team/manikandan.jpg"
                    alt="Manikandan Ramasamy"
                    className="size-11 rounded-full object-cover object-top border border-border"
                  />
                  <div>
                    <div className="text-sm font-semibold text-foreground">Manikandan Ramasamy</div>
                    <div className="text-xs text-muted-foreground">Founder &amp; CEO at EdgeintelliTech</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-background p-5">
                  <div className="text-sm font-semibold text-foreground">3 Smart IoT Sectors</div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    Smart Home (JalTrack), Industrial Automation, and Solar-Powered Agriculture IoT.
                  </p>
                </div>
                <div className="rounded-2xl bg-background p-5">
                  <div className="text-sm font-semibold text-foreground">Core Engineering Stack</div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {["Next.js", "Node.js", "Python", "AI Models", "IoT"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-card px-2.5 py-0.5 text-[11px] font-medium text-foreground border border-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE TECHNOLOGIES */}
      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-[#1E3A8A]">
                ✻ Core Technologies
              </div>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
                Modern engineering stack from cloud to device.
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">
              We combine proven web, backend, AI, and embedded technologies to build reliable commercial platforms and smart devices.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {technologies.map((tech) => {
              const Icon = tech.icon;
              return (
                <div key={tech.name} className="rounded-3xl border border-border/60 bg-card p-7 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-brand-soft px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-[#1E3A8A]">
                      {tech.category}
                    </span>
                    <div className="flex size-10 items-center justify-center rounded-full bg-background text-[#1E3A8A]">
                      <Icon className="size-5" />
                    </div>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-foreground">{tech.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tech.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Smart Device Sectors Bar */}
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="flex items-start gap-4 rounded-3xl border border-border/60 bg-card p-6 shadow-sm">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[#1E3A8A]">
                <Home className="size-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold">Smart Home Devices</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Automated water level monitoring (JalTrack), pump relays, and Home Assistant / MQTT integration.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-3xl border border-border/60 bg-card p-6 shadow-sm">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[#1E3A8A]">
                <Factory className="size-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold">Industrial Smart Systems</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Predictive maintenance, energy telemetry, environmental safety sensors, and SCADA/cloud dashboards.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-3xl border border-border/60 bg-card p-6 shadow-sm">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[#1E3A8A]">
                <Sprout className="size-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold">Agriculture Smart Devices</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Solar-powered soil moisture monitoring, weather stations, borewell tracking, and automated irrigation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOFTWARE PRODUCTS */}
      <section className="bg-card py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-[#1E3A8A]">
                ✻ Software Products
              </div>
              <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl">
                Self-hosted software built for lifetime ownership.
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm text-muted-foreground">
                No monthly SaaS billing — one-time purchase with lifetime access, full data privacy, optional annual cPanel/VPS hosting, and minimal fixed-cost AMC for new features.
              </p>
            </div>
            <Link
              to={"/products" as any}
              className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2563EB] hover:text-white"
            >
              All Products <ChevronsRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 space-y-6">
            {softwareProducts.map((p, idx) => (
              <div
                key={p.slug}
                className="grid items-center gap-8 rounded-3xl border border-border/60 bg-background p-6 md:grid-cols-12 md:p-8"
              >
                <div className={`md:col-span-6 ${idx % 2 === 1 ? "md:order-2" : ""}`}>
                  <div className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm">
                    <img
                      src={p.image}
                      alt={p.imageAlt}
                      className="aspect-[16/10] w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className={`md:col-span-6 ${idx % 2 === 1 ? "md:order-1" : ""}`}>
                  <span className="inline-block rounded-full bg-[#2563EB] px-3 py-1 text-xs font-semibold text-white">
                    {p.number} · {p.subtitle}
                  </span>
                  <h3 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">{p.title}</h3>
                  <p className="mt-1 text-sm font-medium text-[#1E3A8A]">{p.tagline}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.overview}</p>
                  <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {p.features.slice(0, 6).map((f) => (
                      <div key={f.title} className="flex items-start gap-2 text-xs text-foreground">
                        <Check className="size-3.5 shrink-0 text-[#1E3A8A] mt-0.5" />
                        <span>{f.title}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      to={`/products/${p.slug}` as any}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#2563EB] hover:text-white"
                    >
                      Explore {p.shortTitle} <ArrowUpRight className="size-4" />
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground hover:border-[#1E3A8A]"
                    >
                      Request Demo
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SELF-HOSTED LIFETIME OWNERSHIP & HOSTING PILLARS */}
      <SelfHostedOwnership />

      {/* IOT PRODUCTS */}
      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-[#1E3A8A]">
                ✻ IoT Products &amp; Smart Solutions
              </div>
              <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl">
                Connected hardware, solar sensors &amp; custom IoT.
              </h2>
            </div>
            <Link
              to={"/products" as any}
              className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2563EB] hover:text-white"
            >
              All IoT Solutions <ChevronsRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {iotProducts.map((p) => (
              <div key={p.slug} className="flex flex-col overflow-hidden rounded-3xl border border-border/60 bg-card shadow-sm">
                <div className="aspect-[16/10] w-full overflow-hidden bg-secondary">
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="inline-block w-fit rounded-full bg-brand-soft px-3 py-0.5 text-[11px] font-mono uppercase tracking-wider text-[#1E3A8A]">
                    {p.number} · {p.categoryLabel}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-foreground">{p.title}</h3>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">{p.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.overview}</p>
                  <ul className="mt-5 space-y-2 border-t border-border/60 pt-4 text-xs text-foreground">
                    {p.features.slice(0, 5).map((f) => (
                      <li key={f.title} className="flex items-start gap-2">
                        <Check className="size-3.5 shrink-0 text-[#1E3A8A] mt-0.5" />
                        <span>{f.title}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <Link
                      to={`/products/${p.slug}` as any}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#2563EB] hover:text-white"
                    >
                      View Specifications <ArrowUpRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSIGHTS */}
      <section className="bg-card py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-[#1E3A8A]">
                ✻ Engineering Insights
              </div>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                Technical Articles &amp; Architecture Guides
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 rounded-full bg-background px-5 py-2.5 text-xs font-semibold text-foreground border border-border hover:bg-[#0F172A] hover:text-white"
            >
              All articles <ChevronsRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredArticles.map((article) => (
              <Link
                key={article.slug}
                to={`/blog/${article.slug}` as any}
                className="flex flex-col justify-between rounded-3xl border border-border/60 bg-background p-6 hover:border-[#1E3A8A]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-[#1E3A8A]">{article.category}</span>
                    <span>{article.date}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold leading-snug text-foreground">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {article.summary}
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#1E3A8A]">
                  <span>Read article</span>
                  <ArrowUpRight className="size-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DARK FOREST CTA */}
      <section className="bg-background py-14">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-[28px] bg-[#0F172A] p-8 text-white md:flex-row md:items-center md:p-14">
            <div>
              <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
                Ready to deploy our products or build your custom platform?
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-white/75 md:text-base">
                Speak with our engineering team about Software Services, Rapid Software Development, AI Models, or Smart IoT Solutions.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#2563EB] px-7 py-4 text-sm font-semibold text-white hover:bg-white hover:text-[#0F172A]"
            >
              Book Consultation <ChevronsRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

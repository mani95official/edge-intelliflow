import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Code2, Cpu, Brain, Radio, Home, Factory, Sprout, Zap, ShieldCheck, Wifi } from "lucide-react";
import { services } from "@/lib/services-data";
import { softwareProducts, iotProducts } from "@/lib/products-data";
import { ClientsSlider } from "@/components/clients-slider";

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
          "Established technology partner for Next.js, Node.js, Python, Rapid Software Development, AI Model Development, and Smart IoT Device Development for Home, Industry, and Agriculture. Creators of DMC360deg, Real Estate 3D Plot & CRM, Virtual Material Studio, and JalTrack.",
      },
      {
        name: "keywords",
        content:
          "Next.js development, Node.js backend, Python AI model development, Rapid Software Development, IoT development, Smart Device Development, Home Industry Agriculture IoT, DMC360deg Software, Real Estate 3D Plot and CRM, Virtual Material Studio, JalTrack, Solar Agriculture IoT",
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
    desc: "Server-rendered enterprise web applications, SaaS portals, and high-converting SEO platforms.",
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

function HomePage() {
  return (
    <>
      {/* CENTERED HERO WITH FLOATING PILLS & FULL-WIDTH BENTO SHOWCASE */}
      <section className="bg-background pt-10 pb-8 md:pt-14">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="relative inline-block">
              <div className="mb-3 flex flex-wrap items-center justify-center gap-2 md:mb-0">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3.5 py-1 text-xs font-medium text-foreground shadow-sm">
                  <Wifi className="size-3.5 text-brand" /> intelligent
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3.5 py-1 text-xs font-medium text-foreground shadow-sm">
                  <ShieldCheck className="size-3.5 text-brand" /> reliable
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3.5 py-1 text-xs font-medium text-foreground shadow-sm">
                  always connected
                </span>
              </div>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-foreground md:text-6xl lg:text-[64px]">
                Smart technology for a connected world.
              </h1>
            </div>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
              Enterprise Software Services, Rapid Software Development, AI Model Engineering, and Smart IoT Solutions built with Next.js, Node.js, Python &amp; connected hardware.
            </p>
          </div>

          {/* Full-width Bento Hero Showcase */}
          <div className="relative mt-10 overflow-hidden rounded-[28px] bg-card shadow-sm">
            <img
              src="/images/hero-enterprise.jpg"
              alt="EdgeintelliTech enterprise software engineering, AI systems, and IoT hardware laboratory"
              className="h-[340px] w-full object-cover md:h-[460px]"
              loading="eager"
            />

            {/* Bottom-left Floating Arrow Circle */}
            <div className="absolute bottom-5 left-5 hidden items-center sm:flex">
              <Link
                to={"/products" as any}
                aria-label="Explore products"
                className="flex size-14 items-center justify-center rounded-full bg-card/95 text-foreground shadow-md hover:bg-foreground hover:text-background"
              >
                <ArrowUpRight className="size-6" />
              </Link>
            </div>

            {/* Bottom-right Bento Cutout Card */}
            <div className="m-4 rounded-2xl bg-card/95 p-5 shadow-md backdrop-blur-sm sm:absolute sm:right-5 sm:bottom-5 sm:m-0 sm:max-w-xs">
              <p className="text-sm font-medium leading-snug text-foreground">
                Software platforms &amp; IoT gateways for smarter connectivity.
              </p>
              <div className="mt-4 flex items-center gap-2">
                <Link
                  to={"/products" as any}
                  className="inline-flex items-center rounded-full bg-foreground px-5 py-2 text-xs font-medium text-background hover:bg-brand"
                >
                  details
                </Link>
                <Link
                  to={"/products" as any}
                  aria-label="View product details"
                  className="flex size-8 items-center justify-center rounded-full bg-foreground text-background hover:bg-brand"
                >
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR CLIENTS SLIDER */}
      <ClientsSlider />

      {/* CENTERED STATEMENT & 3-COLUMN ASYMMETRIC BENTO GRID */}
      <section className="bg-background py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-muted-foreground">
              <span>Enterprise Software, AI &amp; IoT for Homes &amp; Businesses</span>
              <Link
                to="/services"
                className="inline-flex items-center gap-1 rounded-full bg-foreground px-4 py-1 text-xs font-medium text-background hover:bg-brand"
              >
                learn more
              </Link>
            </div>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl">
              Connecting <span className="underline decoration-2 underline-offset-4">devices</span>,
              <br />
              empowering automation.
            </h2>
          </div>

          {/* 3-Column Bento Grid matching reference */}
          <div className="mt-12 grid gap-5 lg:grid-cols-12">
            {/* Left Wide Image Bento Card */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="mb-3 flex items-center gap-2">
                <span className="rounded-full bg-card px-3.5 py-1 text-xs font-medium text-foreground shadow-sm">
                  About EdgeintelliTech
                </span>
                <Link
                  to="/about"
                  aria-label="About EdgeintelliTech"
                  className="flex size-7 items-center justify-center rounded-full bg-card text-foreground shadow-sm hover:bg-foreground hover:text-background"
                >
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
              <div className="relative flex-1 overflow-hidden rounded-3xl bg-card shadow-sm min-h-[300px]">
                <img
                  src="/images/service-software-rapid.jpg"
                  alt="EdgeintelliTech software and AI engineering team"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/75 to-transparent p-7 flex flex-col justify-center max-w-sm">
                  <h3 className="text-2xl font-semibold leading-tight text-foreground md:text-3xl">
                    Smart, secure &amp; seamless.
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground md:text-sm">
                    Rapid Software Development, custom AI models, and connected hardware — built under one roof.
                  </p>
                  <div className="mt-5 flex items-center gap-2">
                    <Link
                      to="/about"
                      className="inline-flex items-center rounded-full bg-card px-4 py-1.5 text-xs font-medium text-foreground shadow-sm hover:bg-foreground hover:text-background"
                    >
                      details
                    </Link>
                    <Link
                      to="/about"
                      aria-label="About details"
                      className="flex size-7 items-center justify-center rounded-full bg-card text-foreground shadow-sm hover:bg-foreground hover:text-background"
                    >
                      <ArrowUpRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
                <Link
                  to="/services"
                  aria-label="Explore services"
                  className="absolute right-4 bottom-4 flex size-10 items-center justify-center rounded-full bg-card text-foreground shadow-md hover:bg-foreground hover:text-background"
                >
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>

            {/* Middle Card: Our Solutions / Services */}
            <div className="lg:col-span-3 flex flex-col">
              <div className="mb-3">
                <span className="inline-block rounded-full bg-card px-3.5 py-1 text-xs font-medium text-foreground shadow-sm">
                  Our solutions
                </span>
              </div>
              <div className="flex flex-1 flex-col items-center justify-center rounded-3xl bg-card p-7 text-center shadow-sm">
                <h3 className="text-xl font-semibold leading-snug text-foreground">
                  Smarter solutions for every industry.
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  From Rapid Software Delivery &amp; AI Models to Smart Home, Industry &amp; Agriculture IoT.
                </p>
                <Link
                  to="/services"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs font-medium text-background hover:bg-brand"
                >
                  Explore <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Card: Products Showcase */}
            <div className="lg:col-span-3 flex flex-col">
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded-full bg-card px-3.5 py-1 text-xs font-medium text-foreground shadow-sm">
                  Our products
                </span>
                <Link
                  to={"/products" as any}
                  className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:text-brand"
                >
                  View all <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
              <div className="flex flex-1 flex-col items-center justify-between rounded-3xl bg-card p-6 text-center shadow-sm">
                <Link
                  to={"/products" as any}
                  className="inline-flex items-center gap-1.5 rounded-full bg-background px-4 py-1 text-xs font-medium text-foreground hover:bg-foreground hover:text-background"
                >
                  7 Flagship Products
                </Link>
                <div className="my-4 w-full overflow-hidden rounded-2xl bg-background">
                  <img
                    src="/images/iot-jaltrack.jpg"
                    alt="JalTrack Smart Water IoT Product"
                    className="aspect-[16/10] w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Ready to deploy.</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    DMC360deg, Real Estate 3D, Virtual Material Studio, POS Multi-Store &amp; IoT.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link
              to="/services"
              className="inline-flex items-center rounded-full bg-foreground px-5 py-1.5 text-xs font-medium text-background hover:bg-brand"
            >
              view all
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-background py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full bg-card px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-brand shadow-sm">
                01 — Services
              </span>
              <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl">
                Software Services, Rapid Delivery &amp; IoT Engineering.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full bg-card px-5 py-2.5 text-sm font-medium text-foreground shadow-sm hover:bg-foreground hover:text-background"
            >
              All services <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}` as any}
                className="flex flex-col overflow-hidden rounded-3xl bg-card shadow-sm hover:shadow-md"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-secondary">
                  <img
                    src={s.image}
                    alt={s.imageAlt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
                    <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-brand font-semibold">{s.number}</span>
                    <span>{s.stack.slice(0, 3).join(" · ")}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-semibold text-foreground">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                  <ul className="mt-4 space-y-1.5 border-t border-border/60 pt-4 text-xs text-muted-foreground">
                    {s.items.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <Check className="size-3.5 shrink-0 text-brand" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground">
                    <span className="rounded-full bg-foreground px-4 py-1.5 text-xs text-background">details</span>
                    <span className="flex size-7 items-center justify-center rounded-full bg-background text-foreground">
                      <ArrowUpRight className="size-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CORE TECHNOLOGIES */}
      <section className="bg-background py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full bg-card px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-brand shadow-sm">
                02 — Core Technologies
              </span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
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
                <div key={tech.name} className="rounded-3xl bg-card p-7 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-brand-soft px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-brand">
                      {tech.category}
                    </span>
                    <div className="flex size-10 items-center justify-center rounded-full bg-background text-brand">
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
            <div className="flex items-start gap-4 rounded-3xl bg-card p-6 shadow-sm">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                <Home className="size-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold">Smart Home Devices</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Automated water level monitoring (JalTrack), pump relays, and Home Assistant / MQTT integration.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-3xl bg-card p-6 shadow-sm">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                <Factory className="size-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold">Industrial Smart Systems</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Predictive maintenance, energy telemetry, environmental safety sensors, and SCADA/cloud dashboards.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-3xl bg-card p-6 shadow-sm">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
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
      <section className="bg-background py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full bg-card px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-brand shadow-sm">
                03 — Software Products
              </span>
              <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl">
                Industry-specific software platforms built for scale.
              </h2>
            </div>
            <Link
              to={"/products" as any}
              className="inline-flex items-center gap-2 rounded-full bg-card px-5 py-2.5 text-sm font-medium text-foreground shadow-sm hover:bg-foreground hover:text-background"
            >
              All products <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 space-y-6">
            {softwareProducts.map((p, idx) => (
              <div
                key={p.slug}
                className="grid items-center gap-8 rounded-3xl bg-card p-6 shadow-sm md:grid-cols-12 md:p-8"
              >
                <div className={`md:col-span-6 ${idx % 2 === 1 ? "md:order-2" : ""}`}>
                  <div className="overflow-hidden rounded-2xl bg-background">
                    <img
                      src={p.image}
                      alt={p.imageAlt}
                      className="aspect-[16/10] w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className={`md:col-span-6 ${idx % 2 === 1 ? "md:order-1" : ""}`}>
                  <span className="inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-mono uppercase tracking-wider text-brand">
                    {p.number} · {p.subtitle}
                  </span>
                  <h3 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">{p.title}</h3>
                  <p className="mt-1 text-sm font-medium text-brand">{p.tagline}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.overview}</p>
                  <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {p.features.slice(0, 6).map((f) => (
                      <div key={f.title} className="flex items-start gap-2 text-xs text-foreground">
                        <Check className="size-3.5 shrink-0 text-brand mt-0.5" />
                        <span>{f.title}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      to={`/products/${p.slug}` as any}
                      className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background hover:bg-brand"
                    >
                      Explore {p.shortTitle} <ArrowUpRight className="size-4" />
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-full bg-background px-5 py-2.5 text-sm font-medium text-foreground hover:bg-foreground hover:text-background"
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

      {/* IOT PRODUCTS */}
      <section className="bg-background py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full bg-card px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-brand shadow-sm">
                04 — IoT Products &amp; Smart Solutions
              </span>
              <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl">
                Connected hardware, solar sensors &amp; custom IoT.
              </h2>
            </div>
            <Link
              to={"/products" as any}
              className="inline-flex items-center gap-2 rounded-full bg-card px-5 py-2.5 text-sm font-medium text-foreground shadow-sm hover:bg-foreground hover:text-background"
            >
              All IoT solutions <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {iotProducts.map((p) => (
              <div key={p.slug} className="flex flex-col overflow-hidden rounded-3xl bg-card shadow-sm hover:shadow-md">
                <div className="aspect-[16/10] w-full overflow-hidden bg-secondary">
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="inline-block w-fit rounded-full bg-brand-soft px-3 py-0.5 text-[11px] font-mono uppercase tracking-wider text-brand">
                    {p.number} · {p.categoryLabel}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-foreground">{p.title}</h3>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">{p.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.overview}</p>
                  <ul className="mt-5 space-y-2 border-t border-border/60 pt-4 text-xs text-foreground">
                    {p.features.slice(0, 5).map((f) => (
                      <li key={f.title} className="flex items-start gap-2">
                        <Check className="size-3.5 shrink-0 text-brand mt-0.5" />
                        <span>{f.title}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <Link
                      to={`/products/${p.slug}` as any}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-sm font-medium text-background hover:bg-brand"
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
      <section className="bg-background py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full bg-card px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-brand shadow-sm">
                05 — Engineering Insights
              </span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
                Technical Articles &amp; Architecture Guides
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 rounded-full bg-card px-5 py-2.5 text-sm font-medium text-foreground shadow-sm hover:bg-foreground hover:text-background"
            >
              All articles <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredArticles.map((article) => (
              <Link
                key={article.slug}
                to={`/blog/${article.slug}` as any}
                className="flex flex-col justify-between rounded-3xl bg-card p-6 shadow-sm hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-brand">{article.category}</span>
                    <span>{article.date}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold leading-snug text-foreground">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {article.summary}
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground">
                  <span className="rounded-full bg-background px-3.5 py-1 text-xs">Read article</span>
                  <ArrowUpRight className="size-4 text-brand" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-background pb-16 pt-6">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-[28px] bg-foreground p-8 text-background md:flex-row md:items-center md:p-14">
            <div>
              <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
                Ready to deploy our products or build your custom platform?
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-background/70 md:text-base">
                Speak with our engineering team about Software Services, Rapid Software Development, AI Models, or Smart IoT Solutions.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-card px-7 py-4 text-sm font-medium text-foreground hover:bg-brand hover:text-white"
            >
              Get started
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

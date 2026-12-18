import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SelfHostedOwnership } from "@/components/self-hosted-ownership";

const SITE_URL = "https://edgeintellitech.com";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About EdgeintelliTech — Enterprise Software, AI & IoT Engineering" },
      {
        name: "description",
        content:
          "EdgeintelliTech is a technology company specializing in Next.js, Node.js, Python, Rapid Software Development, AI Model Development, and Smart IoT Device Engineering for Home, Industry, and Agriculture.",
      },
      { property: "og:title", content: "About — EdgeintelliTech" },
      {
        property: "og:description",
        content: "Enterprise Software, AI Model Engineering, and Connected IoT Solutions under one roof.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL + "/about" },
      { property: "og:image", content: SITE_URL + "/images/service-software-rapid.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "About — EdgeintelliTech" },
      {
        name: "twitter:description",
        content: "Enterprise Software, AI Model Engineering, and Connected IoT Solutions under one roof.",
      },
    ],
    links: [{ rel: "canonical", href: SITE_URL + "/about" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About EdgeintelliTech",
          url: SITE_URL + "/about",
          mainEntity: {
            "@type": "Organization",
            name: "EdgeintelliTech",
            url: SITE_URL,
            founder: { "@type": "Person", name: "Manikandan Ramasmy", jobTitle: "Founder & CEO" },
            employee: [
              { "@type": "Person", name: "Manikandan Ramasmy", jobTitle: "Founder & CEO" },
              { "@type": "Person", name: "Monika", jobTitle: "Chief Operating Officer (COO)" },
              { "@type": "Person", name: "Methun", jobTitle: "R&D Trainee" },
              { "@type": "Person", name: "Divya Prabha", jobTitle: "Sales and Marketing Strategist" },
            ],
          },
        }),
      },
    ],
  }),
  component: AboutPage,
});

const principles = [
  {
    n: "01",
    t: "Unified Software & Hardware Ownership",
    d: "Our Next.js, Node.js, Python, AI, and embedded IoT engineers work as one integrated team from architecture to deployment.",
  },
  {
    n: "02",
    t: "Rapid & Reliable Execution",
    d: "We combine proven modular architectures with disciplined engineering so commercial products and MVPs launch in weeks.",
  },
  {
    n: "03",
    t: "Domain-Focused Products",
    d: "We build industry-ready platforms—DMC360deg, Real Estate 3D Plot & CRM, Virtual Material Studio, POS Multi-Store, JalTrack, and Solar Agriculture IoT.",
  },
  {
    n: "04",
    t: "Built for Long-Term Scale",
    d: "Every platform and smart device is engineered for multi-tenant reliability, security, and thousands of active endpoints.",
  },
];

const teamMembers = [
  {
    name: "Manikandan Ramasmy",
    role: "Founder & CEO",
    image: "/images/team/manikandan.svg",
    bio: "Leads software architecture, AI model strategy, and smart IoT product engineering across EdgeintelliTech.",
  },
  {
    name: "Monika",
    role: "Chief Operating Officer (COO)",
    image: "/images/team/monika.svg",
    bio: "Oversees enterprise delivery operations, client success, and multi-project execution across software and IoT teams.",
  },
  {
    name: "Methun",
    role: "R&D Trainee",
    image: "/images/team/methun.svg",
    bio: "Supports embedded hardware prototyping, IoT sensor testing, and AI model experimentation.",
  },
  {
    name: "Divya Prabha",
    role: "Sales and Marketing Strategist",
    image: "/images/team/divya-prabha.svg",
    bio: "Drives enterprise partnerships, product positioning, and go-to-market growth for our self-hosted lifetime software and IoT portfolio.",
  },
];

function AboutPage() {
  return (
    <>
      {/* Centered Hero + Bento Image */}
      <section className="bg-background pt-12 pb-10 md:pt-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-block rounded-full bg-card px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-brand shadow-sm">
              § About EdgeintelliTech
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight text-foreground md:text-6xl">
              Engineering reliable <span className="text-brand">software, AI &amp; IoT</span> systems for modern enterprises.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              EdgeintelliTech is a full-stack technology company delivering enterprise software services, rapid application development, custom AI model engineering, and smart connected devices for Home, Industry, and Agriculture.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-[28px] bg-card p-3 shadow-sm">
            <img
              src="/images/service-software-rapid.jpg"
              alt="EdgeintelliTech software and AI engineering team collaborating"
              className="aspect-[21/9] w-full rounded-[20px] object-cover"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Self-Hosted Lifetime Ownership */}
      <SelfHostedOwnership compact />

      {/* Mission Bento */}
      <section className="bg-background py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-6 rounded-3xl bg-card p-8 shadow-sm md:grid-cols-12 md:p-12">
            <div className="md:col-span-5">
              <span className="inline-block rounded-full bg-brand-soft px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-brand">
                Our Mission
              </span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
                Practical Innovation. Enterprise Reliability.
              </h2>
            </div>
            <div className="md:col-span-7 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                Businesses today need technology partners who understand both cloud software and physical operations. Whether we are deploying a multi-company travel ERP like <strong className="text-foreground">DMC360deg</strong>, an interactive <strong className="text-foreground">Real Estate 3D Plot &amp; CRM</strong> portal, <strong className="text-foreground">Virtual Material Studio</strong>, <strong className="text-foreground">POS Multi-Store</strong>, or solar-powered <strong className="text-foreground">IoT automation</strong> in the field, our focus remains on measurable operational value.
              </p>
              <p>
                By combining <strong className="text-foreground">Next.js, Node.js, Python, AI Model Development</strong>, and <strong className="text-foreground">Smart Device Engineering</strong> under one roof, we eliminate handoff friction and deliver cohesive systems that perform in production.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Principles Bento Grid */}
      <section className="bg-background py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full bg-card px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-brand shadow-sm">
                Principles
              </span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">How we operate.</h2>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {principles.map((p) => (
              <div key={p.n} className="rounded-3xl bg-card p-8 shadow-sm">
                <span className="inline-block rounded-full bg-brand-soft px-3 py-1 font-mono text-xs font-semibold text-brand">
                  {p.n}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-foreground">{p.t}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team Bento Grid */}
      <section className="bg-background py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full bg-card px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-brand shadow-sm">
                Leadership
              </span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">Our Team.</h2>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">
              Experienced leadership guiding product engineering, operations, and enterprise growth.
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <div key={member.name} className="overflow-hidden rounded-3xl bg-card shadow-sm">
                <div className="aspect-[6/5] w-full overflow-hidden bg-secondary">
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-7">
                  <span className="inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-medium text-brand">
                    {member.role}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-foreground">{member.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rounded Dark CTA */}
      <section className="bg-background pt-6 pb-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-[28px] bg-foreground p-8 text-background md:flex-row md:items-center md:p-14">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
                Partner with EdgeintelliTech.
              </h2>
              <p className="mt-2 text-sm text-background/70 md:text-base">
                Discuss your software platform, AI model, or smart IoT device requirements with our team.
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
    </>
  );
}

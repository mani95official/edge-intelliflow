import { Link } from "@tanstack/react-router";
import {
  BadgeCheck,
  ShieldCheck,
  Lock,
  Server,
  RefreshCw,
  ArrowUpRight,
} from "lucide-react";

const ownershipPillars = [
  {
    number: "01",
    title: "One-Time Cost",
    description:
      "No recurring monthly or per-user SaaS billing. Pay once for your software license and own lifetime access.",
    icon: BadgeCheck,
  },
  {
    number: "02",
    title: "Secure Your Data",
    description:
      "Isolated self-hosted deployment with SSL encryption, firewall hardening, and automated backup policies.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Privacy of Data",
    description:
      "Your business, customer, and financial data stays 100% isolated in your private hosting environment — zero third-party SaaS lock-in.",
    icon: Lock,
  },
  {
    number: "04",
    title: "Server Hosting (Per Year)",
    description:
      "Need infrastructure? We provide managed cPanel and VPS server hosting billed transparently per year.",
    icon: Server,
  },
  {
    number: "05",
    title: "AMC for New Features",
    description:
      "Optional Annual Maintenance Contract at a minimal fixed cost for upcoming new feature implementations and upgrades.",
    icon: RefreshCw,
  },
];

interface SelfHostedOwnershipProps {
  compact?: boolean;
}

export function SelfHostedOwnership({ compact = false }: SelfHostedOwnershipProps) {
  return (
    <section className={compact ? "py-10 md:py-12" : "bg-background py-16 md:py-20"}>
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="rounded-3xl border border-border bg-white p-7 shadow-sm md:p-10">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#1E3A8A]">
                ✻ Zero SaaS Billing · Full Ownership
              </div>
              <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-[#0F172A] md:text-4xl">
                One-Time Purchase. Self-Hosted. Lifetime Access.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground md:text-base">
                Every EdgeintelliTech software platform is delivered as a one-time purchase with lifetime access — never locked behind recurring SaaS subscriptions.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to={"/hosting" as any}
                className="inline-flex items-center gap-2 rounded-full bg-[#1E3A8A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2563EB]"
              >
                Explore cPanel &amp; VPS Hosting <ArrowUpRight className="size-3.5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-xs font-semibold text-[#0F172A] hover:border-[#1E3A8A]"
              >
                Request One-Time Quote
              </Link>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ownershipPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.number}
                  className="flex flex-col rounded-2xl border border-border bg-background p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-[#1E3A8A]">
                      <Icon className="size-5" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-muted-foreground">
                      {pillar.number}
                    </span>
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-[#0F172A]">{pillar.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

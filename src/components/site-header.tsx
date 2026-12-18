import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X, ChevronDown, ArrowRight, Mail, Phone, ChevronsRight } from "lucide-react";
import { Logo } from "@/components/logo";
import { services } from "@/lib/services-data";
import { softwareProducts, iotProducts } from "@/lib/products-data";

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"services" | "products" | null>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  const isServicesActive = location.pathname.startsWith("/services");
  const isProductsActive = location.pathname.startsWith("/products");

  const handleMouseEnter = (menu: "services" | "products") => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setOpenDropdown(menu);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenDropdown(null);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50">
      {/* Top Lime Announcement / Utility Bar */}
      <div className="bg-[#1E3A8A] text-white text-xs font-medium">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-2 md:px-8">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <span>●</span> Enterprise Software, AI &amp; Smart IoT Engineering
            </span>
            <a
              href="mailto:hello@edgeintellitech.com"
              className="hidden items-center gap-1.5 hover:underline sm:inline-flex"
            >
              <Mail className="size-3.5" />
              hello@edgeintellitech.com
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+918754633465" className="inline-flex items-center gap-1.5 font-semibold hover:underline">
              <Phone className="size-3.5" />
              +91 87546 33465
            </a>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="border-b border-border bg-white text-[#0F172A]">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 md:px-8">
          {/* Left Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 text-[#0F172A]"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Logo className="h-7 w-auto text-[#0F172A]" />
          </Link>

          {/* Right Desktop Navigation & CTA */}
          <nav ref={navRef} className="relative hidden items-center gap-6 md:flex" aria-label="Primary Navigation">
            <Link
              to="/"
              className="text-sm font-medium text-[#475569] hover:text-[#1E3A8A]"
              activeProps={{ className: "text-sm font-semibold text-[#1E3A8A]" }}
              activeOptions={{ exact: true }}
            >
              Home
            </Link>

            {/* Services Link + Dropdown */}
            <div
              className="flex items-center gap-1"
              onMouseEnter={() => handleMouseEnter("services")}
              onMouseLeave={handleMouseLeave}
            >
              <Link
                to="/services"
                onClick={() => setOpenDropdown(null)}
                className={`text-sm font-medium hover:text-[#1E3A8A] ${
                  isServicesActive ? "text-[#1E3A8A] font-semibold" : "text-[#475569]"
                }`}
              >
                Services
              </Link>
              <button
                type="button"
                onClick={() => setOpenDropdown((prev) => (prev === "services" ? null : "services"))}
                className="flex size-5 items-center justify-center rounded-full border border-border bg-secondary/70 cursor-pointer hover:border-[#2563EB]"
                aria-label="Toggle Services menu"
                aria-expanded={openDropdown === "services"}
                aria-haspopup="true"
              >
                <ChevronDown className="size-3 text-[#0F172A]" />
              </button>

              {openDropdown === "services" && (
                <div className="absolute top-full right-0 pt-3 w-[640px]">
                  <div className="rounded-3xl border border-border bg-card p-5 text-foreground shadow-2xl">
                    <div className="flex items-center justify-between border-b border-border pb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-brand font-semibold">§</span>
                        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                          Engineering &amp; Technology Services
                        </span>
                      </div>
                      <Link
                        to="/services"
                        onClick={() => setOpenDropdown(null)}
                        className="inline-flex items-center gap-1 text-xs font-mono text-brand hover:underline"
                      >
                        All Services <ArrowRight className="size-3" />
                      </Link>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2">
                      {services.map((s) => {
                        const isCurrent = location.pathname === `/services/${s.slug}`;
                        return (
                          <Link
                            key={s.slug}
                            to={`/services/${s.slug}` as any}
                            onClick={() => setOpenDropdown(null)}
                            className={`flex flex-col rounded-2xl p-2.5 border ${
                              isCurrent
                                ? "bg-brand-soft border-brand-tint"
                                : "border-transparent hover:bg-muted/70"
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className={`font-mono text-[10px] px-1.5 py-0.5 rounded-full ${
                                  isCurrent
                                    ? "bg-[#0F172A] text-white font-semibold"
                                    : "bg-muted text-muted-foreground"
                                }`}
                              >
                                {s.number}
                              </span>
                              <span className={`text-xs font-semibold leading-tight ${isCurrent ? "text-brand" : "text-foreground"}`}>
                                {s.title}
                              </span>
                            </div>
                            <p className="mt-1 text-[11px] text-muted-foreground line-clamp-1 pl-7">
                              {s.tagline}
                            </p>
                          </Link>
                        );
                      })}
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-xs">
                      <span className="text-muted-foreground text-[11px]">
                        Need Next.js, Node.js, Python, AI, or Custom IoT delivery?
                      </span>
                      <Link
                        to="/contact"
                        onClick={() => setOpenDropdown(null)}
                        className="inline-flex items-center gap-1 font-medium text-foreground hover:text-brand"
                      >
                        Request Proposal →
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Products Link + Dropdown */}
            <div
              className="flex items-center gap-1"
              onMouseEnter={() => handleMouseEnter("products")}
              onMouseLeave={handleMouseLeave}
            >
              <Link
                to={"/products" as any}
                onClick={() => setOpenDropdown(null)}
                className={`text-sm font-medium hover:text-[#1E3A8A] ${
                  isProductsActive ? "text-[#1E3A8A] font-semibold" : "text-[#475569]"
                }`}
              >
                Products
              </Link>
              <button
                type="button"
                onClick={() => setOpenDropdown((prev) => (prev === "products" ? null : "products"))}
                className="flex size-5 items-center justify-center rounded-full border border-border bg-secondary/70 cursor-pointer hover:border-[#2563EB]"
                aria-label="Toggle Products menu"
                aria-expanded={openDropdown === "products"}
                aria-haspopup="true"
              >
                <ChevronDown className="size-3 text-[#0F172A]" />
              </button>

              {openDropdown === "products" && (
                <div className="absolute top-full right-0 pt-3 w-[680px]">
                  <div className="rounded-3xl border border-border bg-card p-5 text-foreground shadow-2xl">
                    <div className="flex items-center justify-between border-b border-border pb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-brand font-semibold">§</span>
                        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                          Software &amp; IoT Product Portfolio
                        </span>
                      </div>
                      <Link
                        to={"/products" as any}
                        onClick={() => setOpenDropdown(null)}
                        className="inline-flex items-center gap-1 text-xs font-mono text-brand hover:underline"
                      >
                        All Products <ArrowRight className="size-3" />
                      </Link>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-6">
                      <div>
                        <div className="mb-2 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                          Software Platforms
                        </div>
                        <div className="space-y-1">
                          {softwareProducts.map((p) => (
                            <Link
                              key={p.slug}
                              to={`/products/${p.slug}` as any}
                              onClick={() => setOpenDropdown(null)}
                              className="block rounded-xl p-2 hover:bg-muted/70"
                            >
                              <div className="text-xs font-semibold text-foreground">{p.title}</div>
                              <div className="text-[11px] text-muted-foreground line-clamp-1">{p.subtitle}</div>
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="mb-2 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                          IoT &amp; Smart Devices
                        </div>
                        <div className="space-y-1">
                          {iotProducts.map((p) => (
                            <Link
                              key={p.slug}
                              to={`/products/${p.slug}` as any}
                              onClick={() => setOpenDropdown(null)}
                              className="block rounded-xl p-2 hover:bg-muted/70"
                            >
                              <div className="text-xs font-semibold text-foreground">{p.shortTitle}</div>
                              <div className="text-[11px] text-muted-foreground line-clamp-1">{p.subtitle}</div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              to={"/hosting" as any}
              className="text-sm font-medium text-[#475569] hover:text-[#1E3A8A]"
              activeProps={{ className: "text-sm font-semibold text-[#1E3A8A]" }}
            >
              Hosting
            </Link>
            <Link
              to="/about"
              className="text-sm font-medium text-[#475569] hover:text-[#1E3A8A]"
              activeProps={{ className: "text-sm font-semibold text-[#1E3A8A]" }}
            >
              About
            </Link>
            <Link
              to="/blog"
              className="text-sm font-medium text-[#475569] hover:text-[#1E3A8A]"
              activeProps={{ className: "text-sm font-semibold text-[#1E3A8A]" }}
            >
              Blog
            </Link>
            <Link
              to="/contact"
              className="text-sm font-medium text-[#475569] hover:text-[#1E3A8A]"
              activeProps={{ className: "text-sm font-semibold text-[#1E3A8A]" }}
            >
              Contact
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#1E3A8A] bg-white py-1.5 pl-4 pr-1.5 text-sm font-medium text-[#0F172A] hover:bg-[#1E3A8A] hover:text-white"
            >
              <span>Book Consultation</span>
              <span className="flex size-7 items-center justify-center rounded-full bg-[#2563EB] text-white">
                <ChevronsRight className="size-4" />
              </span>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            aria-label="Toggle navigation menu"
            className="flex size-10 items-center justify-center rounded-full bg-[#1E3A8A] text-white md:hidden"
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-border bg-white text-[#0F172A] md:hidden max-h-[calc(100vh-6rem)] overflow-y-auto">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4" aria-label="Mobile Navigation">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-border py-2.5 text-base font-medium text-[#0F172A]"
            >
              Home
            </Link>

            {/* Mobile Services */}
            <div className="border-b border-border py-1">
              <div className="flex items-center justify-between py-1">
                <Link
                  to="/services"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-medium ${isServicesActive ? "text-[#1E3A8A] font-semibold" : "text-[#0F172A]"}`}
                >
                  Services
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="p-2 text-muted-foreground hover:text-[#0F172A]"
                  aria-label="Toggle services submenu"
                >
                  <ChevronDown className="size-4" />
                </button>
              </div>
              {mobileServicesOpen && (
                <div className="mt-1 mb-2 space-y-1 rounded-xl bg-secondary p-2">
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/services/${s.slug}` as any}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg py-1.5 px-2 text-xs text-[#0F172A] hover:bg-white"
                    >
                      <span className="font-mono text-[10px] text-[#1E3A8A]">{s.number}</span>
                      <span className="font-medium">{s.title}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Products */}
            <div className="border-b border-border py-1">
              <div className="flex items-center justify-between py-1">
                <Link
                  to={"/products" as any}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-medium ${isProductsActive ? "text-[#1E3A8A] font-semibold" : "text-[#0F172A]"}`}
                >
                  Products
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileProductsOpen((prev) => !prev)}
                  className="p-2 text-muted-foreground hover:text-[#0F172A]"
                  aria-label="Toggle products submenu"
                >
                  <ChevronDown className="size-4" />
                </button>
              </div>
              {mobileProductsOpen && (
                <div className="mt-1 mb-2 space-y-1 rounded-xl bg-secondary p-2">
                  {[...softwareProducts, ...iotProducts].map((p) => (
                    <Link
                      key={p.slug}
                      to={`/products/${p.slug}` as any}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg py-1.5 px-2 text-xs text-[#0F172A] hover:bg-white"
                    >
                      <span className="font-mono text-[10px] text-[#1E3A8A]">{p.number}</span>
                      <span className="font-medium">{p.shortTitle}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to={"/hosting" as any}
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-border py-2.5 text-base font-medium text-[#0F172A]"
            >
              Hosting
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-border py-2.5 text-base font-medium text-[#0F172A]"
            >
              About
            </Link>
            <Link
              to="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-border py-2.5 text-base font-medium text-[#0F172A]"
            >
              Blog
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-base font-medium text-[#0F172A]"
            >
              Contact
            </Link>

            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 inline-flex items-center justify-center rounded-full bg-[#1E3A8A] px-5 py-3 text-sm font-semibold text-white"
            >
              Book Consultation »
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

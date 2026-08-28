import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { Logo } from "@/components/logo";
import { services } from "@/lib/services-data";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services", hasDropdown: true },
  { to: "/training", label: "Training" },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  const isServicesActive = location.pathname.startsWith("/services");

  const handleMouseEnter = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setServicesDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setServicesDropdownOpen(false);
    }, 150);
  };

  // Close dropdown on click outside or on Esc key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesDropdownOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current);
      }
    };
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link
          to="/"
          className="flex items-center gap-2 text-foreground"
          onClick={() => setMobileMenuOpen(false)}
        >
          <Logo className="h-7 w-auto" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((n) => {
            if (n.hasDropdown) {
              return (
                <div
                  key={n.to}
                  ref={dropdownRef}
                  className="relative flex items-center"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    onClick={() => setServicesDropdownOpen((prev) => !prev)}
                    className={`inline-flex items-center gap-1 text-sm font-medium transition-colors hover:text-foreground ${
                      isServicesActive ? "text-foreground font-semibold" : "text-muted-foreground"
                    }`}
                    aria-expanded={servicesDropdownOpen}
                    aria-haspopup="true"
                  >
                    <span>{n.label}</span>
                    <ChevronDown
                      className={`size-3.5 transition-transform duration-200 ${
                        servicesDropdownOpen ? "rotate-180 text-brand" : "text-muted-foreground"
                      }`}
                    />
                  </button>

                  {/* Services Mega Dropdown */}
                  {servicesDropdownOpen && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[640px] animate-in fade-in-0 zoom-in-95 duration-150">
                      <div className="rounded-md border border-border bg-background/95 p-5 shadow-2xl backdrop-blur-2xl">
                        {/* Dropdown Header */}
                        <div className="flex items-center justify-between border-b border-border pb-3">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs text-brand font-semibold">§</span>
                            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                              Practice Areas (01 — 08)
                            </span>
                          </div>
                          <Link
                            to="/services"
                            onClick={() => setServicesDropdownOpen(false)}
                            className="inline-flex items-center gap-1 text-xs font-mono text-brand hover:underline"
                          >
                            All Services <ArrowRight className="size-3" />
                          </Link>
                        </div>

                        {/* Services List Grid */}
                        <div className="mt-3 grid grid-cols-2 gap-2">
                          {services.map((s) => {
                            const isCurrentService = location.pathname === `/services/${s.slug}`;
                            return (
                              <Link
                                key={s.slug}
                                to={`/services/${s.slug}` as any}
                                onClick={() => setServicesDropdownOpen(false)}
                                className={`group flex flex-col rounded p-2.5 transition-all ${
                                  isCurrentService
                                    ? "bg-brand-soft border border-brand-tint"
                                    : "hover:bg-muted/60 border border-transparent"
                                }`}
                              >
                                <div className="flex items-center gap-2">
                                  <span
                                    className={`font-mono text-[10px] px-1 py-0.5 rounded ${
                                      isCurrentService
                                        ? "bg-brand text-background font-semibold"
                                        : "bg-muted text-muted-foreground group-hover:bg-brand/10 group-hover:text-brand"
                                    }`}
                                  >
                                    {s.number}
                                  </span>
                                  <span
                                    className={`text-xs font-semibold leading-tight transition-colors ${
                                      isCurrentService
                                        ? "text-brand"
                                        : "text-foreground group-hover:text-brand"
                                    }`}
                                  >
                                    {s.title}
                                  </span>
                                </div>
                                <p className="mt-1 text-[11px] text-muted-foreground line-clamp-1 pl-6">
                                  {s.tagline}
                                </p>
                              </Link>
                            );
                          })}
                        </div>

                        {/* Dropdown Footer CTA */}
                        <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-xs">
                          <span className="text-muted-foreground text-[11px]">
                            Looking for a tailored hardware & AI engineering solution?
                          </span>
                          <Link
                            to="/contact"
                            onClick={() => setServicesDropdownOpen(false)}
                            className="inline-flex items-center gap-1 font-medium text-foreground hover:text-brand transition-colors"
                          >
                            Discuss Requirements <span className="text-brand">→</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={n.to}
                to={n.to}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{ className: "text-sm font-medium text-foreground" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
          >
            Start a project
            <span className="text-brand">→</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          aria-label="Toggle navigation menu"
          className="p-1 text-foreground md:hidden"
          onClick={() => setMobileMenuOpen((v) => !v)}
        >
          {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-background md:hidden max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
            {navItems.map((n) => {
              if (n.hasDropdown) {
                return (
                  <div key={n.to} className="border-b border-border/50 py-1">
                    <div className="flex items-center justify-between py-1">
                      <Link
                        to={n.to}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`text-base font-medium ${
                          isServicesActive ? "text-brand font-semibold" : "text-foreground"
                        }`}
                      >
                        {n.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        className="p-2 text-muted-foreground hover:text-foreground"
                        aria-label="Toggle services submenu"
                      >
                        <ChevronDown
                          className={`size-4 transition-transform ${
                            mobileServicesOpen ? "rotate-180 text-brand" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {mobileServicesOpen && (
                      <div className="mt-1 mb-2 space-y-1 rounded-md bg-muted/40 p-2">
                        <Link
                          to="/services"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between py-1.5 px-2 text-xs font-mono text-brand font-medium hover:underline"
                        >
                          <span>§ All Services Overview</span>
                          <ArrowRight className="size-3" />
                        </Link>
                        <div className="my-1 border-t border-border/40" />
                        {services.map((s) => (
                          <Link
                            key={s.slug}
                            to={`/services/${s.slug}` as any}
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center gap-2.5 rounded py-1.5 px-2 text-xs text-muted-foreground hover:bg-background hover:text-foreground transition-colors"
                          >
                            <span className="font-mono text-[10px] text-brand/80">{s.number}</span>
                            <span className="font-medium text-foreground">{s.title}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="border-b border-border/50 py-2.5 text-base font-medium text-foreground last:border-b-0"
                >
                  {n.label}
                </Link>
              );
            })}

            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 inline-flex items-center justify-center bg-foreground px-4 py-3 text-sm font-medium text-background"
            >
              Start a project →
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
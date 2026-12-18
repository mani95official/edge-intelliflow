import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, ArrowUpRight, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { HUBSPOT_CONFIG, submitHubSpotForm } from "@/lib/hubspot-service";

const SITE_URL = "https://edgeintellitech.com";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — EdgeintelliTech" },
      { name: "description", content: "Start a project, request a workshop, or talk to our engineering team." },
      { property: "og:title", content: "Contact — EdgeintelliTech" },
      { property: "og:description", content: "Let's build intelligent products together." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL + "/contact" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Contact — EdgeintelliTech" },
      { name: "twitter:description", content: "Let's build intelligent products together." },
    ],
    links: [{ rel: "canonical", href: SITE_URL + "/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact EdgeintelliTech",
          url: SITE_URL + "/contact",
          mainEntity: {
            "@type": "Organization",
            name: "EdgeintelliTech",
            url: SITE_URL,
            email: "hello@edgeintellitech.com",
            telephone: "+91-87546-33465",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Ramanys Mayuri, Saravanampatti",
              addressLocality: "Coimbatore",
              addressRegion: "Tamil Nadu",
              postalCode: "641035",
              addressCountry: "IN",
            },
          },
        }),
      },
    ],
  }),
  component: ContactPage,
});

const interestsList = [
  "Software Services (Next.js / Node.js / Python)",
  "Rapid Software Development",
  "AI Model Development",
  "IoT & Smart Device Development",
  "DMC360deg Software",
  "Real Estate 3D Plot & CRM",
  "Virtual Material Studio",
  "POS – Multi-Store Management System",
  "JalTrack / Solar Agriculture IoT",
  "cPanel / VPS Server Hosting (Per Year)",
  "Software AMC (New Feature Updates)",
];

const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  company: z.string().optional(),
  interests: z.array(z.string()).optional(),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type ContactFormData = z.infer<typeof contactSchema>;

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      interests: [] as string[],
      message: "",
    },
  });

  async function onSubmit(values: ContactFormData) {
    setIsSubmitting(true);
    setErrorMsg(null);

    const nameParts = values.name.trim().split(/\s+/);
    const firstname = nameParts[0] || "";
    const lastname = nameParts.slice(1).join(" ") || "";

    const selectedInterests = values.interests || [];
    const interestsStr = selectedInterests.join(", ");
    const fullMessage = interestsStr
      ? `[Areas of Interest: ${interestsStr}]\n\n${values.message}`
      : values.message;

    const payload = {
      email: values.email,
      firstname,
      lastname,
      company: values.company,
      message: fullMessage,
      interests: selectedInterests,
    };

    const success = await submitHubSpotForm(HUBSPOT_CONFIG.contactFormId, payload);
    setIsSubmitting(false);
    if (success) {
      setSent(true);
    } else {
      setErrorMsg("Failed to send message. Please check your connection or contact us directly at hello@edgeintellitech.com.");
    }
  }

  return (
    <>
      <section className="bg-background pt-12 pb-8 md:pt-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-card px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-brand shadow-sm">
              § Contact Us
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
              Let's build something <span className="text-brand">intelligent</span>.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">
              Tell us about your software platform, product demo request, or IoT project. We typically respond within one business day.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background pt-6 pb-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-12 md:px-8">
          <div className="rounded-3xl bg-card p-8 shadow-sm md:col-span-4 md:p-10">
            <span className="inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-mono uppercase tracking-widest text-brand">
              Direct Contact
            </span>
            <ul className="mt-8 space-y-7">
              <li className="flex items-start gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-background text-brand">
                  <Mail className="size-4" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Email</div>
                  <a href="mailto:hello@edgeintellitech.com" className="text-base font-medium hover:text-brand">
                    hello@edgeintellitech.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-background text-brand">
                  <Phone className="size-4" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Phone</div>
                  <a href="tel:+918754633465" className="text-base font-medium hover:text-brand">
                    +91 87546 33465
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-background text-brand">
                  <MapPin className="size-4" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Location</div>
                  <div className="text-sm leading-relaxed font-medium">
                    Ramanys Mayuri, Saravanampatti, Coimbatore - 641035, Tamil Nadu, India
                  </div>
                </div>
              </li>
            </ul>
            <div className="mt-10 border-t border-border pt-6">
              <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Response time</div>
              <div className="mt-2 flex items-center gap-2 text-sm font-medium">
                <span className="inline-block size-2 rounded-full bg-brand" />
                Within 1 business day
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-card p-8 shadow-sm md:col-span-8 md:p-10">
            {sent ? (
              <div className="flex h-full flex-col items-start justify-center py-8">
                <span className="rounded-full bg-brand-soft px-3.5 py-1 font-mono text-xs uppercase tracking-widest text-brand">
                  Sent ✓
                </span>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
                  Thanks — we'll be in touch.
                </h2>
                <p className="mt-3 text-muted-foreground">
                  We've received your message and a member of our engineering team will reply shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6" noValidate>
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="text-xs font-mono uppercase tracking-widest text-muted-foreground block mb-2">
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Your name"
                      disabled={isSubmitting}
                      className={`w-full rounded-xl border bg-background p-4 text-sm outline-none focus:ring-1 focus:ring-brand disabled:opacity-50 text-foreground ${
                        errors.name ? "border-red-500 focus:border-red-500 focus:ring-red-500" : "border-border focus:border-brand"
                      }`}
                      {...register("name")}
                    />
                    {errors.name && (
                      <span className="text-red-500 text-xs mt-1 block font-mono">{errors.name.message}</span>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="text-xs font-mono uppercase tracking-widest text-muted-foreground block mb-2">
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@company.com"
                      disabled={isSubmitting}
                      className={`w-full rounded-xl border bg-background p-4 text-sm outline-none focus:ring-1 focus:ring-brand disabled:opacity-50 text-foreground ${
                        errors.email ? "border-red-500 focus:border-red-500 focus:ring-red-500" : "border-border focus:border-brand"
                      }`}
                      {...register("email")}
                    />
                    {errors.email && (
                      <span className="text-red-500 text-xs mt-1 block font-mono">{errors.email.message}</span>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-company" className="text-xs font-mono uppercase tracking-widest text-muted-foreground block mb-2">
                    Company
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    placeholder="Company / Organisation"
                    disabled={isSubmitting}
                    className="w-full rounded-xl border border-border bg-background p-4 text-sm outline-none focus:border-brand focus:ring-1 focus:ring-brand disabled:opacity-50 text-foreground"
                    {...register("company")}
                  />
                </div>

                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Interested in</span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {interestsList.map((i) => (
                      <label key={i} className="cursor-pointer">
                        <input
                          type="checkbox"
                          value={i}
                          className="peer sr-only"
                          disabled={isSubmitting}
                          {...register("interests")}
                        />
                        <span className="inline-block rounded-full border border-border bg-background px-4 py-2 text-xs font-medium peer-checked:bg-foreground peer-checked:text-background peer-checked:border-foreground hover:border-foreground peer-disabled:opacity-50 text-foreground">
                          {i}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="text-xs font-mono uppercase tracking-widest text-muted-foreground block mb-2">
                    Project brief *
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    disabled={isSubmitting}
                    placeholder="Tell us about the product, problem, or demo you have in mind."
                    className={`w-full rounded-xl border bg-background p-4 text-sm outline-none focus:ring-1 focus:ring-brand disabled:opacity-50 text-foreground ${
                      errors.message ? "border-red-500 focus:border-red-500 focus:ring-red-500" : "border-border focus:border-brand"
                    }`}
                    {...register("message")}
                  />
                  {errors.message && (
                    <span className="text-red-500 text-xs mt-1 block font-mono">{errors.message.message}</span>
                  )}
                </div>

                {errorMsg && (
                  <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-500 font-mono">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background hover:bg-brand disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      Sending...
                      <Loader2 className="size-4 animate-spin" />
                    </>
                  ) : (
                    <>
                      Send message
                      <ArrowUpRight className="size-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
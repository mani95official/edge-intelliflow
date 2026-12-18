import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

type ClientItem = {
  name: string;
  url?: string;
  domain: string;
  logoSrc: string;
};

const clients: ClientItem[] = [
  {
    name: "WappCloud",
    url: "https://www.wappcloud.com/",
    domain: "wappcloud.com",
    logoSrc: "/images/clients/wappcloud.png",
  },
  {
    name: "iGlitz Technologies",
    url: "https://www.iglitztech.com/",
    domain: "iglitztech.com",
    logoSrc: "/images/clients/iglitz.png",
  },
  {
    name: "Icon Pillar",
    url: "https://iconpillar.com/",
    domain: "iconpillar.com",
    logoSrc: "/images/clients/icon-pillar.png",
  },
  {
    name: "TruCube Technologies",
    url: "https://www.trucube.in/",
    domain: "trucube.in",
    logoSrc: "/images/clients/trucube.png",
  },
  {
    name: "Students Hackathon",
    url: "https://www.studentshackathon.com/",
    domain: "studentshackathon.com",
    logoSrc: "/images/clients/students-hackathon.png",
  },
];

// Duplicate once so Swiper loop mode operates smoothly across 4-column desktop viewports
const slides = [...clients, ...clients];

export function ClientsSlider() {
  return (
    <section className="border-b border-border bg-card" aria-labelledby="our-clients-heading">
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-[#1E3A8A] px-3.5 py-1 text-xs font-semibold text-white">
              Our Clients
            </span>
            <h2 id="our-clients-heading" className="text-sm font-medium text-muted-foreground">
              Trusted by growing technology &amp; enterprise partners
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous client"
              className="clients-swiper-prev flex size-10 items-center justify-center rounded-full border border-border bg-background text-foreground hover:bg-[#1E3A8A] hover:text-white cursor-pointer"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Next client"
              className="clients-swiper-next flex size-10 items-center justify-center rounded-full border border-border bg-background text-foreground hover:bg-[#1E3A8A] hover:text-white cursor-pointer"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        <div className="mt-6">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={20}
            slidesPerView={1.25}
            loop={true}
            autoplay={{ delay: 3500, disableOnInteraction: true }}
            navigation={{
              prevEl: ".clients-swiper-prev",
              nextEl: ".clients-swiper-next",
            }}
            breakpoints={{
              540: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
          >
            {slides.map((client, idx) => {
              const cardContent = (
                <>
                  <div className="flex h-16 items-center justify-center bg-white px-2">
                    <img
                      src={client.logoSrc}
                      alt={`${client.name} logo`}
                      className="max-h-12 w-auto max-w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs font-mono text-muted-foreground">
                    <span>{client.domain}</span>
                    {client.url && <ArrowUpRight className="size-3.5 text-brand" />}
                  </div>
                </>
              );

              return (
                <SwiperSlide key={`${client.name}-${idx}`}>
                  {client.url ? (
                    <a
                      href={client.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${client.name} (${client.domain})`}
                      className="flex flex-col justify-between rounded-2xl bg-card p-5 shadow-sm hover:shadow-md"
                    >
                      {cardContent}
                    </a>
                  ) : (
                    <div className="flex flex-col justify-between rounded-2xl bg-card p-5 shadow-sm">
                      {cardContent}
                    </div>
                  )}
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

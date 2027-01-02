import { ArrowUpRight, ServiceIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { siteData } from "@/data/perez";

export function ServicesSection() {
  return (
    <section id="services" className="bg-surface py-16 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-12">
        {/* Two-column header row */}
        <Reveal className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-sm font-bold tracking-[0.06em] text-amber-deep uppercase">
              Services
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.1rem,4.4vw,3.5rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-ink">
              <span className="relative inline-block">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-1 -left-3 -z-10 h-10 w-10 rounded-full bg-amber/75 sm:h-11 sm:w-11"
                />
                My specialties
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="max-w-[46ch] text-base leading-[1.7] text-muted">
              {siteData.servicesIntro}
            </p>
          </div>
        </Reveal>

        {/* Asymmetric bento grid: 3x2 service cards + tall black contact card */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-5 lg:mt-14 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:col-span-8">
            {siteData.services.map((service, index) => (
              <Reveal key={service.id} delay={index * 60}>
                <article className="card-lift group flex h-full min-h-[172px] flex-col justify-between rounded-2xl border border-transparent bg-soft p-6 hover:border-amber/70 hover:bg-white sm:min-h-[196px]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface text-ink transition-all duration-200 group-hover:bg-amber group-hover:text-ink">
                    <ServiceIcon icon={service.icon} className="h-6 w-6" />
                  </div>

                  <div className="mt-8 flex items-end justify-between gap-3">
                    <h3 className="font-display text-lg leading-[1.2] font-bold tracking-[-0.015em] text-ink">
                      {service.title}
                    </h3>
                    <ArrowUpRight className="arrow-nudge h-5 w-5 shrink-0 text-ink/50 group-hover:text-amber-deep" />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Tall dark feature card */}
          <Reveal delay={360} className="lg:col-span-4">
            <a
              href={`mailto:${siteData.email}`}
              className="btn-tactile card-lift group flex h-full min-h-[220px] flex-col justify-between rounded-2xl bg-ink p-7 text-white hover:bg-charcoal sm:p-8 lg:min-h-full"
            >
              <div className="flex justify-end">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/5 text-amber">
                  <ArrowUpRight className="arrow-nudge h-8 w-8" />
                </span>
              </div>

              <div className="mt-8">
                <p className="text-xs font-bold tracking-[0.14em] text-amber uppercase">
                  Say Hello!
                </p>
                <p className="mt-2 break-words font-display text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
                  {siteData.email}
                </p>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

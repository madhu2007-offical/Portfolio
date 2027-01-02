import type { Metadata } from "next";
import Image from "next/image";
import { AboutPageTabs } from "@/components/AboutPageTabs";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { ArrowUpRight } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { SignatureSvg } from "@/components/SignatureSvg";
import { siteData } from "@/data/perez";

export const metadata: Metadata = {
  title: "About — PEREZ | Mark Henry",
  description:
    "Learn more about Mark Henry, his vision, 12+ years of product design experience, skills, education, and awards.",
};

export default function AboutPage() {
  return (
    <>
      {/* Top peach hero band */}
      <section className="overflow-x-clip bg-peach pt-24 pb-12 sm:pt-32 lg:pt-36 lg:pb-0">
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-end gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
          <div className="relative flex justify-center lg:col-span-5">
            <div className="relative w-full max-w-[330px] sm:max-w-[390px] lg:max-w-[410px]">
              <div
                aria-hidden="true"
                className="hero-blob-enter organic-amber-blob absolute right-0 bottom-0 left-5 top-6 bg-amber sm:-right-5 sm:left-10"
              />
              <div className="hero-portrait-enter relative z-10 overflow-hidden rounded-t-[200px] bg-peach pr-2 sm:pr-0">
                <Image
                  src="/images/portrait-hero.jpg"
                  alt="Mark Henry studio portrait"
                  width={800}
                  height={1067}
                  priority
                  className="aspect-[3/4] max-h-[520px] h-auto w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pb-20">
            <p
              className="hero-stagger text-sm font-bold tracking-[0.08em] text-amber-deep uppercase"
              style={{ animationDelay: "60ms" }}
            >
              About me
            </p>
            <h1
              className="hero-stagger mt-3 font-display text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.98] font-extrabold tracking-[-0.035em] text-ink"
              style={{ animationDelay: "150ms" }}
            >
              {siteData.name}
            </h1>
            <p
              className="hero-stagger mt-3 text-base font-semibold text-ink/75 sm:text-lg"
              style={{ animationDelay: "230ms" }}
            >
              {siteData.role} | {siteData.location}
            </p>
            <p
              className="hero-stagger mt-5 max-w-[56ch] text-base leading-[1.8] text-ink/80 sm:mt-6 sm:text-lg"
              style={{ animationDelay: "310ms" }}
            >
              {siteData.aboutPageBio}
            </p>

            <div className="mt-7">
              <SignatureSvg
                immediate
                delayMs={420}
                strokeColor="#080808"
                className="w-48 sm:w-60"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Stats section with count-up */}
      <section className="bg-surface py-16 sm:py-24 lg:py-28">
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
          <Reveal className="lg:col-span-7">
            <h2 className="max-w-[18ch] font-display text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-ink">
              {siteData.visionHeading}
            </h2>
            <p className="mt-5 max-w-[58ch] text-base leading-[1.75] text-muted">
              {siteData.visionCopy}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-3">
              {siteData.visionStats.map((stat) => (
                <div key={stat.label}>
                  <AnimatedCounter
                    value={stat.value}
                    className="font-display text-4xl font-extrabold tracking-[-0.03em] text-ink"
                  />
                  <p className="mt-1 text-sm text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal
            delay={120}
            className="flex flex-col items-start gap-7 rounded-3xl bg-soft p-8 sm:p-10 lg:col-span-5 lg:items-center lg:text-center"
          >
            <div className="relative inline-block">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 -right-5 h-20 w-20 rounded-full bg-amber"
              />
              <AnimatedCounter
                value={siteData.yearsExperience}
                className="relative z-10 font-display text-7xl leading-none font-extrabold tracking-[-0.04em] text-ink sm:text-8xl"
              />
            </div>

            <p className="text-lg font-bold text-ink">{siteData.yearsLabel}</p>

            <a
              href={`mailto:${siteData.email}`}
              className="btn-tactile group inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-ink px-6 py-4 text-base font-bold text-white hover:bg-amber hover:text-ink"
            >
              <span>{siteData.email}</span>
              <ArrowUpRight className="arrow-nudge h-5 w-5 text-amber group-hover:text-ink" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* Full-width workspace banner */}
      <section className="mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-line bg-soft">
            <Image
              src="/images/workspace-banner.jpg"
              alt="Minimalist product designer workspace bathed in warm morning light"
              width={1600}
              height={900}
              className="aspect-[16/9] max-h-[480px] w-full object-cover"
            />
          </div>
        </Reveal>
      </section>

      {/* Tabbed resume section */}
      <AboutPageTabs />
    </>
  );
}

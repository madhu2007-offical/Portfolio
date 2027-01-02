import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { SignatureSvg } from "@/components/SignatureSvg";
import { siteData } from "@/data/perez";

export function AboutPreviewSection() {
  return (
    <section className="overflow-x-clip bg-surface py-16 sm:py-20 lg:py-28">
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Left: Portrait framed over morphing black organic semicircle/blob */}
        <Reveal className="relative flex justify-center lg:col-span-5">
          <div className="relative w-full max-w-[330px] pb-5 pl-4 sm:max-w-[390px] sm:pb-6 sm:pl-6">
            <div
              aria-hidden="true"
              className="organic-dark-blob absolute right-5 bottom-0 left-0 top-12 bg-ink sm:right-6 sm:top-16"
            />
            <div className="relative z-10 overflow-hidden rounded-[26px] border border-line bg-surface">
              <Image
                src="/images/portrait-about.jpg"
                alt="Mark Henry portrait"
                width={800}
                height={1067}
                className="aspect-[3/4] h-auto w-full object-cover object-top"
              />
            </div>
          </div>
        </Reveal>

        {/* Right: Bio + SVG signature draw */}
        <Reveal delay={120} className="lg:col-span-7">
          <p className="text-sm font-bold tracking-[0.06em] text-amber-deep uppercase">
            Hello I&apos;m
          </p>

          <h2 className="mt-3 font-display text-[clamp(1.95rem,4vw,3.3rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-ink">
            {siteData.aboutHeadline}
            <span className="mt-1 block text-ink/90">
              {siteData.aboutSubHeadline}
            </span>
          </h2>

          <p className="mt-5 max-w-[58ch] text-base leading-[1.75] text-muted sm:mt-6 sm:text-[17px]">
            {siteData.aboutBio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Link
              href="/about"
              className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-ink px-7 py-4 text-sm font-semibold text-white hover:bg-amber hover:text-ink"
            >
              <span>More about me</span>
              <ArrowUpRight className="arrow-nudge h-4 w-4" />
            </Link>

            <SignatureSvg
              delayMs={200}
              strokeColor="#111111"
              className="w-44 opacity-85 sm:w-52"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

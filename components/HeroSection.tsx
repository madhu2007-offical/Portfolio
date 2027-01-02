"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { ArrowDown, ArrowUpRight } from "@/components/icons";
import { SignatureSvg } from "@/components/SignatureSvg";
import { siteData } from "@/data/perez";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const blobRef = useRef<HTMLDivElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const signatureRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    if (reducedMotion || !finePointer) {
      return;
    }

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const applyParallax = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      if (blobRef.current) {
        blobRef.current.style.transform = `translate3d(${(currentX * 14).toFixed(2)}px, ${(currentY * 14).toFixed(2)}px, 0)`;
      }
      if (portraitRef.current) {
        portraitRef.current.style.transform = `translate3d(${(currentX * -7).toFixed(2)}px, ${(currentY * -5).toFixed(2)}px, 0)`;
      }
      if (signatureRef.current) {
        signatureRef.current.style.transform = `translate3d(${(currentX * 11).toFixed(2)}px, ${(currentY * 9).toFixed(2)}px, 0) rotate(-6deg)`;
      }

      if (
        Math.abs(targetX - currentX) > 0.002 ||
        Math.abs(targetY - currentY) > 0.002
      ) {
        rafId = requestAnimationFrame(applyParallax);
      } else {
        rafId = 0;
      }
    };

    const handleMove = (event: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      targetX = (event.clientX - rect.left) / rect.width - 0.5;
      targetY = (event.clientY - rect.top) / rect.height - 0.5;
      if (!rafId) {
        rafId = requestAnimationFrame(applyParallax);
      }
    };

    const handleLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) {
        rafId = requestAnimationFrame(applyParallax);
      }
    };

    section.addEventListener("mousemove", handleMove);
    section.addEventListener("mouseleave", handleLeave);

    return () => {
      cancelAnimationFrame(rafId);
      section.removeEventListener("mousemove", handleMove);
      section.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex items-end overflow-x-clip bg-peach pt-24 pb-16 sm:pt-28 lg:min-h-[100svh] lg:pt-32 lg:pb-0"
    >
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-end gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        {/* Left column — staggered entrance choreography */}
        <div className="relative z-10 flex flex-col items-start lg:col-span-6 lg:pb-16 xl:pb-20">
          <div
            className="hero-stagger inline-flex items-center gap-3"
            style={{ animationDelay: "60ms" }}
          >
            <span aria-hidden="true" className="h-[2px] w-9 bg-ink sm:w-10" />
            <p className="text-sm font-medium text-ink sm:text-lg">
              {siteData.heroGreeting} <span aria-hidden="true">✌️</span>
            </p>
          </div>

          <h1
            className="hero-stagger relative mt-4 font-display text-[clamp(3.1rem,11vw,6.5rem)] leading-[0.94] font-extrabold tracking-[-0.04em] text-ink sm:mt-5"
            style={{ animationDelay: "150ms" }}
          >
            <span className="relative inline-block">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 -left-3 -z-10 h-14 w-14 rounded-full bg-amber sm:-top-3 sm:-left-5 sm:h-24 sm:w-24"
              />
              {siteData.firstName}
            </span>
            <br />
            <span>{siteData.lastName}</span>
          </h1>

          <p
            className="hero-stagger mt-4 text-base font-medium text-ink/80 sm:mt-5 sm:text-xl"
            style={{ animationDelay: "240ms" }}
          >
            {siteData.role} <span className="mx-1.5 text-ink/30">|</span>{" "}
            {siteData.location}
          </p>

          <div
            className="hero-stagger mt-7 flex w-full flex-wrap items-center gap-3.5 sm:mt-8 sm:w-auto sm:gap-4"
            style={{ animationDelay: "330ms" }}
          >
            <Link
              href="/#contact"
              className="btn-tactile inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-sm font-semibold text-white hover:bg-amber hover:text-ink sm:flex-initial sm:px-7 sm:py-4"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="arrow-nudge h-4 w-4" />
            </Link>

            <Link
              href="/#work"
              className="btn-tactile inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-ink/20 bg-surface px-6 py-3.5 text-sm font-semibold text-ink hover:border-ink sm:flex-initial sm:px-7 sm:py-4"
            >
              <span>My Work</span>
              <ArrowUpRight className="arrow-nudge h-4 w-4" />
            </Link>
          </div>

          {/* Bottom social proof row with count-up */}
          <div
            className="hero-stagger mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 sm:mt-14 sm:gap-x-8"
            style={{ animationDelay: "420ms" }}
          >
            <div className="flex items-center gap-3">
              <AnimatedCounter
                value={siteData.clientStat}
                className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl"
              />
              <span className="text-xs leading-tight text-muted sm:text-sm">
                {siteData.clientStatLabel}
              </span>
            </div>

            <span
              aria-hidden="true"
              className="hidden h-8 w-px bg-ink/15 sm:inline-block"
            />

            <div className="flex items-center gap-2.5 sm:gap-3">
              {siteData.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="btn-tactile inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-white/70 text-xs font-bold text-ink hover:border-ink hover:bg-ink hover:text-white"
                >
                  {social.short}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right column — balanced frame for both mobile & desktop */}
        <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
          <div className="relative w-full max-w-[330px] sm:max-w-[400px] lg:max-w-[445px]">
            {/* Bold amber organic geometric blob (scale-in + morph + parallax) */}
            <div
              ref={blobRef}
              className="pointer-events-none absolute right-0 bottom-0 left-5 top-5 sm:-right-4 sm:left-10 sm:top-7"
            >
              <div
                aria-hidden="true"
                className="hero-blob-enter organic-amber-blob h-full w-full bg-amber"
              />
            </div>

            {/* Portrait frame (slides upward + parallax) */}
            <div ref={portraitRef} className="relative z-10 pr-3 sm:pr-0">
              <div className="hero-portrait-enter overflow-hidden rounded-t-[200px] bg-peach shadow-[0_24px_60px_-28px_rgba(8,8,8,0.2)]">
                <Image
                  src="/images/portrait-hero.jpg"
                  alt="Portrait of Mark Henry, Product Designer"
                  width={800}
                  height={1067}
                  priority
                  className="aspect-[3/4] max-h-[540px] w-full object-cover object-top"
                />
              </div>
            </div>

            {/* White SVG handwritten signature drawn smoothly across lower portion */}
            <div
              ref={signatureRef}
              className="pointer-events-none absolute left-0 bottom-8 z-20 -rotate-6 sm:-left-6 sm:bottom-12"
            >
              <SignatureSvg
                immediate
                delayMs={420}
                strokeColor="#FFFFFF"
                className="w-48 drop-shadow-[0_2px_10px_rgba(8,8,8,0.22)] sm:w-64 lg:w-72"
              />
            </div>

            {/* Rotating CONTACT ME circular badge (pauses on hover + pulsing arrow) */}
            <a
              href="#contact"
              aria-label="Scroll to contact section"
              className="badge-spin-wrap group absolute right-0 -bottom-6 z-30 flex h-24 w-24 items-center justify-center rounded-full bg-ink shadow-lg transition-transform duration-200 hover:scale-105 sm:-right-3 sm:bottom-6 sm:h-28 sm:w-28 lg:h-32 lg:w-32"
            >
              <svg
                viewBox="0 0 120 120"
                className="animate-spin-slow h-full w-full p-1.5"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="contactCirclePath"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text
                  fill="#FFFFFF"
                  fontSize="10.5"
                  fontWeight="700"
                  letterSpacing="2.4"
                >
                  <textPath href="#contactCirclePath">
                    CONTACT ME • CONTACT ME •{" "}
                  </textPath>
                </text>
              </svg>

              <span className="absolute flex h-10 w-10 items-center justify-center rounded-full bg-amber text-ink sm:h-12 sm:w-12 lg:h-14 lg:w-14">
                <ArrowDown className="badge-arrow-pulse h-4 w-4 sm:h-5 sm:w-5" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

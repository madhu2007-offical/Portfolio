import Link from "next/link";
import { ArrowUpRight, LogoMark } from "@/components/icons";
import { siteData } from "@/data/perez";

export function Footer() {
  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="mx-auto w-full max-w-[1280px] px-5 pt-20 pb-10 sm:px-8 lg:px-12 lg:pt-24">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold tracking-[0.14em] text-amber uppercase">
              Ready to collaborate?
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,5.2vw,4.5rem)] leading-[1.02] font-extrabold tracking-[-0.03em]">
              Let&apos;s work together
            </h2>
          </div>

          <div className="flex flex-col items-start gap-6 lg:col-span-5 lg:items-end">
            <a
              href={`mailto:${siteData.email}`}
              className="btn-tactile group inline-flex items-center gap-3 rounded-2xl border border-white/20 bg-white/5 px-6 py-4 text-xl font-bold text-white hover:border-amber hover:bg-amber hover:text-ink sm:text-2xl"
            >
              <span>{siteData.email}</span>
              <ArrowUpRight className="arrow-nudge h-6 w-6 text-amber group-hover:text-ink" />
            </a>

            <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-white/70">
              {siteData.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-150 hover:text-amber"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-sm text-white/60 sm:flex-row sm:items-center">
          <div className="inline-flex items-center gap-2.5 text-white">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white">
              <LogoMark className="h-5 w-5" />
            </span>
            <span className="font-display text-sm font-extrabold tracking-[0.06em] uppercase">
              {siteData.brand}
            </span>
            <span className="ml-2 text-xs text-white/50">
              &copy; {new Date().getFullYear()} {siteData.name}
            </span>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            <Link href="/" className="transition-colors duration-150 hover:text-amber">
              Home
            </Link>
            <Link href="/about" className="transition-colors duration-150 hover:text-amber">
              About
            </Link>
            <Link href="/#services" className="transition-colors duration-150 hover:text-amber">
              Services
            </Link>
            <Link href="/#work" className="transition-colors duration-150 hover:text-amber">
              My Work
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

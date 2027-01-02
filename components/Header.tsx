"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, LogoMark } from "@/components/icons";
import { siteData } from "@/data/perez";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/about" },
  { label: "My Work", href: "/#work" },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 40);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = original;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const solidHeader = scrolled || pathname.startsWith("/work/");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          solidHeader
            ? "border-b border-line bg-white/85 backdrop-blur-[10px]"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[72px] w-full max-w-[1280px] items-center justify-between px-4 sm:h-20 sm:px-8 lg:px-12">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center gap-2.5 text-ink transition-opacity duration-150 hover:opacity-80"
          >
            <LogoMark className="h-7 w-7" />
            <span className="font-display text-base font-extrabold tracking-[0.04em] uppercase sm:text-lg">
              {siteData.brand}
            </span>
          </Link>

          <div className="flex items-center gap-4 sm:gap-7">
            <Link
              href="/#contact"
              className="btn-tactile hidden items-center gap-1.5 text-sm font-semibold text-ink hover:text-amber-deep sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="arrow-nudge h-4 w-4" />
            </Link>

            {/* Black hamburger morphing smoothly into X */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="slide-nav-drawer"
              className="relative inline-flex h-11 w-12 items-center justify-center rounded-[10px] bg-ink text-white transition-colors duration-200 hover:bg-amber hover:text-ink"
            >
              <span
                aria-hidden="true"
                className={`absolute h-[2px] w-5 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? "translate-y-0 rotate-45" : "-translate-y-[4px]"
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute h-[2px] w-5 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? "translate-y-0 -rotate-45" : "translate-y-[4px]"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Hairline amber scroll progress indicator */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden"
        >
          <div
            className="h-full origin-left bg-amber transition-transform duration-75"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </header>

      {/* Slide-out navigation drawer (kept mounted for smooth slide transition) */}
      <div
        className={`fixed inset-0 z-40 transition-opacity duration-300 ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-ink/50 backdrop-blur-[2px]"
        />

        <aside
          id="slide-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className={`fixed inset-y-0 right-0 z-10 flex h-[100dvh] w-full max-w-md flex-col justify-between bg-ink px-7 pt-24 pb-8 text-white transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-10 ${
            menuOpen ? "drawer-open translate-x-0" : "translate-x-full"
          }`}
        >
          <nav aria-label="Drawer navigation" className="my-4 flex flex-col gap-2">
            {NAV_LINKS.map((item, idx) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    transitionDelay: menuOpen ? `${90 + idx * 55}ms` : "0ms",
                  }}
                  className={`drawer-link-item group flex items-center justify-between border-b border-white/10 py-3.5 font-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl ${
                    isActive ? "text-amber" : "text-white hover:text-amber"
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="arrow-nudge h-6 w-6 text-white/40 group-hover:text-amber" />
                </Link>
              );
            })}
          </nav>

          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-amber uppercase">
                Say Hello!
              </p>
              <a
                href={`mailto:${siteData.email}`}
                tabIndex={menuOpen ? 0 : -1}
                className="btn-tactile mt-1 inline-flex items-center gap-1.5 text-lg font-semibold text-white hover:text-amber"
              >
                {siteData.email}
                <ArrowUpRight className="arrow-nudge h-4 w-4" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-sm text-white/70">
              {siteData.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={menuOpen ? 0 : -1}
                  className="transition-colors duration-150 hover:text-amber"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

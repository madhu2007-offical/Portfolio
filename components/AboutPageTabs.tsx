"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { siteData } from "@/data/perez";

type TabKey = keyof typeof siteData.resumeTabs;
const TAB_KEYS = Object.keys(siteData.resumeTabs) as TabKey[];

export function AboutPageTabs() {
  const [activeTab, setActiveTab] = useState<TabKey>("About me");
  const [indicator, setIndicator] = useState({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    ready: false,
  });

  const tablistRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const updateIndicator = useCallback(() => {
    const activeButton = buttonRefs.current[activeTab];
    const container = tablistRef.current;
    if (!activeButton || !container) {
      return;
    }

    setIndicator({
      left: activeButton.offsetLeft,
      top: activeButton.offsetTop,
      width: activeButton.offsetWidth,
      height: activeButton.offsetHeight,
      ready: true,
    });
  }, [activeTab]);

  useLayoutEffect(() => {
    updateIndicator();
  }, [updateIndicator]);

  useEffect(() => {
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [updateIndicator]);

  const current = siteData.resumeTabs[activeTab];

  return (
    <section className="bg-surface py-16 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="max-w-[16ch] font-display text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-ink">
            All over my details find here...
          </h2>

          {/* Interactive pill tabs with smooth sliding active indicator */}
          <div
            ref={tablistRef}
            role="tablist"
            aria-label="Resume details"
            className="relative flex flex-wrap gap-2"
          >
            {indicator.ready && (
              <span
                aria-hidden="true"
                style={{
                  transform: `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
                  width: `${indicator.width}px`,
                  height: `${indicator.height}px`,
                }}
                className="pointer-events-none absolute top-0 left-0 rounded-full bg-ink transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
            )}

            {TAB_KEYS.map((tab) => {
              const isSelected = tab === activeTab;
              return (
                <button
                  key={tab}
                  ref={(el) => {
                    buttonRefs.current[tab] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab)}
                  className={`relative z-10 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                    isSelected
                      ? "text-white"
                      : "border border-line bg-soft text-ink hover:border-ink"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cross-fade + slide tab panel */}
        <div
          key={activeTab}
          role="tabpanel"
          className="tab-panel-animate mt-10 rounded-3xl bg-soft p-6 sm:mt-12 sm:p-10 lg:p-12"
        >
          <div className="max-w-[64ch]">
            <p className="text-xs font-bold tracking-[0.14em] text-amber-deep uppercase">
              {activeTab}
            </p>
            <h3 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.02em] text-ink sm:text-3xl">
              {current.heading}
            </h3>
            <p className="mt-3 text-base leading-[1.7] text-muted">
              {current.summary}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 sm:mt-9">
            {current.items.map((item) => (
              <article
                key={`${activeTab}-${item.title}`}
                className="card-lift rounded-2xl border border-line bg-surface p-6 hover:border-amber"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold tracking-[0.08em] text-amber-deep uppercase">
                    {item.subtitle}
                  </p>
                  <span className="rounded-full bg-soft px-3 py-1 text-xs font-semibold text-muted">
                    {item.period}
                  </span>
                </div>
                <h4 className="mt-3 font-display text-xl font-bold tracking-[-0.015em] text-ink">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-[1.7] text-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

interface SignatureSvgProps {
  className?: string;
  strokeColor?: string;
  delayMs?: number;
  immediate?: boolean;
}

/**
 * Lightweight handwritten-style cursive signature drawn smoothly
 * via SVG `pathLength={1}` + `stroke-dashoffset` over 1.4s.
 */
export function SignatureSvg({
  className = "w-56 text-white",
  strokeColor = "currentColor",
  delayMs = 340,
  immediate = false,
}: SignatureSvgProps) {
  const ref = useRef<SVGSVGElement | null>(null);
  const [drawn, setDrawn] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      return;
    }

    const node = ref.current;
    if (!node) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = requestAnimationFrame(() => setDrawn(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  return (
    <svg
      ref={ref}
      viewBox="0 0 360 110"
      fill="none"
      aria-label="Mark Henry handwritten signature"
      role="img"
      style={{ ["--sig-delay" as string]: `${delayMs}ms` }}
      className={`h-auto select-none ${className}`}
    >
      {/* Fluid cursive "Mark Henry" path */}
      <path
        d="M18 76 C26 44, 34 22, 42 20 C46 20, 44 64, 50 66 C56 68, 66 24, 76 24 C82 24, 76 62, 84 68 C90 72, 98 54, 108 50 C114 48, 118 64, 112 68 C105 72, 96 66, 100 56 C104 46, 116 48, 120 62 C122 68, 130 62, 136 50 C140 44, 146 58, 150 64 C156 60, 162 28, 166 20 C168 20, 160 66, 166 68 C172 70, 180 48, 188 46 C180 54, 174 62, 188 68 C198 72, 208 60, 214 52"
        stroke={strokeColor}
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className={`signature-stroke ${drawn ? "is-drawn" : ""}`}
      />
      <path
        d="M206 24 C202 44, 198 66, 202 76 M236 22 C230 42, 226 64, 228 76 M202 52 C214 48, 226 48, 236 46 M240 62 C248 56, 256 48, 252 44 C246 42, 238 56, 246 66 C254 74, 266 54, 274 52 C278 52, 274 66, 278 66 C284 66, 290 50, 296 52 C300 54, 296 66, 302 66 C308 66, 314 50, 320 52 C322 60, 318 76, 312 90 C306 102, 298 94, 306 82 C316 68, 332 62, 346 58"
        stroke={strokeColor}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className={`signature-stroke ${drawn ? "is-drawn" : ""}`}
        style={{ ["--sig-delay" as string]: `${delayMs + 320}ms` }}
      />
      <path
        d="M24 92 C110 82, 232 76, 338 80"
        stroke={strokeColor}
        strokeWidth="2.4"
        strokeLinecap="round"
        pathLength={1}
        opacity="0.7"
        className={`signature-stroke ${drawn ? "is-drawn" : ""}`}
        style={{ ["--sig-delay" as string]: `${delayMs + 720}ms` }}
      />
    </svg>
  );
}

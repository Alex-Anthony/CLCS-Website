"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The signature element: a line that traces down the page and narrows
 * as it goes, tracing the shape of a sales pipeline / funnel.
 * Width narrows at three stages to mirror "leads -> qualified -> closed".
 */
export default function PipelineLine() {
  const ref = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDrawn(true), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 4 640"
      preserveAspectRatio="none"
      className="absolute left-0 top-0 h-full w-1 md:w-1.5"
      aria-hidden="true"
    >
      <path
        d="M2 0 L2 220 L2 420 L2 640"
        stroke="var(--color-brick)"
        strokeWidth="2"
        fill="none"
        strokeDasharray="640"
        strokeDashoffset={drawn ? 0 : 640}
        style={{
          transition: "stroke-dashoffset 1.6s cubic-bezier(0.65, 0, 0.35, 1)",
        }}
      />
      <circle cx="2" cy="0" r="3" fill="var(--color-brick)" opacity={drawn ? 1 : 0} style={{ transition: "opacity 0.4s ease 0.2s" }} />
      <circle cx="2" cy="220" r="3" fill="var(--color-brick)" opacity={drawn ? 1 : 0} style={{ transition: "opacity 0.4s ease 1s" }} />
      <circle cx="2" cy="420" r="3" fill="var(--color-ink)" opacity={drawn ? 1 : 0} style={{ transition: "opacity 0.4s ease 1.4s" }} />
    </svg>
  );
}

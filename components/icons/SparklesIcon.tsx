"use client";

import type { SVGProps } from "react";

export function SparklesIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 3v3m0 12v3m9-9h-3M6 12H3m13.95-5.95-2.12 2.12m-7.66 7.66-2.12 2.12m0-11.9 2.12 2.12m7.66 7.66 2.12 2.12M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
    </svg>
  );
}

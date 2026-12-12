import type { ReactElement } from "react";

const base = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

export const IconInstagram = (): ReactElement => (
  <svg {...base}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const IconLinkedIn = (): ReactElement => (
  <svg {...base}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M8 11v5" />
    <path d="M8 8v.01" />
    <path d="M12 16v-5" />
    <path d="M16 16v-3a2 2 0 0 0-4 0" />
  </svg>
);

export const IconX = (): ReactElement => (
  <svg {...base} fill="currentColor" stroke="none">
    <path d="M17.6 3H21l-7.4 8.5L22.3 21h-6.8l-5.3-6.3L4.1 21H.7l7.9-9.1L1.2 3H7l4.8 5.8L17.6 3zm-1.2 16h1.9L6.1 4.9H4.1L16.4 19z" />
  </svg>
);

export const IconYouTube = (): ReactElement => (
  <svg {...base}>
    <rect x="2.5" y="6" width="19" height="13" rx="3.5" />
    <path d="M10.5 9.8v5.4l4.6-2.7z" fill="currentColor" stroke="none" />
  </svg>
);

export const IconMail = (): ReactElement => (
  <svg {...base}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="M3.5 7l8.5 6 8.5-6" />
  </svg>
);

export const IconCheck = (): ReactElement => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export const IconChevronUp = (): ReactElement => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 14l6-6 6 6" />
  </svg>
);

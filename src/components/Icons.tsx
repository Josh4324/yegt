import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/**
 * Two-tone icons mark their secondary strokes with `accent`. They follow
 * `currentColor` unless a parent sets `--icon-accent` (e.g. to brand orange).
 */
const accent = { stroke: "var(--icon-accent, currentColor)" };

export const Icon = {
  shieldCheck: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M12 3 5 6v5.5c0 4.2 2.9 7.9 7 9.5 4.1-1.6 7-5.3 7-9.5V6l-7-3Z" />
      <path d="m8.8 12 2.2 2.2 4.2-4.4" style={accent} />
    </svg>
  ),
  leader: (p: IconProps) => (
    <svg {...base} {...p}>
      <circle cx="8" cy="5.5" r="2" />
      <path d="M8 8.5v6m0 0L5.5 20M8 14.5l2.5 5.5M8 10.5l5-2.5M13 3v17.5" />
      <path d="M13 3.5h6l-1.6 2.25L19 8h-6" style={accent} />
    </svg>
  ),
  bulbBright: (p: IconProps) => (
    <svg {...base} {...p}>
      <path
        d="M12 7a4.5 4.5 0 0 0-2.6 8.2c.4.3.6.8.6 1.3v.5h4v-.5c0-.5.2-1 .6-1.3A4.5 4.5 0 0 0 12 7ZM10 20h4"
        style={accent}
      />
      <path d="M12 2.5V4M3 11.5h1.5M19.5 11.5H21M5.3 4.8l1.1 1.1M18.7 4.8l-1.1 1.1" />
    </svg>
  ),
  summit: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M2.5 20.5 10 10l3 4 2-2.5 6.5 9h-19Z" />
      <path d="M10 10V3.5" />
      <path d="M10 3.5h4.5l-1.2 1.6 1.2 1.6H10" style={accent} />
    </svg>
  ),
  civic: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M4 8 12 3.5 20 8H4ZM6 8v5.5M10 8v5.5M14 8v5.5M18 8v5.5M4 13.5h16" />
      <g style={accent}>
        <circle cx="7" cy="16.5" r="1.2" />
        <circle cx="12" cy="16.5" r="1.2" />
        <circle cx="17" cy="16.5" r="1.2" />
        <path d="M5 21a2 2 0 0 1 4 0M10 21a2 2 0 0 1 4 0M15 21a2 2 0 0 1 4 0" />
      </g>
    </svg>
  ),
  community: (p: IconProps) => (
    <svg {...base} {...p}>
      <g style={accent}>
        <circle cx="7.5" cy="7" r="1.5" />
        <circle cx="12" cy="5" r="1.7" />
        <circle cx="16.5" cy="7" r="1.5" />
        <path d="M5 12.5a2.5 2.5 0 0 1 5 0M9 11a3 3 0 0 1 6 0M14 12.5a2.5 2.5 0 0 1 5 0" />
      </g>
      <path d="M2.5 12.5V14a6.5 6.5 0 0 0 6.5 6.5h6a6.5 6.5 0 0 0 6.5-6.5v-1.5" />
    </svg>
  ),
  docSearch: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M11 21H6.5A1.5 1.5 0 0 1 5 19.5v-15A1.5 1.5 0 0 1 6.5 3H13l5 5v3" />
      <path d="M13 3v5h5M8 11h6M8 14h3" />
      <g style={accent}>
        <circle cx="16" cy="16.5" r="3" />
        <path d="m18.2 18.7 2.3 2.3" />
      </g>
    </svg>
  ),
  megaphone: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M3 10v4a1 1 0 0 0 1 1h2l9 4.5v-15L6 9H4a1 1 0 0 0-1 1Z" />
      <path d="m7 15 1.2 4.2a1 1 0 0 0 1 .8h1.2a.8.8 0 0 0 .8-1l-.7-2.5" />
      <path d="m18.5 9.5 2.5-1M18.5 12h3M18.5 14.5l2.5 1" />
    </svg>
  ),
  search: (p: IconProps) => (
    <svg {...base} {...p}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  ),
  cap: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M2 9.5 12 5l10 4.5-10 4.5L2 9.5Z" />
      <path d="M6 11.3V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.7M20 10.4V15" />
      <circle cx="20" cy="16.3" r="1" />
    </svg>
  ),
  award: (p: IconProps) => (
    <svg {...base} {...p}>
      <circle cx="12" cy="9" r="6" />
      <path d="m12 6 .95 1.95 2.15.3-1.55 1.5.37 2.1L12 10.85l-1.92 1 .37-2.1L8.9 8.25l2.15-.3L12 6Z" />
      <path d="M8.4 13.8 7 21l5-2.5 5 2.5-1.4-7.2" />
    </svg>
  ),
  sprout: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M12 20v-7.5" />
      <path d="M12 12.5C12 9 9.6 6.5 5.5 6.5c0 3.5 2.4 6 6.5 6Z" />
      <path d="M12 10.5c0-3.3 2.2-6 6.5-6 0 3.5-2.4 6-6.5 6Z" />
      <path d="M6 20h12" />
    </svg>
  ),
  groupAccent: (p: IconProps) => (
    <svg {...base} {...p}>
      <circle cx="12" cy="8" r="3" style={accent} />
      <path d="M6.5 20v-1a5.5 5.5 0 0 1 11 0v1" style={accent} />
      <circle cx="5" cy="10" r="2.2" />
      <path d="M1.5 19v-.5A3.5 3.5 0 0 1 5 15h.5" />
      <circle cx="19" cy="10" r="2.2" />
      <path d="M22.5 19v-.5A3.5 3.5 0 0 0 19 15h-.5" />
    </svg>
  ),
  scale: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M12 3v18M7 7h10M5 7l-2.5 6a3 3 0 0 0 5 0L5 7Zm14 0-2.5 6a3 3 0 0 0 5 0L19 7ZM7 21h10" />
    </svg>
  ),
  users: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13A4 4 0 0 1 16 11" />
    </svg>
  ),
  group: (p: IconProps) => (
    <svg {...base} {...p}>
      <circle cx="12" cy="8" r="3" />
      <path d="M6.5 20v-1a5.5 5.5 0 0 1 11 0v1" />
      <circle cx="5" cy="10" r="2.2" />
      <path d="M1.5 19v-.5A3.5 3.5 0 0 1 5 15h.5" />
      <circle cx="19" cy="10" r="2.2" />
      <path d="M22.5 19v-.5A3.5 3.5 0 0 0 19 15h-.5" />
    </svg>
  ),
  target: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M20.6 10a9 9 0 1 1-6.6-6.8" />
      <path d="M16.8 11a5 5 0 1 1-3.8-3.9" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
      <path d="m12 12 8-8M17 4v3h3" />
    </svg>
  ),
  africa: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M10.1 2.5L10.5 2.6L10.4 3.5L12.3 4.4L12.9 3.7L14.5 4.2L15.7 4.1L15.9 5.0L17.1 8.2L18.1 9.0L18.0 9.3L18.5 9.6L20.0 9.3L19.3 11.2L17.2 13.6L17.5 16.3L16.0 17.7L16.2 18.8L15.5 19.2L15.4 19.9L14.8 20.7L14.0 21.3L12.1 21.5L11.4 18.4L10.8 17.1L11.3 15.2L11.0 14.0L10.1 12.6L10.3 11.3L9.5 11.2L9.1 10.7L6.2 11.2L5.0 10.4L5.0 9.9L4.1 9.1L4.0 8.5L4.4 7.7L4.1 6.7L5.1 5.0L5.9 4.4L6.0 3.7L6.8 2.9L7.6 3.1L8.3 2.7Z" />
    </svg>
  ),
  bulb: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2Z" />
    </svg>
  ),
  home: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5M9 21v-6h6v6" />
    </svg>
  ),
  mega: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1ZM15 8a5 5 0 0 1 0 8M18 5a9 9 0 0 1 0 14" />
    </svg>
  ),
  handshake: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="m11 17 2 2a1 1 0 0 0 3-3M2 12l4-4 5 5a1.5 1.5 0 0 1-3 3M14 9l3-3 5 5-3 3M3 13l3 3M7 7 4 4" />
    </svg>
  ),
  arrow: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  check: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="m20 6-11 11-5-5" />
    </svg>
  ),
  torch: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M12 2c1.5 2 3 3.5 3 6a3 3 0 0 1-6 0c0-1 .5-2 1-2.5M9 14h6l-1 8h-4l-1-8Z" />
    </svg>
  ),
  heart: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M19 5.5a5 5 0 0 0-7 0l-.99 1-1-1a5 5 0 0 0-7 7l1 1 7 7 7-7 1-1a5 5 0 0 0 0-7Z" />
    </svg>
  ),
  star: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="m12 3 2.7 5.5 6 .9-4.3 4.2 1 6L12 17l-5.4 2.6 1-6L3.3 9.4l6-.9L12 3Z" />
    </svg>
  ),
  globe: (p: IconProps) => (
    <svg {...base} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.5 3.5 6 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-6-3.5-9s1-6.5 3.5-9Z" />
    </svg>
  ),
  calendar: (p: IconProps) => (
    <svg {...base} {...p}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 9h18M8 3v4M16 3v4" />
    </svg>
  ),
  pin: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M12 21s7-6.5 7-11a7 7 0 0 0-14 0c0 4.5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  ),
  mail: (p: IconProps) => (
    <svg {...base} {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  ),
  phone: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L19 13l2 5v2a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" />
    </svg>
  ),
  doc: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5M9 13h6M9 17h6" />
    </svg>
  ),
  download: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 19h16" />
    </svg>
  ),
  facebook: (p: IconProps) => (
    <svg {...base} {...p} fill="currentColor" stroke="none">
      <path d="M14 9h3l.5-3H14V4.5c0-.9.3-1.5 1.6-1.5H17V.2C16.6.1 15.5 0 14.3 0 11.8 0 10 1.5 10 4.3V6H7v3h3v9h4V9Z" />
    </svg>
  ),
  instagram: (p: IconProps) => (
    <svg {...base} {...p}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  ),
  twitter: (p: IconProps) => (
    <svg {...base} {...p} fill="currentColor" stroke="none">
      <path d="M17.5 3h3l-6.6 7.5L22 21h-6l-4.3-5.6L6.6 21H3.5l7-8L2 3h6.2l3.9 5.1L17.5 3Zm-1 16h1.6L7.5 4.7H5.8L16.5 19Z" />
    </svg>
  ),
  linkedin: (p: IconProps) => (
    <svg {...base} {...p} fill="currentColor" stroke="none">
      <path d="M4.5 3.5A2 2 0 1 1 2.5 5.5a2 2 0 0 1 2-2ZM3 8h3v13H3V8Zm6 0h3v1.8c.6-1 1.8-2 3.7-2 3 0 4.3 1.9 4.3 5.3V21h-3v-6.4c0-1.6-.6-2.6-2-2.6-1.1 0-1.7.7-2 1.4-.1.3-.1.7-.1 1V21H9V8Z" />
    </svg>
  ),
  menu: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  ),
  close: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  ),
  chevron: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  ),
};

export type IconName = keyof typeof Icon;

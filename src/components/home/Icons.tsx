import React from 'react';

type IconProps = {size?: number; className?: string};

function Svg({size = 24, className, children}: IconProps & {children: React.ReactNode}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false">
      {children}
    </svg>
  );
}

export const IconShield = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3l7 3v6c0 4.2-2.9 7.9-7 9-4.1-1.1-7-4.8-7-9V6l7-3z" />
    <path d="M9 12l2 2 4-4" />
  </Svg>
);

export const IconSpark = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3l1.9 4.9L19 9.8l-4.2 3 .6 5.2L12 15.6 8.6 18l.6-5.2L5 9.8l5.1-1.9L12 3z" />
  </Svg>
);

export const IconTag = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 11.5V5a1 1 0 011-1h6.5a2 2 0 011.4.6l6 6a2 2 0 010 2.8l-5.5 5.5a2 2 0 01-2.8 0l-6-6a2 2 0 01-.6-1.4z" />
    <circle cx="8.5" cy="8.5" r="1.4" />
  </Svg>
);

export const IconRoute = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="6" cy="6" r="2.4" />
    <circle cx="18" cy="18" r="2.4" />
    <path d="M6 8.4v3.1a4 4 0 004 4h4.6" />
    <path d="M16 18h1.6" />
  </Svg>
);

export const IconSwap = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 8h13l-3.2-3.2" />
    <path d="M20 16H7l3.2 3.2" />
  </Svg>
);

export const IconBolt = (p: IconProps) => (
  <Svg {...p}>
    <path d="M13.5 3L6 13.2h4.6L10 21l7.6-10.2H13L13.5 3z" />
  </Svg>
);

export const IconChart = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 20V4" />
    <path d="M4 20h16" />
    <path d="M8 16.5v-4" />
    <path d="M12.5 16.5v-7" />
    <path d="M17 16.5v-2.5" />
  </Svg>
);

export const IconSearch = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="10.6" cy="10.6" r="5.6" />
    <path d="M15 15l4.4 4.4" />
  </Svg>
);

export const IconGlobe = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.4" />
    <path d="M3.6 12h16.8" />
    <path d="M12 3.6c2.3 2.4 3.5 5.3 3.5 8.4S14.3 18 12 20.4C9.7 18 8.5 15.1 8.5 12S9.7 6 12 3.6z" />
  </Svg>
);

export const IconPlug = (p: IconProps) => (
  <Svg {...p}>
    <path d="M9 3v5" />
    <path d="M15 3v5" />
    <path d="M6.5 8h11v3.2a5.5 5.5 0 01-5.5 5.5 5.5 5.5 0 01-5.5-5.5V8z" />
    <path d="M12 16.7V21" />
  </Svg>
);

export const IconKey = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="8" cy="14" r="3.6" />
    <path d="M10.6 11.4L19 3" />
    <path d="M15.5 6.5l2.5 2.5" />
    <path d="M17.8 4.2l2.5 2.5" />
  </Svg>
);

export const IconRefresh = (p: IconProps) => (
  <Svg {...p}>
    <path d="M20 12a8 8 0 10-2.6 5.9" />
    <path d="M20 5.5V12h-6.2" />
  </Svg>
);

export const IconLayers = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3l8 4.5-8 4.5L4 7.5 12 3z" />
    <path d="M4 12l8 4.5 8-4.5" />
    <path d="M4 16.5L12 21l8-4.5" />
  </Svg>
);

export const IconArrowRight = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4.5 12h14" />
    <path d="M13 6.5l5.5 5.5L13 17.5" />
  </Svg>
);

export const IconGithub = (p: IconProps) => (
  <svg
    width={p.size ?? 24}
    height={p.size ?? 24}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
    className={p.className}>
    <path d="M12 .9A11.1 11.1 0 00.9 12c0 4.9 3.2 9.1 7.6 10.6.6.1.8-.2.8-.6v-2c-3.1.7-3.8-1.5-3.8-1.5-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.3-5.1-5.7 0-1.3.4-2.3 1.1-3.1-.1-.3-.5-1.5.1-3 0 0 .9-.3 3 1.1a10.4 10.4 0 015.5 0c2.1-1.4 3-1.1 3-1.1.6 1.5.2 2.7.1 3 .7.8 1.1 1.8 1.1 3.1 0 4.4-2.6 5.4-5.1 5.7.4.4.8 1.1.8 2.2v3.3c0 .4.2.7.8.6A11.1 11.1 0 0023.1 12A11.1 11.1 0 0012 .9z" />
  </svg>
);

export const IconTerminal = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
    <path d="M7 10.5l2.5 2.5L7 15.5" />
    <path d="M12.5 15.5h4" />
  </Svg>
);

export const IconClock = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.4" />
    <path d="M12 7.6V12l3 1.8" />
  </Svg>
);

export const IconMonitor = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3" y="4" width="18" height="12.5" rx="2" />
    <path d="M9 20.5h6" />
    <path d="M12 16.5v4" />
  </Svg>
);

export const IconPhone = (p: IconProps) => (
  <Svg {...p}>
    <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
    <path d="M10.5 18.5h3" />
  </Svg>
);

export const IconWallet = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3.5 7.5a2 2 0 012-2h12a2 2 0 012 2v9a2 2 0 01-2 2h-12a2 2 0 01-2-2v-9z" />
    <path d="M15 12h4.5" />
    <circle cx="15.5" cy="12" r="0.4" />
  </Svg>
);

export const IconPalette = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3a9 9 0 100 18c1.4 0 2-.8 2-1.8 0-.9-.6-1.4-.6-2.2 0-1 .8-1.8 2-1.8H17a4.5 4.5 0 004.5-4.5C21.5 6.2 17.2 3 12 3z" />
    <circle cx="7.6" cy="10.4" r="1" />
    <circle cx="11" cy="7.3" r="1" />
    <circle cx="15.4" cy="8" r="1" />
  </Svg>
);

export const IconTray = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3.5 13.5L6 5.5h12l2.5 8" />
    <path d="M3.5 13.5h5l1.5 2.5h4l1.5-2.5h5v3a2 2 0 01-2 2h-13a2 2 0 01-2-2v-3z" />
  </Svg>
);

export const IconDownload = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3.5v11" />
    <path d="M7.5 10L12 14.5 16.5 10" />
    <path d="M4 17.5v1a2 2 0 002 2h12a2 2 0 002-2v-1" />
  </Svg>
);

export const IconFlow = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 6c6 0 6 6 10 6h6" />
    <path d="M4 18c6 0 6-6 10-6" />
    <circle cx="4" cy="6" r="1.4" />
    <circle cx="4" cy="18" r="1.4" />
    <circle cx="20" cy="12" r="1.4" />
  </Svg>
);
import React, { ReactNode } from 'react';
import SvgIcon, { SvgIconProps } from '@mui/material/SvgIcon';

export type IconName =
  'arrowRight' | 'building' | 'database' | 'doctor' | 'logout' | 'menu';

export interface IconProps extends SvgIconProps {
  name: IconName;
}

export function Icon({ name, sx, ...props }: IconProps) {
  const paths: Record<IconName, ReactNode> = {
    arrowRight: <path d="m9 18 6-6-6-6" />,
    building: (
      <>
        <path d="M3 21h18" />
        <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
        <path d="M9 8h1M14 8h1M9 12h1M14 12h1M10 21v-5h4v5" />
      </>
    ),
    database: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
        <path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
      </>
    ),
    doctor: (
      <>
        <circle cx="12" cy="7" r="4" />
        <path d="M5 21v-2a7 7 0 0 1 14 0v2M9 14l3 4 3-4" />
        <path d="M12 18v3" />
      </>
    ),
    logout: (
      <>
        <path d="M10 17l5-5-5-5M15 12H3" />
        <path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5" />
      </>
    ),
    menu: (
      <>
        <rect x="4" y="4" width="6" height="6" rx="1" />
        <rect x="14" y="4" width="6" height="6" rx="1" />
        <rect x="4" y="14" width="6" height="6" rx="1" />
        <rect x="14" y="14" width="6" height="6" rx="1" />
      </>
    ),
  };

  return (
    <SvgIcon
      aria-hidden="true"
      viewBox="0 0 24 24"
      sx={{
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.8,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        fontSize: '1.4rem',
        ...sx,
      }}
      {...props}
    >
      {paths[name]}
    </SvgIcon>
  );
}

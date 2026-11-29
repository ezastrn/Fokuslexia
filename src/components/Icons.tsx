import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const baseProps: IconProps = {
  width: 18,
  height: 18,
  viewBox: '0 0 20 20',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export function BrandLogo() {
  return (
    <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect width="36" height="36" rx="10" fill="#222428" />
      <rect x="8" y="9" width="20" height="4" rx="2" fill="#FFFFFF" />
      <rect x="8" y="16" width="14" height="4" rx="2" fill="#D7F561" />
      <rect x="8" y="23" width="17" height="4" rx="2" fill="#FFFFFF" />
    </svg>
  );
}

export function ReaderIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <rect x="3" y="3.5" width="14" height="13" rx="2.5" />
      <line x1="6.5" y1="7.5" x2="13.5" y2="7.5" />
      <line x1="6.5" y1="10.5" x2="11.5" y2="10.5" />
      <line x1="6.5" y1="13.5" x2="12.5" y2="13.5" />
    </svg>
  );
}

export function SlidersIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <line x1="3" y1="6" x2="17" y2="6" />
      <circle cx="7.5" cy="6" r="2" fill="currentColor" stroke="none" />
      <line x1="3" y1="10.5" x2="17" y2="10.5" />
      <circle cx="13" cy="10.5" r="2" fill="currentColor" stroke="none" />
      <line x1="3" y1="15" x2="17" y2="15" />
      <circle cx="9" cy="15" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function PdfFallbackIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M5 3.5h6.5L15 7v9.5a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 4 16.5v-11.5A1.5 1.5 0 0 1 5.5 3.5Z" />
      <path d="M11.5 3.5V7H15" />
      <line x1="7" y1="11" x2="12.5" y2="11" />
      <line x1="7" y1="14" x2="10.5" y2="14" />
    </svg>
  );
}

export function ArchitectureIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <rect x="3" y="3.5" width="6" height="5.5" rx="1.5" />
      <rect x="11" y="3.5" width="6" height="5.5" rx="1.5" />
      <rect x="3" y="11" width="14" height="5.5" rx="1.5" />
    </svg>
  );
}

export function ShieldLocalIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M10 2.5 16 5v4.5c0 4-2.5 6.8-6 8-3.5-1.2-6-4-6-8V5l6-2.5Z" />
      <path d="m7.5 10 1.8 1.8 3.5-3.6" />
    </svg>
  );
}

export function KeyboardIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <rect x="2.5" y="5" width="15" height="10" rx="2" />
      <line x1="5.5" y1="8.5" x2="7" y2="8.5" />
      <line x1="9.25" y1="8.5" x2="10.75" y2="8.5" />
      <line x1="13" y1="8.5" x2="14.5" y2="8.5" />
      <line x1="6.5" y1="12" x2="13.5" y2="12" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <line x1="3.5" y1="6" x2="16.5" y2="6" />
      <line x1="3.5" y1="10" x2="16.5" y2="10" />
      <line x1="3.5" y1="14" x2="16.5" y2="14" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <line x1="5" y1="5" x2="15" y2="15" />
      <line x1="15" y1="5" x2="5" y2="15" />
    </svg>
  );
}

export function CheckCircleIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <circle cx="10" cy="10" r="7.25" />
      <path d="m7 10.2 2 2 4-4.2" />
    </svg>
  );
}

export function AlertIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M10 3.2 17 15.8H3L10 3.2Z" />
      <line x1="10" y1="8" x2="10" y2="11.5" />
      <circle cx="10" cy="13.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FocusTargetIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <line x1="3.5" y1="5.5" x2="16.5" y2="5.5" opacity="0.45" />
      <rect x="3" y="8.2" width="14" height="3.6" rx="1.2" />
      <line x1="3.5" y1="14.5" x2="16.5" y2="14.5" opacity="0.45" />
    </svg>
  );
}

export function ResetIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M4.5 9.5a5.5 5.5 0 1 1 1.4 3.7" />
      <path d="M4.5 5.5v4h4" />
    </svg>
  );
}

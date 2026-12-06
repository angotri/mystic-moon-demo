import type { SVGProps } from "react";

export function SparkleStar({ className = "w-4 h-4", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
    </svg>
  );
}

export function CrescentMoon({ className = "w-6 h-6", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M20.2 14.8A8.5 8.5 0 0 1 9.2 3.8a8.5 8.5 0 1 0 11 11Z" />
      <path d="M17.5 4.5v2M16.5 5.5h2" />
    </svg>
  );
}

export function TarotCardIcon({ className = "w-7 h-7", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="5" y="2.5" width="14" height="19" rx="2" />
      <rect x="7.5" y="5" width="9" height="14" rx="1" strokeOpacity={0.55} />
      <path d="M12 8.5l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1 1-2.5Z" />
    </svg>
  );
}

export function CandleIcon({ className = "w-7 h-7", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 3c1.6 1.8 2 3.3 0 5-2-1.7-1.6-3.2 0-5Z" />
      <path d="M12 8v2" />
      <rect x="7.5" y="10" width="9" height="10.5" rx="1.5" />
      <path d="M7.5 13.5c1.5.8 3 .8 4.5 0s3-.8 4.5 0" strokeOpacity={0.6} />
    </svg>
  );
}

export function CrystalBraceletIcon({
  className = "w-7 h-7",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="12" cy="5.5" r="2" />
      <circle cx="17.5" cy="8.5" r="2" />
      <circle cx="17.5" cy="15.5" r="2" />
      <circle cx="12" cy="18.5" r="2" />
      <circle cx="6.5" cy="15.5" r="2" />
      <circle cx="6.5" cy="8.5" r="2" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "w-5 h-5", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M9.2 8.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c.7 1.2 1.7 2.2 2.9 2.9l.6-.5c.2-.2.4-.2.6-.1l1.7.7c.3.1.4.3.4.5v.5c0 .3 0 .5-.4.7-.6.3-1.9.5-3.6-.3-1.8-.8-3.4-2.4-4.2-4.2-.8-1.7-.6-3-.3-3.6Z" />
    </svg>
  );
}

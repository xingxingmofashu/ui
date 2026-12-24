export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 512 512"
      className={className}
    >
      <defs>
        <clipPath id="playground-brand-icon-clip">
          <rect width="512" height="512" rx="118" />
        </clipPath>
      </defs>
      <g clipPath="url(#playground-brand-icon-clip)">
        <rect width="512" height="512" fill="#6C4DFF" />
        <circle cx="160" cy="150" r="220" fill="#19C3FF" />
        <circle cx="380" cy="390" r="210" fill="#FF5C8A" />
      </g>
      <rect
        x="2"
        y="2"
        width="508"
        height="508"
        rx="116"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.2"
        strokeWidth="4"
      />
      <rect
        x="122"
        y="122"
        width="268"
        height="268"
        rx="72"
        fill="#ffffff"
        fillOpacity="0.3"
      />
      <rect
        x="122"
        y="122"
        width="268"
        height="268"
        rx="72"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.95"
        strokeWidth="8"
      />
      <path
        d="M154 336 C222 316 292 310 358 256"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.55"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <ellipse
        cx="190"
        cy="188"
        rx="46"
        ry="22"
        transform="rotate(-34 190 188)"
        fill="#ffffff"
        fillOpacity="0.55"
      />
    </svg>
  );
}

export function LogoMark({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <defs>
        <linearGradient id="sdlogo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="url(#sdlogo-g)" />
      <circle cx="16" cy="9.5" r="3" fill="white" />
      <path
        d="M16 12.5v3M16 15.5 9 19.5M16 15.5l7 4"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="5.5" y="20" width="7" height="6.5" rx="2" fill="white" />
      <rect x="19.5" y="20" width="7" height="6.5" rx="2" fill="white" />
    </svg>
  );
}

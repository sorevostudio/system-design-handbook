export function LogoMark({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="8" className="fill-fd-primary" />
      <circle cx="16" cy="9.5" r="3" className="fill-fd-primary-foreground" />
      <path
        d="M16 12.5v3M16 15.5 9 19.5M16 15.5l7 4"
        className="stroke-fd-primary-foreground"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <rect
        x="5.5"
        y="20"
        width="7"
        height="6.5"
        rx="2"
        className="fill-fd-primary-foreground"
      />
      <rect
        x="19.5"
        y="20"
        width="7"
        height="6.5"
        rx="2"
        className="fill-fd-primary-foreground"
      />
    </svg>
  );
}

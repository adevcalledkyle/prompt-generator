interface AlertIconProps {
  readonly on: boolean;
  readonly className?: string;
}

export default function AlertIcon({ on, className }: AlertIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 8a6 6 0 0 1 12 0c0 3.2 1 5 2 6H4c1-1 2-2.8 2-6Z" />
      <path d="M9.5 19a2.5 2.5 0 0 0 5 0" />
      {!on ? <path d="M3 3l18 18" /> : null}
    </svg>
  );
}

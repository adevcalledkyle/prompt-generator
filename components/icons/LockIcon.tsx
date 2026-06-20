interface LockIconProps {
  readonly locked: boolean;
  readonly className?: string;
}

export default function LockIcon({ locked, className }: LockIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="10"
      height="10"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="11" width="16" height="10" rx="2" />
      {locked ? <path d="M8 11V7a4 4 0 0 1 8 0v4" /> : <path d="M8 11V7a4 4 0 0 1 7-2.5" />}
    </svg>
  );
}

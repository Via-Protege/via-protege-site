/** Placeholder VP monogram until the final logo artwork is ready. Keep in sync with public/logo.svg. */
export function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="60" height="60" rx="13" fill="#4B1D78" stroke="#D4AF37" strokeWidth="3" />
      <path
        d="M12 19l10 26 10-26M39 45V19h6a7.5 7.5 0 0 1 0 15h-6"
        fill="none"
        stroke="#D4AF37"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

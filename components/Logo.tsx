/** Slanted cellar doors with warm light showing through the gap. Keep in sync with public/logo.svg. */
export function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="60" height="60" rx="13" fill="#1C1C1E" stroke="#D4AF37" strokeWidth="3" />
      <path d="M20 14h24l11 36H9Z" fill="#D4AF37" />
      <path d="M22.2 17.5h7.3L27.6 46.5H13.4Z" fill="#1C1C1E" />
      <path d="M34.5 17.5h7.3l8.8 29H36.4Z" fill="#1C1C1E" />
      <circle cx="24.6" cy="33" r="1.9" fill="#D4AF37" />
      <circle cx="39.4" cy="33" r="1.9" fill="#D4AF37" />
    </svg>
  );
}

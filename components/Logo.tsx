export function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <path d="M32 3 59 11v19c0 16.5-11.4 27.6-27 31C16.4 57.6 5 46.5 5 30V11Z" fill="#D4AF37" />
      <path d="M32 8.5 54 15v15c0 13.4-9 22.6-22 25.6C19 52.6 10 43.4 10 30V15Z" fill="#1C1C1E" />
      <path d="M19 18h5.2L32 38.5 39.8 18H45L34.6 44h-5.2Z" fill="#D4AF37" />
      <circle cx="32" cy="27" r="3.4" fill="#1C1C1E" />
      <path d="M30.4 28.5h3.2l1 6.5h-5.2Z" fill="#1C1C1E" />
    </svg>
  );
}

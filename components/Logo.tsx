/* Default emblem: an "MT" monogram inside a shield. Replace via Admin > Settings > logo URL. */
export function Logo({ logoUrl, size = 40 }: { logoUrl?: string; size?: number }) {
  if (logoUrl) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={logoUrl} alt="" width={size} height={size} className="object-contain" style={{ width: size, height: size }} />;
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden>
      <defs>
        <linearGradient id="lg1" x1="0" y1="0" x2="64" y2="64"><stop stopColor="var(--accent)" /><stop offset="1" stopColor="var(--primary)" /></linearGradient>
      </defs>
      <path d="M32 3 56 12v20c0 14-10 24-24 29C18 56 8 46 8 32V12L32 3Z" fill="#0b0b0e" stroke="url(#lg1)" strokeWidth="2.5" />
      <path d="M18 43V23l7.5 10L32 23l6.5 10L46 23v20" stroke="url(#lg1)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Original, procedurally drawn "Los Santos at dusk" illustration (no third-party imagery). */
function rng(seed: number) {
  let s = Math.imul(seed + 1, 2654435761) >>> 0;
  const next = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < 6; i++) next(); // warm-up: consecutive seeds would otherwise be correlated
  return next;
}

function Skyline({ seed, base, minH, maxH, fill, windows }: { seed: number; base: number; minH: number; maxH: number; fill: string; windows?: boolean }) {
  const r = rng(seed);
  const items: React.ReactNode[] = [];
  let x = -20;
  let i = 0;
  while (x < 1460) {
    const w = 28 + r() * 70;
    const h = minH + r() * (maxH - minH);
    items.push(<rect key={"b" + i} x={x} y={base - h} width={w} height={h + 2} fill={fill} />);
    if (r() > 0.78) items.push(<rect key={"a" + i} x={x + w / 2 - 1} y={base - h - 28} width={2} height={28} fill={fill} />);
    if (windows) {
      for (let wy = base - h + 10; wy < base - 8; wy += 14)
        for (let wx = x + 6; wx < x + w - 8; wx += 11)
          if (r() > 0.82) items.push(<rect key={`w${i}-${wx}-${wy}`} x={wx} y={wy} width={4} height={6} fill="#ffcf7a" opacity={0.35 + r() * 0.5} />);
    }
    x += w + (r() > 0.6 ? 6 : 0);
    i++;
  }
  return <>{items}</>;
}

function Palm({ x, h, flip }: { x: number; h: number; flip?: boolean }) {
  const s = flip ? -1 : 1;
  return (
    <g transform={`translate(${x} 760)`} fill="#050507" stroke="#050507">
      <path d={`M0 0 C ${6 * s} ${-h * 0.4}, ${-4 * s} ${-h * 0.75}, ${8 * s} ${-h}`} strokeWidth="7" fill="none" strokeLinecap="round" />
      {[-70, -40, -12, 14, 42, 72].map((a, i) => (
        <path key={i} transform={`translate(${8 * s} ${-h}) rotate(${a})`} d="M0 0 C 30 -30, 80 -30, 120 6 C 80 -12, 30 -8, 0 0Z" />
      ))}
    </g>
  );
}

export function HeroArt() {
  return (
    <svg className="absolute inset-0 size-full" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0e0818" />
          <stop offset=".4" stopColor="#3b1233" />
          <stop offset=".7" stopColor="#b23a30" />
          <stop offset="1" stopColor="#f2a64c" />
        </linearGradient>
        <radialGradient id="sun" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#ffd9a0" stopOpacity=".95" />
          <stop offset=".35" stopColor="#ff9a4d" stopOpacity=".5" />
          <stop offset="1" stopColor="#ff6a3d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#15111a" /><stop offset="1" stopColor="#050507" /></linearGradient>
      </defs>
      <rect width="1440" height="800" fill="url(#sky)" />
      {Array.from({ length: 60 }).map((_, i) => {
        const r = rng(i + 7);
        return <circle key={i} cx={r() * 1440} cy={r() * 330} r={r() * 1.3 + 0.3} fill="#fff" opacity={0.2 + r() * 0.6} />;
      })}
      <circle cx="720" cy="560" r="330" fill="url(#sun)" />
      <circle cx="720" cy="575" r="86" fill="#ffd7a0" opacity=".9" />
      <g opacity=".55"><Skyline seed={3} base={690} minH={60} maxH={230} fill="#4a1a33" /></g>
      <g><Skyline seed={11} base={720} minH={40} maxH={190} fill="#1d0e1a" windows /></g>
      <g><Skyline seed={29} base={760} minH={20} maxH={130} fill="#08060b" windows /></g>
      <rect y="740" width="1440" height="60" fill="url(#road)" />
      <g stroke="#e08a3c" strokeOpacity=".25"><path d="M0 765H1440" /></g>
      <g stroke="#ffc46b" strokeOpacity=".5" strokeWidth="2" strokeDasharray="30 40"><path d="M0 782H1440" /></g>
      <Palm x={90} h={330} />
      <Palm x={210} h={230} flip />
      <Palm x={1290} h={360} flip />
      <Palm x={1190} h={250} />
    </svg>
  );
}

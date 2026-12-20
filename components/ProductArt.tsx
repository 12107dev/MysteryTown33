import { Icon } from "./Icon";

/** Product artwork: generated from the product's accent color + icon (or a custom image URL set in the admin). */
export function ProductArt({ icon, accent, imageUrl, label, tall }: { icon: string; accent: string; imageUrl?: string; label?: string; tall?: boolean }) {
  return (
    <div className={`relative isolate overflow-hidden ${tall ? "aspect-[16/10]" : "h-44"} grain`} style={{ background: `radial-gradient(120% 90% at 20% 0%, ${accent}55, transparent 60%), linear-gradient(160deg, #1d1d23, #0c0c0f)` }}>
      {imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={imageUrl} alt={label ?? ""} className="absolute inset-0 size-full object-cover" />
      ) : (
        <>
          <svg className="absolute inset-0 size-full opacity-[.18]" aria-hidden>
            <defs><pattern id={"p" + accent.slice(1)} width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0H26" stroke={accent} strokeWidth="1" /></pattern></defs>
            <rect width="100%" height="100%" fill={`url(#p${accent.slice(1)})`} />
          </svg>
          <div className="absolute -end-6 -top-6 opacity-[.13]" style={{ color: accent }}><Icon name={icon} size={tall ? 260 : 190} strokeWidth={1} /></div>
          <div className="absolute inset-0 grid place-items-center">
            <div className="grid size-20 place-items-center rounded-3xl border border-white/10 bg-black/40 shadow-2xl backdrop-blur" style={{ color: accent, boxShadow: `0 0 60px -10px ${accent}` }}>
              <Icon name={icon} size={38} />
            </div>
          </div>
        </>
      )}
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-card to-transparent" />
    </div>
  );
}

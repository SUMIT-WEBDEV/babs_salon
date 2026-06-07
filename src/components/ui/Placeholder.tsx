type Aspect = "square" | "video" | "portrait" | "wide" | "auto";

const aspectClass: Record<Aspect, string> = {
  square: "aspect-square",
  video: "aspect-video",
  portrait: "aspect-[3/4]",
  wide: "aspect-[21/9]",
  auto: "",
};

/**
 * Labelled image placeholder used everywhere a real photo will go later.
 *
 * To swap in a real image, replace this component at the call site with:
 *   <Image src="/your-image.jpg" alt="<same label>" fill sizes="..." className="object-cover" />
 * The `label` doubles as the future alt text, and the enforced aspect ratio
 * means there is ZERO layout shift when the real image drops in.
 */
export default function Placeholder({
  label,
  aspect = "square",
  rounded = "rounded-card",
  className = "",
}: {
  label: string;
  aspect?: Aspect;
  rounded?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={`relative flex items-center justify-center overflow-hidden border border-dashed border-gold/30 bg-charcoal-soft ${aspectClass[aspect]} ${rounded} ${className}`}
    >
      {/* subtle diagonal sheen */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background:
            "linear-gradient(135deg, rgba(201,168,106,0.08), transparent 55%)",
        }}
      />
      <span className="absolute right-3 top-3 rounded-full border border-gold/40 px-2 py-0.5 text-[10px] font-medium uppercase tracking-widest text-gold/70">
        Img
      </span>
      <div className="px-4 text-center">
        <p className="font-serif text-sm text-cream/70">{label}</p>
        <p className="mt-1 text-[11px] uppercase tracking-widest text-muted/60">
          Add image
        </p>
      </div>
    </div>
  );
}

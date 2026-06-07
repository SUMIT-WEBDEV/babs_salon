import { siteConfig } from "@/lib/siteConfig";

/**
 * Text wordmark for the salon. Replace with an <Image> logo later if desired.
 * Splits the name so the first word is emphasised; adds a small gold dot accent.
 */
export default function Wordmark({
  className = "",
  onDark = true,
}: {
  className?: string;
  onDark?: boolean;
}) {
  const [first, ...rest] = siteConfig.name.split(" ");
  return (
    <span
      className={`inline-flex items-baseline gap-1 font-serif text-2xl tracking-wide ${className}`}
    >
      <span className={onDark ? "text-cream" : "text-charcoal"}>{first}</span>
      {rest.length > 0 && (
        <span className="text-gold">{rest.join(" ")}</span>
      )}
      <span className="text-gold">.</span>
    </span>
  );
}

import Reveal from "./Reveal";

/**
 * Eyebrow + serif title with an optional script-font accent word.
 * Pass `scriptWord` to render the trailing accent (e.g. "Beauty") in gold script,
 * or embed it manually by leaving `title` and using `scriptWord`.
 */
export default function SectionHeading({
  eyebrow,
  title,
  scriptWord,
  align = "left",
  className = "",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  scriptWord?: string;
  align?: "left" | "center";
  className?: string;
  /** Use on light (cream) panels so text colours invert. */
  light?: boolean;
}) {
  const alignment = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <Reveal className={`flex flex-col ${alignment} ${className}`}>
      {eyebrow && (
        <span
          className={`mb-3 text-xs font-semibold uppercase tracking-[0.3em] ${
            light ? "text-gold-bright" : "text-gold"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl leading-tight sm:text-4xl md:text-5xl ${
          light ? "text-charcoal" : "text-cream"
        }`}
      >
        {title}
        {scriptWord && (
          <>
            {" "}
            <span className="font-script font-normal text-gold">
              {scriptWord}
            </span>
          </>
        )}
      </h2>
      <span
        aria-hidden
        className={`mt-5 block h-px w-20 ${
          align === "center" ? "mx-auto" : ""
        } bg-gradient-to-r from-gold to-transparent`}
      />
    </Reveal>
  );
}

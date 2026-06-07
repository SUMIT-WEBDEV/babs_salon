import type { ReactNode } from "react";

type Variant = "gold" | "outline" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-medium uppercase tracking-widest transition-all duration-300 rounded-pill whitespace-nowrap";

const variants: Record<Variant, string> = {
  gold: "bg-gold text-charcoal hover:bg-gold-bright hover:shadow-gold hover:-translate-y-0.5",
  outline:
    "border border-gold/60 text-cream hover:border-gold hover:bg-gold/10 hover:-translate-y-0.5",
  ghost: "text-cream hover:text-gold",
};

const sizes: Record<Size, string> = {
  md: "px-6 py-3 text-xs",
  lg: "px-8 py-4 text-sm",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

type AnchorProps = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: never;
  type?: never;
};

type ButtonProps = CommonProps & {
  href?: undefined;
  type?: "button" | "submit";
  onClick?: () => void;
};

export default function Button(props: AnchorProps | ButtonProps) {
  const {
    children,
    variant = "gold",
    size = "md",
    className = "",
  } = props;
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if ("href" in props && props.href !== undefined) {
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel}
        className={cls}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      className={cls}
    >
      {children}
    </button>
  );
}

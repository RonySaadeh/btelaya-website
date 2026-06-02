interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
  onClick?: () => void;
}

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-sans text-xs font-medium tracking-[0.2em] uppercase transition-all duration-300 px-8 py-4";

  const variants = {
    primary: "bg-wine text-cream hover:bg-wine-dark border border-wine hover:border-wine-dark",
    outline: "bg-transparent text-charcoal border border-charcoal hover:bg-charcoal hover:text-cream",
    ghost: "bg-transparent text-cream border border-cream/40 hover:border-tan hover:text-tan",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}

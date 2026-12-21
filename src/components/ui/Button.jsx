import { Link } from "react-router-dom";

const variants = {
  primary: "bg-maroon-800 text-white hover:bg-maroon-700 shadow-sm hover:shadow-gold",
  gold: "bg-gold-500 text-maroon-950 hover:bg-gold-400 shadow-gold",
  outline: "border border-maroon-800 text-maroon-800 hover:bg-maroon-800 hover:text-white",
  ghost: "text-maroon-800 hover:bg-maroon-800/5",
  light: "bg-white/10 text-white border border-white/30 hover:bg-white/20 backdrop-blur",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  to,
  href,
  className = "",
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-300 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

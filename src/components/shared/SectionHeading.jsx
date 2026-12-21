export default function SectionHeading({ eyebrow, title, subtitle, align = "center", dark = false }) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-2xl ${alignClass}`}>
      {eyebrow && (
        <p className={`text-xs font-semibold uppercase tracking-[0.3em] ${dark ? "text-gold-400" : "text-burgundy-600"}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl ${dark ? "text-white" : "text-charcoal-900"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed ${dark ? "text-white/75" : "text-charcoal-500"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

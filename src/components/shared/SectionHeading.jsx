export default function SectionHeading({ eyebrow, title, subtitle, align = "center", dark = false }) {
  const centered = align === "center";
  return (
    <div className={`flex max-w-2xl flex-col ${centered ? "mx-auto items-center text-center" : "items-start text-left"}`}>
      {eyebrow && (
        <div className={`flex items-center gap-4 ${centered ? "justify-center" : ""}`}>
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold-500" />
          <p className={`text-xs font-semibold uppercase tracking-[0.3em] ${dark ? "text-gold-400" : "text-burgundy-600"}`}>
            {eyebrow}
          </p>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold-500" />
        </div>
      )}
      <h2 className={`font-display text-3xl font-semibold leading-tight sm:text-4xl ${dark ? "text-white" : "text-charcoal-900"} ${eyebrow ? "mt-3" : ""}`}>
        {title}
      </h2>
      <div className={`mt-3 h-px w-24 bg-gradient-to-r from-gold-500 to-gold-300 ${centered ? "mx-auto" : ""}`} />
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed ${dark ? "text-white/75" : "text-charcoal-500"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

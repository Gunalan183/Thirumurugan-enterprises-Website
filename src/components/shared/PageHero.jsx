import { Link, useParams } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function PageHero({ title, subtitle, crumbs = [] }) {
  const { t } = useLanguage();
  const { lang } = useParams();
  const base = `/${lang}`;

  return (
    <section className="relative overflow-hidden bg-maroon-800">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(198,165,107,0.15),transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-28 sm:px-6 lg:px-8 lg:pb-16 lg:pt-32">
        <nav aria-label={t("common.breadcrumb")} className="mb-4 flex items-center gap-1.5 text-xs text-white/60">
          <Link to={base} className="flex items-center gap-1 transition-colors hover:text-gold-400">
            <Home size={13} /> {t("common.home")}
          </Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1.5">
              <ChevronRight size={13} />
              {c.to ? (
                <Link to={c.to} className="transition-colors hover:text-gold-400">{c.label}</Link>
              ) : (
                <span className="text-gold-400">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <h1 className="font-display text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-base text-white/75 sm:text-lg">{subtitle}</p>}
      </div>
    </section>
  );
}

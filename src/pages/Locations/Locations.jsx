import { Link, useParams } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { INITIAL_LOCATIONS } from "../../constants/business";
import { useProperties } from "../../hooks/useProperties";
import PageHero from "../../components/shared/PageHero";
import Reveal from "../../components/animations/Reveal";
import PropertyCard from "../../components/properties/PropertyCard";
import Button from "../../components/ui/Button";
import { usePageTitle } from "../../hooks/usePageTitle";

export default function Locations({ highlightSlug }) {
  const { lang, t } = useLanguage();
  const { lang: routeLang } = useParams();
  const base = `/${routeLang || lang}`;
  const { properties } = useProperties();
  const locT = t("locations.areas");
  const locations = INITIAL_LOCATIONS.map((l) => ({
    ...l,
    properties: properties.filter((p) => p.locationSlug === l.slug),
  }));
  usePageTitle(
    lang === "ta" ? "சேவை பகுதிகள் | Thirumurugan Enterprises" : "Locations We Serve | Thirumurugan Enterprises"
  );

  return (
    <div className="bg-ivory-100 pb-20">
      <PageHero title={t("locations.title")} subtitle={t("locations.subtitle")} crumbs={[{ label: t("nav.locations") }]} />

      <div className="mx-auto max-w-7xl space-y-16 px-4 pt-16 sm:px-6 lg:px-8">
        {locations.map((loc, idx) => {
          const info = locT[loc.slug] || {};
          const featured = loc.properties.filter((p) => p.isFeatured).slice(0, 3);
          return (
            <section
              key={loc.slug}
              id={loc.slug}
              className={`grid items-start gap-10 rounded-3xl p-4 transition-shadow lg:grid-cols-2 ${
                highlightSlug === loc.slug ? "bg-gold-500/5 ring-1 ring-gold-500/40" : ""
              }`}
            >
              <Reveal className={idx % 2 === 1 ? "lg:order-2" : ""}>
                <div className="rounded-3xl bg-gradient-to-br from-maroon-800 to-maroon-950 p-8 text-white">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-500 text-maroon-950">
                    <MapPin size={26} />
                  </span>
                  <h2 className="mt-5 font-display text-3xl font-semibold">
                    {lang === "ta" ? info.name || loc.name : loc.name}
                  </h2>
                  <p className="mt-4 leading-relaxed text-white/80">{info.intro}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      to={`${base}/properties?location=${loc.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-bold text-maroon-950 transition hover:bg-gold-400"
                    >
                      {t("locations.viewProperties")} <ArrowRight size={15} />
                    </Link>
                    <Button to={`${base}/contact`} variant="light" size="sm">
                      {t("common.contactUs")}
                    </Button>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1} className={idx % 2 === 1 ? "lg:order-1" : ""}>
                {featured.length > 0 ? (
                  <div className="grid gap-5 sm:grid-cols-2">
                    {featured.map((p) => (
                      <PropertyCard key={p.slug} property={p} />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-warmgrey-300 bg-white p-8 text-center text-sm text-charcoal-500">
                    {t("locations.contactForArea")}
                  </div>
                )}
              </Reveal>
            </section>
          );
        })}
      </div>
    </div>
  );
}

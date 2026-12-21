import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { filterPropertyList } from "../../services/properties";
import { useProperties } from "../../hooks/useProperties";
import PropertyCard from "../../components/properties/PropertyCard";
import PropertyFilters from "../../components/properties/PropertyFilters";
import PageHero from "../../components/shared/PageHero";
import DevDataNotice from "../../components/shared/DevDataNotice";
import Reveal from "../../components/animations/Reveal";
import { usePageTitle } from "../../hooks/usePageTitle";

const EMPTY_FILTERS = {
  listingType: "all",
  propertyType: "all",
  locationSlug: "all",
  minPrice: "",
  maxPrice: "",
  minArea: "",
  maxArea: "",
  areaUnit: "sqft",
  status: "all",
};

export default function Properties() {
  const { lang, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState(() => ({
    ...EMPTY_FILTERS,
    locationSlug: searchParams.get("location") || "all",
    propertyType: searchParams.get("type") || "all",
    listingType: searchParams.get("purpose") || "all",
  }));
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const { properties, source } = useProperties();
  const results = useMemo(() => filterPropertyList(properties, filters), [properties, filters]);

  usePageTitle(
    lang === "ta" ? "சொத்துக்கள் | Thirumurugan Enterprises" : "Properties | Thirumurugan Enterprises",
    lang === "ta" ? "செய்யூர், செங்கல்பட்டில் விற்பனை மற்றும் வாடகை சொத்துக்கள்." : "Properties for sale and rent in Cheyyur and Chengalpattu."
  );

  const filterPanel = (
    <div className="rounded-2xl border border-warmgrey-300/60 bg-white p-6 shadow-card">
      <h2 className="mb-5 font-display text-lg font-semibold text-charcoal-900">{t("properties.filtersTitle")}</h2>
      <PropertyFilters filters={filters} onChange={setFilters} />
    </div>
  );

  return (
    <div className="bg-ivory-100 pb-20">
      <PageHero
        title={t("properties.title")}
        subtitle={t("properties.subtitle")}
        crumbs={[{ label: t("properties.title") }]}
      />
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <DevDataNotice visible={source === "dev"} />
        <div className="lg:grid lg:grid-cols-[280px_1fr] lg:gap-8">
          {/* Desktop filters */}
          <aside className="hidden lg:block">
            <div className="sticky top-28">{filterPanel}</div>
          </aside>

          {/* Mobile filter toggle */}
          <div className="mb-4 lg:hidden">
            <button
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="flex items-center gap-2 rounded-full border border-maroon-800 px-5 py-2.5 text-sm font-semibold text-maroon-800"
            >
              <SlidersHorizontal size={16} />
              {mobileFiltersOpen ? t("common.hideFilters") : t("common.showFilters")}
            </button>
            {mobileFiltersOpen && <div className="mt-4">{filterPanel}</div>}
          </div>

          {/* Results */}
          <div>
            <p className="mb-6 text-sm text-charcoal-500">
              <span className="font-semibold text-maroon-800">{results.length}</span> {t("common.resultsFound")}
            </p>
            {results.length > 0 ? (
              <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((p, i) => (
                  <Reveal key={p.slug} delay={(i % 3) * 0.08}>
                    <PropertyCard property={p} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-warmgrey-300 bg-white p-14 text-center">
                <p className="font-display text-xl font-semibold text-charcoal-900">{t("common.noResults")}</p>
                <button
                  onClick={() => setFilters(EMPTY_FILTERS)}
                  className="mt-4 rounded-full bg-maroon-800 px-6 py-2.5 text-sm font-semibold text-white hover:bg-maroon-700"
                >
                  {t("common.clearFilters")}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

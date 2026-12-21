import { useLanguage } from "../../context/LanguageContext";
import { PROPERTY_TYPES, LISTING_TYPES, INITIAL_LOCATIONS } from "../../constants/business";

const inputCls =
  "w-full rounded-lg border border-warmgrey-300 bg-white px-3 py-2.5 text-sm text-charcoal-900 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500";
const labelCls = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-charcoal-500";

export default function PropertyFilters({ filters, onChange }) {
  const { lang, t } = useLanguage();
  const set = (key, value) => onChange({ ...filters, [key]: value });

  return (
    <div className="space-y-5">
      {/* Purpose */}
      <div>
        <label className={labelCls}>{t("common.purpose")}</label>
        <select className={inputCls} value={filters.listingType} onChange={(e) => set("listingType", e.target.value)}>
          <option value="all">{t("common.all")}</option>
          {LISTING_TYPES.map((l) => (
            <option key={l.id} value={l.id}>{lang === "ta" ? l.ta : l.en}</option>
          ))}
        </select>
      </div>

      {/* Type */}
      <div>
        <label className={labelCls}>{t("common.type")}</label>
        <select className={inputCls} value={filters.propertyType} onChange={(e) => set("propertyType", e.target.value)}>
          <option value="all">{t("common.all")}</option>
          {PROPERTY_TYPES.map((p) => (
            <option key={p.id} value={p.id}>{lang === "ta" ? p.ta : p.en}</option>
          ))}
        </select>
      </div>

      {/* Location */}
      <div>
        <label className={labelCls}>{t("common.location")}</label>
        <select className={inputCls} value={filters.locationSlug} onChange={(e) => set("locationSlug", e.target.value)}>
          <option value="all">{t("common.all")}</option>
          {INITIAL_LOCATIONS.map((l) => (
            <option key={l.slug} value={l.slug}>{lang === "ta" ? taName(l.slug) : l.name}</option>
          ))}
        </select>
      </div>

      {/* Price */}
      <div>
        <label className={labelCls}>{t("common.price")}</label>
        <div className="grid grid-cols-2 gap-2">
          <input type="number" min="0" placeholder={t("properties.minPrice")} className={inputCls} value={filters.minPrice} onChange={(e) => set("minPrice", e.target.value)} />
          <input type="number" min="0" placeholder={t("properties.maxPrice")} className={inputCls} value={filters.maxPrice} onChange={(e) => set("maxPrice", e.target.value)} />
        </div>
      </div>

      {/* Area */}
      <div>
        <label className={labelCls}>{t("common.area")}</label>
        <div className="grid grid-cols-3 gap-2">
          <input type="number" min="0" placeholder={t("properties.minArea")} className={inputCls} value={filters.minArea} onChange={(e) => set("minArea", e.target.value)} />
          <input type="number" min="0" placeholder={t("properties.maxArea")} className={inputCls} value={filters.maxArea} onChange={(e) => set("maxArea", e.target.value)} />
          <select className={inputCls} value={filters.areaUnit} onChange={(e) => set("areaUnit", e.target.value)}>
            <option value="sqft">{t("properties.sqft")}</option>
            <option value="cents">{t("properties.cents")}</option>
            <option value="acre">{t("properties.acre")}</option>
            <option value="sqm">{t("properties.sqm")}</option>
          </select>
        </div>
      </div>

      {/* Status */}
      <div>
        <label className={labelCls}>{t("common.status")}</label>
        <select className={inputCls} value={filters.status} onChange={(e) => set("status", e.target.value)}>
          <option value="all">{t("common.all")}</option>
          {Object.entries(t("properties.statusOptions")).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
      </div>

      <button
        onClick={() => onChange({ listingType: "all", propertyType: "all", locationSlug: "all", minPrice: "", maxPrice: "", minArea: "", maxArea: "", areaUnit: "sqft", status: "all" })}
        className="w-full rounded-full border border-maroon-800 px-4 py-2.5 text-sm font-semibold text-maroon-800 transition-colors hover:bg-maroon-800 hover:text-white"
      >
        {t("common.clearFilters")}
      </button>
    </div>
  );
}

function taName(slug) {
  const names = {
    nainarkuppam: "நைனார்குப்பம்",
    othiyur: "ஓதியூர்",
    cheyyur: "செய்யூர்",
    chengalpattu: "செங்கல்பட்டு",
  };
  return names[slug] || slug;
}

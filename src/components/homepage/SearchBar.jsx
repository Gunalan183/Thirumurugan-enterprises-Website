import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Search } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { PROPERTY_TYPES, LISTING_TYPES, INITIAL_LOCATIONS } from "../../constants/business";

export default function SearchBar({ dark = false }) {
  const { lang, t } = useLanguage();
  const { lang: routeLang } = useParams();
  const navigate = useNavigate();
  const [location, setLocation] = useState("all");
  const [propertyType, setPropertyType] = useState("all");
  const [listingType, setListingType] = useState("all");

  const submit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location !== "all") params.set("location", location);
    if (propertyType !== "all") params.set("type", propertyType);
    if (listingType !== "all") params.set("purpose", listingType);
    navigate(`/${routeLang || lang}/properties?${params.toString()}`);
  };

  const selectCls = dark
    ? "w-full appearance-none rounded-xl border border-white/15 bg-white/[0.07] px-4 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-colors focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 [&>option]:bg-maroon-900 [&>option]:text-white"
    : "w-full rounded-xl border border-warmgrey-300 bg-white px-4 py-3.5 text-sm font-medium text-charcoal-900 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500";

  return (
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <select aria-label={t("common.location")} className={selectCls} value={location} onChange={(e) => setLocation(e.target.value)}>
        <option value="all">{t("common.location")}: {t("common.all")}</option>
        {INITIAL_LOCATIONS.map((l) => (
          <option key={l.slug} value={l.slug}>{lang === "ta" ? taName(l.slug) : l.name}</option>
        ))}
      </select>
      <select aria-label={t("common.type")} className={selectCls} value={propertyType} onChange={(e) => setPropertyType(e.target.value)}>
        <option value="all">{t("common.type")}: {t("common.all")}</option>
        {PROPERTY_TYPES.map((p) => (
          <option key={p.id} value={p.id}>{lang === "ta" ? p.ta : p.en}</option>
        ))}
      </select>
      <select aria-label={t("common.purpose")} className={selectCls} value={listingType} onChange={(e) => setListingType(e.target.value)}>
        <option value="all">{t("common.purpose")}: {t("common.all")}</option>
        {LISTING_TYPES.map((l) => (
          <option key={l.id} value={l.id}>{lang === "ta" ? l.ta : l.en}</option>
        ))}
      </select>
      <button
        type="submit"
        className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-maroon-950 transition-all duration-300 hover:shadow-gold"
      >
        <Search size={18} /> {t("common.search")}
      </button>
    </form>
  );
}

function taName(slug) {
  return { nainarkuppam: "நைனார்குப்பம்", othiyur: "ஓதியூர்", cheyyur: "செய்யூர்", chengalpattu: "செங்கல்பட்டு" }[slug] || slug;
}

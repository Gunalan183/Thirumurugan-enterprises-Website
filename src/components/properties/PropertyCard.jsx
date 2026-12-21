import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Building2, LandPlot, MapPin, Maximize2 } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { PROPERTY_TYPES, BUSINESS, propertyWhatsAppMessage, whatsappLink } from "../../constants/business";
import { formatArea, formatPrice, getPropertyText } from "../../lib/utils/format";

const TYPE_ICONS = {
  residential_plot: LandPlot,
  agricultural_land: LandPlot,
  individual_house: Building2,
  apartment: Building2,
  commercial: Building2,
  rental: Building2,
};

export default function PropertyCard({ property }) {
  const { lang, t } = useLanguage();
  const { lang: routeLang } = useParams();
  const base = `/${routeLang || lang}`;
  const text = getPropertyText(property, lang);
  const type = PROPERTY_TYPES.find((pt) => pt.id === property.propertyType);
  const typeLabel = type ? (lang === "ta" ? type.ta : type.en) : property.propertyType;
  const price = formatPrice(property.price, lang);
  const TypeIcon = TYPE_ICONS[property.propertyType] || Building2;
  const detailUrl = `${window.location.origin}${base}/properties/${property.slug}`;
  const waHref = whatsappLink(
    BUSINESS.whatsappNumbers[0],
    propertyWhatsAppMessage(text.title, detailUrl, lang)
  );
  const locationName = lang === "ta" ? property.locationNameTa : property.locationName;

  return (
    <motion.article
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_8px_32px_rgb(37_35_41/0.08)] ring-1 ring-warmgrey-300/50 transition-shadow duration-500 hover:shadow-[0_24px_56px_rgb(37_35_41/0.16)]"
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
    >
      {/* Image */}
      <Link to={`${base}/properties/${property.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-maroon-900">
        <img
          src={property.images[0]}
          alt={text.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/70 via-maroon-950/10 to-transparent opacity-90 transition-opacity duration-500" />

        {/* Badges */}
        <div className="absolute left-4 top-4 flex gap-2">
          <span className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-widest backdrop-blur-md ${
            property.listingType === "rent"
              ? "bg-gold-500 text-maroon-950"
              : "bg-white/15 text-white ring-1 ring-white/30"
          }`}>
            {property.listingType === "rent" ? t("common.forRent") : t("common.forSale")}
          </span>
          {property.isFeatured && (
            <span className="rounded-full bg-gold-500/90 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-widest text-maroon-950 backdrop-blur-md">
              {t("common.featured")}
            </span>
          )}
        </div>
        {property.status !== "available" && (
          <span className="absolute right-4 top-4 rounded-full bg-charcoal-900/70 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
            {t(`common.${property.status}`)}
          </span>
        )}

        {/* Price overlay */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <div>
            {price && (
              <p className="font-display text-2xl font-bold text-white drop-shadow-lg">
                {price}
                {property.listingType === "rent" && (
                  <span className="ml-1 text-xs font-sans font-medium text-white/70">{t("common.perMonth")}</span>
                )}
              </p>
            )}
            {!price && <p className="font-display text-xl font-semibold text-white">{t("common.onRequest")}</p>}
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md ring-1 ring-white/20">
            <Maximize2 size={12} className="text-gold-400" />
            {formatArea(property.area, property.areaUnit, lang)}
          </span>
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-semibold leading-snug text-charcoal-900 transition-colors group-hover:text-maroon-800">
            <Link to={`${base}/properties/${property.slug}`}>
              {text.title}
            </Link>
          </h3>
          <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ivory-100 text-gold-600 transition-colors group-hover:bg-gold-500 group-hover:text-maroon-950">
            <TypeIcon size={17} />
          </span>
        </div>

        <p className="mt-2 flex items-center gap-1.5 text-sm text-charcoal-500">
          <MapPin size={14} className="shrink-0 text-burgundy-600" />
          <span className="line-clamp-1">
            {locationName}
            {property.address ? `, ${property.address}` : ""}
          </span>
        </p>

        <div className="mt-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1 text-xs font-semibold text-maroon-800">
            {typeLabel}
          </span>
        </div>

        {/* Footer */}
        <div className="mt-auto flex items-center gap-3 pt-6">
          <Link
            to={`${base}/properties/${property.slug}`}
            className="group/btn flex flex-1 items-center justify-center gap-1.5 rounded-full bg-maroon-800 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-maroon-700"
          >
            {t("common.viewDetails")}
            <ArrowUpRight size={15} className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </Link>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_4px_14px_rgb(37_211_102/0.4)] transition-transform duration-300 hover:scale-110"
            aria-label={t("common.whatsappEnquiry")}
            title={t("common.whatsappEnquiry")}
          >
            <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-current" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </a>
        </div>
      </div>
    </motion.article>
  );
}

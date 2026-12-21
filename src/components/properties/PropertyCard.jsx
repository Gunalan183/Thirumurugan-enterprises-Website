import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Building2, LandPlot, MapPin, Maximize2 } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { PROPERTY_TYPES, BUSINESS, propertyWhatsAppMessage, whatsappLink } from "../../constants/business";
import { formatArea, formatPrice, getPropertyText } from "../../lib/utils/format";
import Button from "../ui/Button";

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

  return (
    <motion.article
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-warmgrey-300/60 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
      whileHover={{ y: -4 }}
    >
      {/* Image */}
      <Link to={`${base}/properties/${property.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-ivory-200">
        <img
          src={property.images[0]}
          alt={text.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
            property.listingType === "rent" ? "bg-gold-500 text-maroon-950" : "bg-maroon-800 text-white"
          }`}>
            {property.listingType === "rent" ? t("common.forRent") : t("common.forSale")}
          </span>
          {property.isFeatured && (
            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-burgundy-600 backdrop-blur">
              {t("common.featured")}
            </span>
          )}
        </div>
        {property.status !== "available" && (
          <span className="absolute right-3 top-3 rounded-full bg-charcoal-900/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
            {t(`common.${property.status}`)}
          </span>
        )}
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold leading-snug text-charcoal-900 line-clamp-2">
            <Link to={`${base}/properties/${property.slug}`} className="hover:text-burgundy-600 transition-colors">
              {text.title}
            </Link>
          </h3>
          <TypeIcon size={20} className="mt-1 shrink-0 text-gold-500" />
        </div>

        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-charcoal-500">
          <MapPin size={14} className="text-burgundy-600" />
          <span className="line-clamp-1">
            {lang === "ta" ? property.locationNameTa : property.locationName}
            {property.address ? `, ${property.address}` : ""}
          </span>
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-charcoal-700">
          {price ? (
            <span className="font-semibold text-maroon-800">
              {price}
              {property.listingType === "rent" && <span className="text-xs font-normal text-charcoal-500">{t("common.perMonth")}</span>}
            </span>
          ) : (
            <span className="font-semibold text-maroon-800">{t("common.onRequest")}</span>
          )}
          <span className="flex items-center gap-1">
            <Maximize2 size={14} className="text-gold-500" />
            {formatArea(property.area, property.areaUnit, lang)}
          </span>
          <span className="rounded-full bg-ivory-100 px-2.5 py-0.5 text-xs font-medium text-charcoal-700">
            {typeLabel}
          </span>
        </div>

        <div className="mt-4 flex items-center gap-2 border-t border-warmgrey-300/60 pt-4">
          <Button to={`${base}/properties/${property.slug}`} variant="outline" size="sm" className="flex-1">
            {t("common.viewDetails")}
          </Button>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform hover:scale-105"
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

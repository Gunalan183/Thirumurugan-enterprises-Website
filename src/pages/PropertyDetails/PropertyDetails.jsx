import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, ChevronLeft, ChevronRight, FileText,
  Landmark, MapPin, Maximize2, Phone, Route, Sparkles, Tag,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { BUSINESS, LISTING_TYPES, PROPERTY_TYPES, propertyWhatsAppMessage, whatsappLink } from "../../constants/business";
import { useProperties } from "../../hooks/useProperties";
import PropertyCard from "../../components/properties/PropertyCard";
import PageHero from "../../components/shared/PageHero";
import Reveal from "../../components/animations/Reveal";
import Button from "../../components/ui/Button";
import { formatArea, formatPrice, getPropertyText } from "../../lib/utils/format";
import { usePageTitle } from "../../hooks/usePageTitle";

export default function PropertyDetails() {
  const { slug, lang: routeLang } = useParams();
  const { lang, t } = useLanguage();
  const base = `/${routeLang || lang}`;
  const { properties, loading } = useProperties();
  const property = properties.find((p) => p.slug === slug) || null;
  const [activeImage, setActiveImage] = useState(0);

  const similar = useMemo(
    () =>
      property
        ? properties.filter((p) => p.slug !== property.slug && p.propertyType === property.propertyType).slice(0, 3)
        : [],
    [properties, property]
  );

  usePageTitle(
    property ? `${getPropertyText(property, lang).title} | Thirumurugan Enterprises` : "Property | Thirumurugan Enterprises"
  );

  if (!property && !loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <p className="font-display text-4xl font-bold text-maroon-800">404</p>
        <p className="mt-3 text-charcoal-500">{t("propertyDetails.notFound")}</p>
        <Button to={`${base}/properties`} variant="primary" className="mt-6">
          <ArrowLeft size={16} /> {t("propertyDetails.backToList")}
        </Button>
      </div>
    );
  }

  const text = getPropertyText(property, lang);
  const type = PROPERTY_TYPES.find((p) => p.id === property.propertyType);
  const listing = LISTING_TYPES.find((l) => l.id === property.listingType);
  const locName = lang === "ta" ? property.locationNameTa : property.locationName;
  const price = formatPrice(property.price, lang);
  const images = property.images.length ? property.images : [null];
  const detailUrl = `${window.location.origin}${base}/properties/${property.slug}`;
  const waHref = whatsappLink(BUSINESS.whatsappNumbers[0], propertyWhatsAppMessage(text.title, detailUrl, lang));
  const callHref = `tel:${BUSINESS.phonePrimary.replace(/\s/g, "")}`;

  const prev = () => setActiveImage((i) => (i - 1 + images.length) % images.length);
  const next = () => setActiveImage((i) => (i + 1) % images.length);

  const infoRows = [
    { icon: Tag, label: t("propertyDetails.price"), value: price ? `${price}${property.listingType === "rent" ? t("common.perMonth") : ""}` : t("common.onRequest") },
    { icon: Maximize2, label: t("propertyDetails.area"), value: formatArea(property.area, property.areaUnit, lang) },
    { icon: Landmark, label: t("propertyDetails.propertyType"), value: type ? (lang === "ta" ? type.ta : type.en) : property.propertyType },
    { icon: FileText, label: t("propertyDetails.listingType"), value: listing ? (lang === "ta" ? listing.ta : listing.en) : property.listingType },
    { icon: MapPin, label: t("propertyDetails.location"), value: locName },
    { icon: Sparkles, label: t("common.status"), value: t(`common.${property.status}`) },
  ];

  return (
    <div className="bg-ivory-100 pb-20">
      <PageHero
        title={text.title}
        crumbs={[
          { label: t("properties.title"), to: `${base}/properties` },
          { label: text.title },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          {/* Gallery */}
          <div>
            <div className="relative overflow-hidden rounded-3xl bg-maroon-900 aspect-[16/10]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  src={images[activeImage]}
                  alt={`${text.title} — ${activeImage + 1}`}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
              {images.length > 1 && (
                <>
                  <button onClick={prev} aria-label="Previous image" className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-maroon-900 shadow transition hover:bg-white">
                    <ChevronLeft size={20} />
                  </button>
                  <button onClick={next} aria-label="Next image" className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-maroon-900 shadow transition hover:bg-white">
                    <ChevronRight size={20} />
                  </button>
                  <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImage(i)}
                        aria-label={`Image ${i + 1}`}
                        className={`h-2 rounded-full transition-all ${i === activeImage ? "w-6 bg-gold-500" : "w-2 bg-white/60"}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
            {images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3">
                {images.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`overflow-hidden rounded-xl border-2 transition ${i === activeImage ? "border-gold-500" : "border-transparent opacity-70 hover:opacity-100"}`}
                  >
                    <img src={src} alt="" className="aspect-[4/3] w-full object-cover" loading="lazy" />
                  </button>
                ))}
              </div>
            )}

            {/* Description */}
            <Reveal className="mt-10">
              <h2 className="font-display text-2xl font-semibold text-charcoal-900">{t("propertyDetails.description")}</h2>
              <p className="mt-4 leading-relaxed text-charcoal-600">{text.description}</p>
              {property.address && (
                <p className="mt-3 flex items-center gap-2 text-sm text-charcoal-500">
                  <MapPin size={15} className="text-burgundy-600" /> {property.address}
                </p>
              )}
            </Reveal>

            {/* Amenities / road / docs */}
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {property.amenities.length > 0 && (
                <InfoCard icon={Sparkles} title={t("common.verifiedAmenities")} items={property.amenities} />
              )}
              {property.roadAccess && (
                <InfoCard icon={Route} title={t("common.roadAccess")} items={[property.roadAccess]} />
              )}
              {property.documentation && (
                <InfoCard icon={FileText} title={t("common.documentation")} items={[property.documentation]} />
              )}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl border border-warmgrey-300/60 bg-white p-7 shadow-card">
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-display text-3xl font-bold text-maroon-800">
                  {price || t("common.onRequest")}
                </p>
                {property.listingType === "rent" && price && (
                  <span className="text-sm text-charcoal-500">{t("common.perMonth")}</span>
                )}
              </div>
              <div className="mt-6 space-y-4">
                {infoRows.map((row) => (
                  <div key={row.label} className="flex items-center gap-3 border-b border-warmgrey-300/50 pb-3 last:border-0 last:pb-0">
                    <row.icon size={18} className="shrink-0 text-gold-500" />
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wide text-charcoal-500">{row.label}</p>
                      <p className="truncate text-sm font-semibold text-charcoal-900">{row.value}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-7 space-y-3">
                <Button href={waHref} target="_blank" rel="noopener noreferrer" variant="primary" className="w-full">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  {t("common.whatsappEnquiry")}
                </Button>
                <Button href={callHref} variant="outline" className="w-full">
                  <Phone size={16} /> {t("common.callNow")}
                </Button>
                <Button to={`${base}/contact`} variant="ghost" className="w-full">
                  {t("propertyDetails.contactOwner")}
                </Button>
              </div>
            </div>

            {/* Business card */}
            <div className="mt-5 rounded-3xl bg-maroon-800 p-6 text-white">
              <p className="font-display text-lg font-semibold">{BUSINESS.nameDisplay}</p>
              <p className="mt-1 text-sm text-white/70">{BUSINESS.taglineEn}</p>
              <div className="mt-4 space-y-2 text-sm">
                <a href={callHref} className="flex items-center gap-2 text-white/85 hover:text-gold-400">
                  <Phone size={14} /> {BUSINESS.phonePrimary}
                </a>
                <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-2 text-white/85 hover:text-gold-400 break-all">
                  <MapPin size={14} className="shrink-0" /> {BUSINESS.email}
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Similar properties */}
        {similar.length > 0 && (
          <section className="mt-20">
            <h2 className="font-display text-2xl font-semibold text-charcoal-900">{t("common.similarProperties")}</h2>
            <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((p) => (
                <PropertyCard key={p.slug} property={p} />
              ))}
            </div>
          </section>
        )}

        <div className="mt-14">
          <Link to={`${base}/properties`} className="inline-flex items-center gap-2 text-sm font-semibold text-burgundy-600 hover:underline">
            <ArrowLeft size={15} /> {t("propertyDetails.backToList")}
          </Link>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ icon: Icon, title, items }) {
  return (
    <div className="rounded-2xl border border-warmgrey-300/60 bg-white p-5">
      <div className="flex items-center gap-2">
        <Icon size={18} className="text-gold-500" />
        <h3 className="text-sm font-semibold text-charcoal-900">{title}</h3>
      </div>
      <ul className="mt-3 space-y-1.5">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-charcoal-600">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-500" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

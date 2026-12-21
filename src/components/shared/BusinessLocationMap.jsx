import { ExternalLink } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { BUSINESS } from "../../constants/business";

export default function BusinessLocationMap() {
  const { t } = useLanguage();
  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-2xl border border-warmgrey-300/60 shadow-card">
        <iframe
          src={BUSINESS.mapEmbedUrl}
          title="Thirumurugan Enterprises Business Location"
          width="100%"
          height="450"
          style={{ border: 0, display: "block" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className="h-[320px] w-full sm:h-[450px]"
        />
      </div>
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${BUSINESS.coordinates.lat},${BUSINESS.coordinates.lng}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-burgundy-600 hover:underline"
      >
        <ExternalLink size={15} /> {t("common.getDirections")}
      </a>
    </div>
  );
}

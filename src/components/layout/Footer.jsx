import { Link, useParams } from "react-router-dom";
import { Building2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { BUSINESS } from "../../constants/business";

const QUICK_LINKS = [
  { key: "nav.home", to: "" },
  { key: "nav.about", to: "/about" },
  { key: "nav.properties", to: "/properties" },
  { key: "nav.services", to: "/services" },
  { key: "nav.locations", to: "/locations" },
  { key: "nav.testimonials", to: "/testimonials" },
  { key: "nav.faq", to: "/faq" },
  { key: "nav.contact", to: "/contact" },
];

const SERVICES = [
  { en: "Property Sale", ta: "சொத்து விற்பனை", to: "/services" },
  { en: "Property Purchase", ta: "சொத்து வாங்குதல்", to: "/services" },
  { en: "Property Rental", ta: "சொத்து வாடகை", to: "/services" },
];

const YEAR = new Date().getFullYear();

export default function Footer() {
  const { lang, t } = useLanguage();
  const { lang: routeLang } = useParams();
  const base = `/${routeLang || lang}`;

  return (
    <footer className="bg-maroon-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* Brand */}
        <div>
          <Link to={base} className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-500 text-maroon-950">
              <Building2 size={22} strokeWidth={2.2} />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-lg font-semibold">Thirumurugan</span>
              <span className="block text-[11px] font-medium uppercase tracking-[0.25em] text-gold-400">
                Enterprises
              </span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-white/70">{t("footer.description")}</p>
        </div>

        {/* Quick links */}
        <nav aria-label="Footer navigation">
          <h3 className="font-display text-base font-semibold text-gold-400">{t("footer.quickLinks")}</h3>
          <ul className="mt-4 space-y-2">
            {QUICK_LINKS.map((item) => (
              <li key={item.key}>
                <Link
                  to={`${base}${item.to}`}
                  className="text-sm text-white/75 transition-colors hover:text-gold-400"
                >
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Services */}
        <div>
          <h3 className="font-display text-base font-semibold text-gold-400">{t("footer.services")}</h3>
          <ul className="mt-4 space-y-2">
            {SERVICES.map((s) => (
              <li key={s.en} className="text-sm text-white/75">
                {lang === "ta" ? s.ta : s.en}
              </li>
            ))}
          </ul>
          <h3 className="mt-6 font-display text-base font-semibold text-gold-400">{t("footer.contact")}</h3>
          <ul className="mt-3 space-y-2 text-sm text-white/75">
            <li className="flex items-start gap-2">
              <Phone size={15} className="mt-0.5 shrink-0 text-gold-500" />
              <span>{BUSINESS.phones.join(" · ")}</span>
            </li>
            <li>
              <a
                href={`https://wa.me/${BUSINESS.whatsappNumbers[0]}?text=${encodeURIComponent(
                  lang === "ta"
                    ? "வணக்கம் Thirumurugan Enterprises, நான் உங்கள் சொத்து சேவைகள் பற்றி பேச விரும்புகிறேன்."
                    : "Hello Thirumurugan Enterprises, I would like to discuss your property services."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[#25D366] transition-colors hover:text-green-400"
              >
                <MessageCircle size={15} className="shrink-0" /> WhatsApp
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail size={15} className="mt-0.5 shrink-0 text-gold-500" />
              <a href={`mailto:${BUSINESS.email}`} className="hover:text-gold-400 transition-colors break-all">
                {BUSINESS.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={15} className="mt-0.5 shrink-0 text-gold-500" />
              <span>
                {BUSINESS.address.line1} {BUSINESS.address.line2} {BUSINESS.address.line3}
              </span>
            </li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="font-display text-base font-semibold text-gold-400">{t("footer.quickLinks")}</h3>
          <ul className="mt-4 space-y-2">
            <li>
              <Link to={`${base}/privacy`} className="text-sm text-white/75 hover:text-gold-400 transition-colors">
                {t("footer.privacy")}
              </Link>
            </li>
            <li>
              <Link to={`${base}/terms`} className="text-sm text-white/75 hover:text-gold-400 transition-colors">
                {t("footer.terms")}
              </Link>
            </li>
            <li>
              <Link to={`${base}/disclaimer`} className="text-sm text-white/75 hover:text-gold-400 transition-colors">
                {t("footer.disclaimer")}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Map */}
      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-white/10">
          <iframe
            src={BUSINESS.mapEmbedUrl}
            title="Thirumurugan Enterprises Business Location"
            width="100%"
            height="220"
            style={{ border: 0, display: "block" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-[200px] w-full sm:h-[220px]"
          />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/60 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {YEAR} {BUSINESS.name}. {t("common.allRightsReserved")}
          </p>
          <p className="font-display italic text-gold-500/80">{BUSINESS.taglineEn}</p>
        </div>
      </div>
    </footer>
  );
}

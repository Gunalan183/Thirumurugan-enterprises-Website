import { useSearchParams } from "react-router-dom";
import { Clock, Mail, MapPin, MessageCircle, Phone, User } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { BUSINESS } from "../../constants/business";
import PageHero from "../../components/shared/PageHero";
import EnquiryForm from "../../components/forms/EnquiryForm";
import BusinessLocationMap from "../../components/shared/BusinessLocationMap";
import Reveal from "../../components/animations/Reveal";
import Button from "../../components/ui/Button";
import { usePageTitle } from "../../hooks/usePageTitle";

export default function Contact() {
  const { lang, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const defaultService = searchParams.get("service") || "";
  usePageTitle(lang === "ta" ? "தொடர்பு | Thirumurugan Enterprises" : "Contact Us | Thirumurugan Enterprises");

  const infoItems = [
    { icon: User, label: t("contact.company"), value: BUSINESS.name },
    { icon: User, label: t("contact.proprietor"), value: BUSINESS.proprietor },
    { icon: Phone, label: t("contact.mobile"), value: BUSINESS.phonePrimary, href: `tel:${BUSINESS.phonePrimary.replace(/\s/g, "")}` },
    { icon: Phone, label: t("contact.alternateMobile"), value: BUSINESS.phoneAlternate, href: `tel:${BUSINESS.phoneAlternate.replace(/\s/g, "")}` },
    { icon: Mail, label: t("contact.email"), value: BUSINESS.email, href: `mailto:${BUSINESS.email}` },
    { icon: MapPin, label: t("contact.address"), value: `${BUSINESS.address.line1} ${BUSINESS.address.line2} ${BUSINESS.address.line3}` },
    { icon: Clock, label: t("common.workingHours"), value: t("common.workingHoursValue") },
  ];

  return (
    <div className="bg-ivory-100 pb-20">
      <PageHero title={t("contact.title")} subtitle={t("contact.subtitle")} crumbs={[{ label: t("nav.contact") }]} />

      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          {/* Left: contact info */}
          <Reveal>
            <div className="rounded-3xl border border-warmgrey-300/60 bg-white p-8 shadow-card">
              <h2 className="font-display text-2xl font-semibold text-maroon-800">{t("contact.title")}</h2>
              <ul className="mt-6 space-y-5">
                {infoItems.map((item) => (
                  <li key={item.label} className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-maroon-800/5 text-maroon-800">
                      <item.icon size={20} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-charcoal-500">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="mt-0.5 block break-words text-sm font-medium text-charcoal-900 hover:text-burgundy-600">
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-0.5 break-words text-sm font-medium text-charcoal-900">{item.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                {BUSINESS.whatsappNumbers.map((num) => (
                  <Button
                    key={num}
                    href={`https://wa.me/${num}?text=${encodeURIComponent(
                      lang === "ta"
                        ? "வணக்கம் Thirumurugan Enterprises, நான் உங்கள் சொத்து சேவைகள் பற்றி பேச விரும்புகிறேன்."
                        : "Hello Thirumurugan Enterprises, I would like to discuss your property services."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="sm"
                  >
                    <MessageCircle size={16} /> WhatsApp {num === BUSINESS.whatsappNumbers[0] ? "" : "(Alt)"}
                  </Button>
                ))}
                <Button
                  href={`https://www.google.com/maps/search/?api=1&query=${BUSINESS.coordinates.lat},${BUSINESS.coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="sm"
                >
                  {t("common.getDirections")}
                </Button>
              </div>
            </div>
          </Reveal>

          {/* Right: enquiry form */}
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-warmgrey-300/60 bg-white p-8 shadow-card">
              <h2 className="font-display text-2xl font-semibold text-maroon-800">{t("common.enquiryFormTitle")}</h2>
              <p className="mt-2 text-sm text-charcoal-500">{t("contact.formNote")}</p>
              <div className="mt-6">
                <EnquiryForm defaultService={defaultService} />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Map */}
        <div className="mt-14">
          <h2 className="font-display text-2xl font-semibold text-charcoal-900">{t("contact.mapTitle")}</h2>
          <Reveal className="mt-6">
            <BusinessLocationMap />
          </Reveal>
        </div>
      </div>
    </div>
  );
}

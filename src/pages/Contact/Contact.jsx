import { useSearchParams } from "react-router-dom";
import { Clock, Mail, MapPin, MapPinned, MessageCircle, Phone, User } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { BUSINESS } from "../../constants/business";
import PageHero from "../../components/shared/PageHero";
import EnquiryForm from "../../components/forms/EnquiryForm";
import BusinessLocationMap from "../../components/shared/BusinessLocationMap";
import Reveal from "../../components/animations/Reveal";
import { usePageTitle } from "../../hooks/usePageTitle";

export default function Contact() {
  const { lang, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const defaultService = searchParams.get("service") || "";
  usePageTitle(lang === "ta" ? "தொடர்பு | Thirumurugan Enterprises" : "Contact Us | Thirumurugan Enterprises");

  const quickActions = [
    {
      icon: Phone,
      label: t("contact.mobile"),
      value: BUSINESS.phonePrimary,
      href: `tel:${BUSINESS.phonePrimary.replace(/\s/g, "")}`,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: BUSINESS.phoneAlternate,
      href: `https://wa.me/${BUSINESS.whatsappNumbers[1]}`,
      external: true,
    },
    {
      icon: Mail,
      label: t("contact.email"),
      value: BUSINESS.email,
      href: `mailto:${BUSINESS.email}`,
    },
    {
      icon: MapPinned,
      label: t("common.getDirections"),
      value: t("contact.mapTitle"),
      href: `https://www.google.com/maps/search/?api=1&query=${BUSINESS.coordinates.lat},${BUSINESS.coordinates.lng}`,
      external: true,
    },
  ];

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

      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        {/* Quick action tiles */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {quickActions.map((a, i) => (
            <Reveal key={a.label} delay={i * 0.06}>
              <a
                href={a.href}
                {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex h-full flex-col items-center gap-2.5 rounded-2xl border border-warmgrey-300/60 bg-white px-4 py-6 text-center shadow-[0_4px_20px_rgb(37_35_41/0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-[0_12px_32px_rgb(37_35_41/0.12)]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-maroon-800/5 text-maroon-800 transition-colors group-hover:bg-gold-500 group-hover:text-maroon-950">
                  <a.icon size={21} />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-500">{a.label}</span>
                <span className="line-clamp-1 break-all text-sm font-semibold text-charcoal-900">{a.value}</span>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          {/* Left: contact info — dark premium panel */}
          <Reveal>
            <div className="relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-maroon-900 via-maroon-800 to-burgundy-600 p-6 text-white shadow-card sm:p-8">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(198,165,107,0.2),transparent_55%)]" />
              <div className="relative">
                <h2 className="font-display text-2xl font-semibold">{t("contact.title")}</h2>
                <div className="mt-2 h-px w-16 bg-gradient-to-r from-gold-400 to-transparent" />
                <ul className="mt-7 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                  {infoItems.map((item) => (
                    <li key={item.label} className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-400 ring-1 ring-white/15">
                        <item.icon size={18} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-white/50">{item.label}</p>
                        {item.href ? (
                          <a href={item.href} className="mt-0.5 block break-all text-sm font-medium text-white/90 transition-colors hover:text-gold-300">
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-0.5 break-words text-sm font-medium text-white/90">{item.value}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  {BUSINESS.whatsappNumbers.map((num) => (
                    <a
                      key={num}
                      href={`https://wa.me/${num}?text=${encodeURIComponent(
                        lang === "ta"
                          ? "வணக்கம் Thirumurugan Enterprises, நான் உங்கள் சொத்து சேவைகள் பற்றி பேச விரும்புகிறேன்."
                          : "Hello Thirumurugan Enterprises, I would like to discuss your property services."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_4px_16px_rgb(37_211_102/0.35)] transition-transform hover:scale-105"
                    >
                      <MessageCircle size={15} /> WhatsApp {num === BUSINESS.whatsappNumbers[0] ? "" : "(Alt)"}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: enquiry form */}
          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl border border-warmgrey-300/60 bg-white p-6 shadow-card sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-maroon-800">{t("common.enquiryFormTitle")}</h2>
              <div className="mt-2 h-px w-14 bg-gradient-to-r from-gold-500 to-gold-300" />
              <p className="mt-3 text-sm text-charcoal-500">{t("contact.formNote")}</p>
              <div className="mt-6">
                <EnquiryForm defaultService={defaultService} />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Map */}
        <div className="mt-14">
          <h2 className="font-display text-2xl font-semibold text-charcoal-900">{t("contact.mapTitle")}</h2>
          <div className="mt-2 h-px w-16 bg-gradient-to-r from-gold-500 to-gold-300" />
          <Reveal className="mt-6">
            <div className="overflow-hidden rounded-3xl border border-warmgrey-300/60 shadow-card">
              <BusinessLocationMap />
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

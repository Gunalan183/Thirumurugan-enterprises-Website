import { useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, Handshake, HeartHandshake, ShieldCheck } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import PageHero from "../../components/shared/PageHero";
import SectionHeading from "../../components/shared/SectionHeading";
import Reveal from "../../components/animations/Reveal";
import EnquiryForm from "../../components/forms/EnquiryForm";
import Button from "../../components/ui/Button";
import { usePageTitle } from "../../hooks/usePageTitle";

const SERVICE_META = [
  { key: "sale", icon: Handshake, color: "from-maroon-800 to-burgundy-600" },
  { key: "purchase", icon: ShieldCheck, color: "from-burgundy-600 to-gold-500" },
  { key: "rental", icon: HeartHandshake, color: "from-maroon-900 to-maroon-700" },
];

export default function Services() {
  const { lang, t } = useLanguage();
  const { lang: routeLang } = useParams();
  const base = `/${routeLang || lang}`;
  const items = t("servicesPage.items");
  usePageTitle(
    lang === "ta" ? "சேவைகள் | Thirumurugan Enterprises" : "Services | Thirmurugan Enterprises"
  );

  return (
    <div className="bg-ivory-100 pb-20">
      <PageHero title={t("servicesPage.title")} subtitle={t("servicesPage.subtitle")} crumbs={[{ label: t("nav.services") }]} />

      <div className="mx-auto max-w-7xl space-y-20 px-4 pt-16 sm:px-6 lg:px-8">
        {SERVICE_META.map((meta, idx) => {
          const data = items[meta.key];
          const steps = t(`servicesPage.steps.${meta.key}`);
          const Icon = meta.icon;
          return (
            <section key={meta.key} className="grid items-start gap-10 lg:grid-cols-2">
              <Reveal className={idx % 2 === 1 ? "lg:order-2" : ""}>
                <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${meta.color} p-10 text-white`}>
                  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
                    <Icon size={30} />
                  </span>
                  <h2 className="mt-6 font-display text-3xl font-semibold">
                    {lang === "ta" ? data.taTitle : data.title}
                  </h2>
                  <p className="mt-2 text-sm font-medium uppercase tracking-[0.2em] text-gold-300">
                    {lang === "ta" ? data.title : data.taTitle}
                  </p>
                  <p className="mt-5 leading-relaxed text-white/85">{data.description}</p>
                </div>
              </Reveal>

              <Reveal delay={0.1} className={idx % 2 === 1 ? "lg:order-1" : ""}>
                <h3 className="font-display text-xl font-semibold text-charcoal-900">{t("servicesPage.benefits")}</h3>
                <ul className="mt-4 space-y-3">
                  {data.benefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-charcoal-600">
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-gold-500" />
                      {b}
                    </li>
                  ))}
                </ul>

                <h3 className="mt-8 font-display text-xl font-semibold text-charcoal-900">{t("servicesPage.howItWorks")}</h3>
                <ol className="mt-4 space-y-3">
                  {steps.map((s, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-charcoal-600">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-maroon-800 text-xs font-bold text-gold-400">
                        {i + 1}
                      </span>
                      {s}
                    </li>
                  ))}
                </ol>

                <div className="mt-8">
                  <Button to={`${base}/contact?service=${meta.key}`} variant="primary">
                    {t("servicesPage.enquireAbout")} <ArrowRight size={16} />
                  </Button>
                </div>
              </Reveal>
            </section>
          );
        })}
      </div>

      {/* Enquiry CTA */}
      <section className="mx-auto mt-20 max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl border border-warmgrey-300/60 bg-white p-8 shadow-card sm:p-10">
            <SectionHeading title={t("common.enquiryFormTitle")} />
            <div className="mt-8">
              <EnquiryForm />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

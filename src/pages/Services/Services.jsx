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
  { key: "sale", icon: Handshake, color: "from-maroon-800 to-burgundy-600", glow: "bg-burgundy-500/20" },
  { key: "purchase", icon: ShieldCheck, color: "from-burgundy-600 to-gold-500", glow: "bg-gold-500/20" },
  { key: "rental", icon: HeartHandshake, color: "from-maroon-900 to-maroon-700", glow: "bg-maroon-700/30" },
];

export default function Services() {
  const { lang, t } = useLanguage();
  const { lang: routeLang } = useParams();
  const base = `/${routeLang || lang}`;
  const items = t("servicesPage.items");
  usePageTitle(
    lang === "ta" ? "சேவைகள் | Thirumurugan Enterprises" : "Services | Thirumurugan Enterprises"
  );

  return (
    <div className="bg-ivory-100 pb-24">
      <PageHero title={t("servicesPage.title")} subtitle={t("servicesPage.subtitle")} crumbs={[{ label: t("nav.services") }]} />

      {/* Overview cards */}
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {SERVICE_META.map((meta, i) => {
            const data = items[meta.key];
            const Icon = meta.icon;
            return (
              <Reveal key={meta.key} delay={i * 0.1}>
                <a
                  href={`#service-${meta.key}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white p-8 shadow-[0_8px_32px_rgb(37_35_41/0.07)] ring-1 ring-warmgrey-300/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_48px_rgb(37_35_41/0.14)]"
                >
                  <span className={`absolute -right-10 -top-10 h-32 w-32 rounded-full ${meta.glow} blur-2xl transition-opacity group-hover:opacity-100`} />
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-maroon-800 to-burgundy-600 text-gold-400 shadow-[0_8px_20px_rgb(100_27_43/0.3)]">
                    <Icon size={26} />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold text-charcoal-900">
                    {lang === "ta" ? data.taTitle : data.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                    {lang === "ta" ? data.title : data.taTitle}
                  </p>
                  <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-charcoal-500">{data.description}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-maroon-800 transition-colors group-hover:text-burgundy-600">
                    {t("common.learnMore")} <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Detailed sections */}
      <div className="mx-auto max-w-7xl space-y-24 px-4 pt-24 sm:px-6 lg:px-8">
        {SERVICE_META.map((meta, idx) => {
          const data = items[meta.key];
          const steps = t(`servicesPage.steps.${meta.key}`);
          const Icon = meta.icon;
          const flip = idx % 2 === 1;
          return (
            <section
              key={meta.key}
              id={`service-${meta.key}`}
              className="grid scroll-mt-28 items-center gap-12 lg:grid-cols-2"
            >
              {/* Gradient panel */}
              <Reveal className={flip ? "lg:order-2" : ""}>
                <div className={`group relative overflow-hidden rounded-[2rem] bg-gradient-to-br ${meta.color} p-10 text-white sm:p-12`}>
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.14),transparent_55%)]" />
                  <span className="absolute -bottom-8 -right-4 font-display text-[10rem] font-bold leading-none text-white/[0.06] select-none">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur ring-1 ring-white/25">
                    <Icon size={30} />
                  </span>
                  <h2 className="relative mt-8 font-display text-3xl font-semibold sm:text-4xl">
                    {lang === "ta" ? data.taTitle : data.title}
                  </h2>
                  <p className="relative mt-2 text-sm font-medium uppercase tracking-[0.25em] text-gold-300">
                    {lang === "ta" ? data.title : data.taTitle}
                  </p>
                  <div className="relative mt-4 h-px w-20 bg-gradient-to-r from-gold-400 to-transparent" />
                  <p className="relative mt-6 leading-relaxed text-white/85">{data.description}</p>
                </div>
              </Reveal>

              {/* Details */}
              <Reveal delay={0.1} className={flip ? "lg:order-1" : ""}>
                <div className="rounded-3xl border border-warmgrey-300/60 bg-white p-8 shadow-card sm:p-10">
                  <h3 className="font-display text-xl font-semibold text-charcoal-900">{t("servicesPage.benefits")}</h3>
                  <ul className="mt-5 space-y-3.5">
                    {data.benefits.map((b, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-charcoal-600">
                        <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-gold-500" />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <h3 className="mt-10 font-display text-xl font-semibold text-charcoal-900">{t("servicesPage.howItWorks")}</h3>
                  <ol className="relative mt-6 space-y-5 border-l-2 border-gold-500/30 pl-6">
                    {steps.map((s, i) => (
                      <li key={i} className="relative text-sm leading-relaxed text-charcoal-600">
                        <span className="absolute -left-[31px] flex h-6 w-6 items-center justify-center rounded-full bg-maroon-800 text-[11px] font-bold text-gold-400 ring-4 ring-ivory-100">
                          {i + 1}
                        </span>
                        {s}
                      </li>
                    ))}
                  </ol>

                  <div className="mt-10">
                    <Button to={`${base}/contact?service=${meta.key}`} variant="primary">
                      {t("servicesPage.enquireAbout")} <ArrowRight size={16} />
                    </Button>
                  </div>
                </div>
              </Reveal>
            </section>
          );
        })}
      </div>

      {/* Enquiry CTA */}
      <section className="mx-auto mt-24 max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-maroon-950 px-6 py-14 text-center sm:px-12">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(198,165,107,0.25),transparent_60%)]" />
            <div className="relative">
              <SectionHeading dark eyebrow={lang === "ta" ? "தொடர்பு கொள்ளுங்கள்" : "Enquire Now"} title={t("common.enquiryFormTitle")} />
              <div className="mx-auto mt-10 max-w-2xl rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
                <EnquiryForm />
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

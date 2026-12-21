import { useParams } from "react-router-dom";
import { ArrowRight, Eye, Target, Users, Handshake } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { BUSINESS } from "../../constants/business";
import PageHero from "../../components/shared/PageHero";
import SectionHeading from "../../components/shared/SectionHeading";
import Reveal from "../../components/animations/Reveal";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import { usePageTitle } from "../../hooks/usePageTitle";

const VALUE_ICONS = [Users, Eye, Handshake, Target];

export default function About() {
  const { lang, t } = useLanguage();
  const { lang: routeLang } = useParams();
  const base = `/${routeLang || lang}`;
  const values = t("about.values");
  usePageTitle(
    lang === "ta" ? "எங்களைப் பற்றி | Thirumurugan Enterprises" : "About Us | Thirumurugan Enterprises"
  );

  return (
    <div className="bg-ivory-100 pb-20">
      <PageHero title={t("about.title")} subtitle={t("about.subtitle")} crumbs={[{ label: t("nav.about") }]} />

      <div className="mx-auto max-w-7xl space-y-20 px-4 pt-16 sm:px-6 lg:px-8">
        {/* Intro */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold text-charcoal-900">{t("about.introTitle")}</h2>
            <p className="mt-5 text-base leading-relaxed text-charcoal-600">{t("about.intro")}</p>
            <div className="mt-8">
              <Button to={`${base}/contact`} variant="primary">{t("common.contactUs")} <ArrowRight size={16} /></Button>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-maroon-800 via-burgundy-600 to-maroon-950 p-10 text-white">
              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gold-500/10" />
              <p className="font-display text-5xl font-bold text-gold-400">{BUSINESS.nameDisplay.charAt(0)}</p>
              <p className="mt-4 font-display text-2xl font-semibold">{BUSINESS.proprietor}</p>
              <p className="mt-1 text-sm uppercase tracking-[0.25em] text-white/70">{t("about.proprietorRole")}</p>
              <p className="mt-5 border-t border-white/15 pt-5 text-sm leading-relaxed text-white/75">
                {t("about.commitment")}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Vision & Mission */}
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <Card hover className="h-full border-gold-500/30 bg-gradient-to-br from-ivory-50 to-white p-8">
              <Eye size={32} className="text-gold-500" />
              <h3 className="mt-4 font-display text-xl font-semibold text-maroon-800">{t("about.visionTitle")}</h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-600">{t("about.vision")}</p>
            </Card>
          </Reveal>
          <Reveal delay={0.1}>
            <Card hover className="h-full border-gold-500/30 bg-gradient-to-br from-ivory-50 to-white p-8">
              <Target size={32} className="text-gold-500" />
              <h3 className="mt-4 font-display text-xl font-semibold text-maroon-800">{t("about.missionTitle")}</h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-600">{t("about.mission")}</p>
            </Card>
          </Reveal>
        </div>

        {/* Values */}
        <section>
          <SectionHeading title={t("about.valuesTitle")} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => {
              const Icon = VALUE_ICONS[i] || Users;
              return (
                <Reveal key={v.title} delay={i * 0.08}>
                  <Card hover className="h-full p-6 text-center">
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-maroon-800/5 text-maroon-800">
                      <Icon size={22} />
                    </span>
                    <h3 className="mt-4 font-display font-semibold text-charcoal-900">{v.title}</h3>
                    <p className="mt-2 text-sm text-charcoal-500">{v.text}</p>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

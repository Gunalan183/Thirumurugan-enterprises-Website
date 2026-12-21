import { useLanguage } from "../../context/LanguageContext";
import PageHero from "../../components/shared/PageHero";
import SectionHeading from "../../components/shared/SectionHeading";
import FaqAccordion from "../../components/shared/FaqAccordion";
import Reveal from "../../components/animations/Reveal";
import { usePageTitle } from "../../hooks/usePageTitle";

export default function FAQ() {
  const { lang, t } = useLanguage();
  const items = t("faq.items");
  usePageTitle(lang === "ta" ? "அடிக்கடி கேட்கப்படும் கேள்விகள் | Thirumurugan Enterprises" : "FAQ | Thirumurugan Enterprises");

  return (
    <div className="bg-ivory-100 pb-20">
      <PageHero title={t("faq.title")} subtitle={t("faq.subtitle")} crumbs={[{ label: t("nav.faq") }]} />
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <SectionHeading title={t("faq.title")} />
        <Reveal className="mt-12">
          <FaqAccordion items={items} />
        </Reveal>
      </div>
    </div>
  );
}

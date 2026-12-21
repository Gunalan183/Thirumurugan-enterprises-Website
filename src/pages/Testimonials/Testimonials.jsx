import { MessageSquareQuote } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import PageHero from "../../components/shared/PageHero";
import Reveal from "../../components/animations/Reveal";
import { usePageTitle } from "../../hooks/usePageTitle";

// Testimonials will come from Supabase (Phase 4/5). Until approved genuine
// reviews exist, this page shows an honest empty state — no fake reviews.
export default function Testimonials() {
  const { lang, t } = useLanguage();
  usePageTitle(lang === "ta" ? "வாடிக்கையாளர் கருத்துகள் | Thirumurugan Enterprises" : "Testimonials | Thirumurugan Enterprises");

  return (
    <div className="bg-ivory-100 pb-20">
      <PageHero title={t("testimonials.title")} subtitle={t("testimonials.subtitle")} crumbs={[{ label: t("nav.testimonials") }]} />
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-dashed border-warmgrey-300 bg-white p-14 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-maroon-800/5 text-maroon-800">
              <MessageSquareQuote size={30} />
            </span>
            <p className="mt-6 font-display text-xl font-semibold text-charcoal-900">{t("testimonials.title")}</p>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-500">{t("testimonials.empty")}</p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

import { useLanguage } from "../../context/LanguageContext";
import PageHero from "../../components/shared/PageHero";
import Reveal from "../../components/animations/Reveal";
import { usePageTitle } from "../../hooks/usePageTitle";

const YEAR = new Date().getFullYear();

export default function LegalPage({ section }) {
  const { t } = useLanguage();
  const data = t(`legal.${section}`);
  const crumbLabel = { privacy: t("footer.privacy"), terms: t("footer.terms"), disclaimer: t("footer.disclaimer") }[section];

  usePageTitle(`${data.title} | Thirumurugan Enterprises`);

  return (
    <div className="bg-ivory-100 pb-20">
      <PageHero title={data.title} crumbs={[{ label: crumbLabel }]} />
      <div className="mx-auto max-w-3xl px-4 pt-14 sm:px-6">
        <Reveal>
          <article className="rounded-3xl border border-warmgrey-300/60 bg-white p-8 shadow-card sm:p-12">
            <p className="text-xs uppercase tracking-widest text-charcoal-500">
              {data.updated}: {YEAR}
            </p>
            <div className="mt-8 space-y-8">
              {data.sections.map((s, i) => (
                <section key={i}>
                  <h2 className="font-display text-xl font-semibold text-maroon-800">{s.h}</h2>
                  <p className="mt-3 leading-relaxed text-charcoal-600">{s.p}</p>
                </section>
              ))}
            </div>
          </article>
        </Reveal>
      </div>
    </div>
  );
}

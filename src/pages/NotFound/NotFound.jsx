import { useParams } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import Button from "../../components/ui/Button";
import { usePageTitle } from "../../hooks/usePageTitle";

export default function NotFound() {
  const { t } = useLanguage();
  const { lang } = useParams();
  usePageTitle("404 | Thirumurugan Enterprises");

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-ivory-100 px-4 text-center">
      <p className="font-display text-8xl font-bold text-maroon-800">404</p>
      <h1 className="mt-4 font-display text-2xl font-semibold text-charcoal-900">{t("common.pageNotFoundTitle")}</h1>
      <p className="mt-3 max-w-md text-charcoal-500">{t("common.pageNotFoundText")}</p>
      <Button to={`/${lang || "en"}`} variant="primary" className="mt-8">
        {t("common.goHome")}
      </Button>
    </div>
  );
}

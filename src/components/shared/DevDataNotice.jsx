import { FlaskConical } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

/**
 * Small badge shown on pages that render development sample data.
 * Removed automatically once Supabase is connected (Phase 4+).
 */
export default function DevDataNotice({ visible = true }) {
  const { lang } = useLanguage();
  if (!visible) return null;
  return (
    <div className="mx-auto mb-6 flex max-w-7xl items-center gap-2 rounded-xl border border-gold-500/40 bg-gold-500/10 px-4 py-2.5 text-xs text-charcoal-700">
      <FlaskConical size={14} className="shrink-0 text-gold-600" />
      <span>
        {lang === "ta"
          ? "டெவ் முறை: காட்டப்படும் சொத்துக்கள் மாதிரி தரவு — உண்மையான பட்டியல்கள் அல்ல. Supabase இணைப்புக்குப் பிறகு மாற்றப்படும்."
          : "Dev mode: property listings shown are sample data, not genuine listings. Will be replaced once Supabase is connected."}
      </span>
    </div>
  );
}

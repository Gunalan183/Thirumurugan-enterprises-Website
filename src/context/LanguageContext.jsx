import { createContext, useContext, useEffect, useMemo, useState } from "react";
import en from "../i18n/translations/en";
import ta from "../i18n/translations/ta";

const translations = { en, ta };
const LanguageContext = createContext(null);

function getInitialLang() {
  const saved = localStorage.getItem("te-lang");
  if (saved === "en" || saved === "ta") return saved;
  return "en";
}

function resolvePath(obj, path) {
  return path.split(".").reduce((acc, key) => (acc == null ? acc : acc[key]), obj);
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLang);

  useEffect(() => {
    localStorage.setItem("te-lang", lang);
    document.documentElement.lang = lang === "ta" ? "ta" : "en";
  }, [lang]);

  const setLang = (next) => {
    if (next === "en" || next === "ta") setLangState(next);
  };

  const t = useMemo(
    () => (key, fallback) => {
      const value = resolvePath(translations[lang], key);
      return value ?? resolvePath(translations.en, key) ?? fallback ?? key;
    },
    [lang]
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

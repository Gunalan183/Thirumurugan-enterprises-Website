import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Building2, Menu, Phone, X } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { BUSINESS } from "../../constants/business";
import Button from "../ui/Button";

const NAV_ITEMS = [
  { key: "nav.home", to: "" },
  { key: "nav.about", to: "/about" },
  { key: "nav.properties", to: "/properties" },
  { key: "nav.services", to: "/services" },
  { key: "nav.locations", to: "/locations" },
  { key: "nav.testimonials", to: "/testimonials" },
  { key: "nav.contact", to: "/contact" },
];

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { lang: routeLang } = useParams();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24);
  const [open, setOpen] = useState(false);
  const base = `/${routeLang || lang}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const linkClass = ({ isActive }) =>
    `relative rounded-full px-3 py-1.5 text-[13px] font-medium tracking-wide transition-colors duration-300 ${
      isActive ? "text-gold-300" : "text-white/80 hover:text-white"
    } ${isActive ? "bg-white/10" : "hover:bg-white/5"}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-maroon-950 via-maroon-950/85 to-maroon-950/40 px-3 pb-6 pt-2.5 backdrop-blur-sm sm:px-5 sm:pb-8 sm:pt-3">
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`glass-dark glass-sheen mx-auto flex max-w-6xl items-center justify-between gap-3 overflow-hidden rounded-xl px-3 py-1.5 transition-all duration-500 sm:px-5 ${
          scrolled ? "shadow-[0_16px_48px_rgb(10_4_8/0.45)]" : ""
        }`}
      >
        {/* Logo */}
        <Link to={base} className="flex items-center gap-3 group">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-gold-400 to-gold-500 text-maroon-950 shadow-[0_4px_14px_rgb(198_165_107/0.4)] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
            <Building2 size={17} strokeWidth={2.2} />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[15px] font-semibold tracking-wide text-white">
              Thirumurugan
            </span>
            <span className="block text-[9px] font-semibold uppercase tracking-[0.28em] text-gold-400">
              Enterprises
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.key} to={`${base}${item.to}`} className={linkClass} end={item.to === ""}>
              {({ isActive }) => (
                <>
                  {t(item.key)}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-gold-400 to-gold-300"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher lang={lang} setLang={setLang} t={t} compact />
          <a
            href={`tel:${BUSINESS.phonePrimary.replace(/\s/g, "")}`}
            className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-gold-300"
          >
            <Phone size={16} />
            <span className="hidden xl:inline">{BUSINESS.phonePrimary}</span>
          </a>
          <Button to={`${base}/contact`} variant="gold" size="sm">
            {t("nav.enquireNow")}
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="rounded-lg p-1.5 text-white transition-colors hover:bg-white/10 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? t("nav.close") : t("nav.menu")}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="glass-dark glass-sheen mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl px-4 py-4 lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="space-y-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.key}
                  to={`${base}${item.to}`}
                  end={item.to === ""}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive ? "bg-gold-500/20 text-gold-300" : "text-white/90 hover:bg-white/5"
                    }`
                  }
                >
                  {t(item.key)}
                </NavLink>
              ))}
              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <LanguageSwitcher lang={lang} setLang={setLang} t={t} compact />
                <a
                  href={`tel:${BUSINESS.phonePrimary.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 text-sm font-medium text-gold-400"
                >
                  <Phone size={16} /> {BUSINESS.phonePrimary}
                </a>
              </div>
              <Button to={`${base}/contact`} variant="gold" className="w-full mt-2">
                {t("nav.enquireNow")}
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function LanguageSwitcher({ lang, setLang, t }) {
  const navigate = useNavigate();
  const location = useLocation();

  const switchLang = (code) => {
    setLang(code);
    const rest = location.pathname.replace(/^\/(en|ta)/, "") || "/";
    navigate(`/${code}${rest === "/" ? "" : rest}${location.search}`, { replace: true });
  };

  return (
    <div
      className="flex items-center rounded-full border border-white/20 bg-white/5 p-0.5 text-xs font-semibold backdrop-blur-md"
      role="group"
      aria-label={t("common.language")}
    >
      {[
        { code: "en", label: "EN" },
        { code: "ta", label: "த" },
      ].map((l) => (
        <button
          key={l.code}
          onClick={() => switchLang(l.code)}
          aria-pressed={lang === l.code}
          className={`rounded-full px-2.5 py-1 transition-all duration-300 ${
            lang === l.code ? "bg-gold-500 text-maroon-950 shadow" : "text-white/70 hover:text-white"
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}

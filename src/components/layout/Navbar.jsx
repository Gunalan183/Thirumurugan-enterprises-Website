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
    `relative px-3 py-2 text-sm font-medium tracking-wide transition-colors duration-300 ${
      isActive ? "text-gold-400" : "text-white/85 hover:text-white"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-maroon-900/95 backdrop-blur-md shadow-lg shadow-maroon-950/20 py-2"
          : "bg-gradient-to-b from-maroon-950/80 to-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to={base} className="flex items-center gap-3 group">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-500 text-maroon-950 transition-transform duration-300 group-hover:scale-105">
            <Building2 size={22} strokeWidth={2.2} />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold tracking-wide text-white">
              Thirumurugan
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.25em] text-gold-400">
              Enterprises
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.key} to={`${base}${item.to}`} className={linkClass} end={item.to === ""}>
              {({ isActive }) => (
                <>
                  {t(item.key)}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold-500"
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
            className="flex items-center gap-2 text-sm font-medium text-white/85 transition-colors hover:text-gold-400"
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
          className="rounded-lg p-2 text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? t("nav.close") : t("nav.menu")}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-white/10 bg-maroon-900/98 backdrop-blur-md lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="space-y-1 px-4 py-4">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.key}
                  to={`${base}${item.to}`}
                  end={item.to === ""}
                  className={({ isActive }) =>
                    `block rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                      isActive ? "bg-gold-500/15 text-gold-400" : "text-white/90 hover:bg-white/5"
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
      className="flex items-center rounded-full border border-white/20 p-0.5 text-xs font-semibold"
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
            lang === l.code ? "bg-gold-500 text-maroon-950" : "text-white/70 hover:text-white"
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}

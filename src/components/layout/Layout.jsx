import { Outlet, useLocation, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useLanguage } from "../../context/LanguageContext";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingWhatsApp from "../shared/FloatingWhatsApp";
import StructuredData from "../shared/StructuredData";

export default function Layout() {
  const { lang: routeLang } = useParams();
  const { setLang } = useLanguage();
  const location = useLocation();

  // URL is the source of truth for language — keeps /en and /ta in sync.
  useEffect(() => {
    if (routeLang === "en" || routeLang === "ta") setLang(routeLang);
  }, [routeLang, setLang]);
  return (
    <div className="flex min-h-screen flex-col">
      <StructuredData />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold-500 focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-maroon-950"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1 pt-20">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <FloatingWhatsApp lang={routeLang} />
    </div>
  );
}

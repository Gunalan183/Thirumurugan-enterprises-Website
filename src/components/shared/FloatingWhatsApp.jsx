import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { BUSINESS, defaultWhatsAppMessage, whatsappLink } from "../../constants/business";

export default function FloatingWhatsApp({ lang }) {
  const { t } = useLanguage();
  const href = whatsappLink(BUSINESS.whatsappNumbers[0], defaultWhatsAppMessage(lang));

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("common.whatsappEnquiry")}
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition-transform duration-300 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.4 }}
    >
      <MessageCircle size={26} fill="currentColor" />
    </motion.a>
  );
}

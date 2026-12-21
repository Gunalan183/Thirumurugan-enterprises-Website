import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { INITIAL_LOCATIONS } from "../../constants/business";
import { submitEnquiry } from "../../services/enquiries";

const schemaFor = (t) =>
  z.object({
    name: z.string().trim().min(2, t("common.required")),
    website: z.string().optional(), // honeypot — must stay empty
    mobile: z
      .string()
      .trim()
      .regex(/^[6-9]\d{9}$/, t("common.invalidMobile")),
    email: z
      .string()
      .trim()
      .optional()
      .refine((v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), t("common.invalidEmail")),
    service: z.string().min(1, t("common.required")),
    location: z.string().min(1, t("common.required")),
    budget: z.string().trim().optional(),
    message: z.string().trim().min(5, t("common.required")),
  });

const inputCls =
  "w-full rounded-xl border border-warmgrey-300 bg-white px-4 py-3 text-sm text-charcoal-900 placeholder:text-charcoal-500/60 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 transition-colors";
const errorCls = "mt-1 text-xs text-red-600";
const labelCls = "mb-1.5 block text-sm font-semibold text-charcoal-700";

export default function EnquiryForm({ defaultService }) {
  const { lang, t } = useLanguage();
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [rateLimited, setRateLimited] = useState(false);
  const mountedAt = useRef(Date.now());
  const services = t("common.servicesList");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schemaFor(t)),
    defaultValues: { service: defaultService || "" },
  });

  const onSubmit = async (data) => {
    // Honeypot: bots fill hidden fields — pretend success, store nothing.
    if (data.website) {
      setStatus("success");
      return;
    }
    // Time-trap: real users can't submit in under 3 seconds.
    if (Date.now() - mountedAt.current < 3000) {
      setStatus("error");
      return;
    }
    // Rate limit: one submission per 60 seconds per browser.
    const last = Number(localStorage.getItem("te-last-enquiry") || 0);
    if (Date.now() - last < 60000) {
      setRateLimited(true);
      return;
    }
    setStatus("submitting");
    try {
      await submitEnquiry(data);
      localStorage.setItem("te-last-enquiry", String(Date.now()));
      await new Promise((r) => setTimeout(r, 400));
      setStatus("success");
      reset({ service: defaultService || "" });
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-green-200 bg-green-50 p-10 text-center">
        <CheckCircle2 size={48} className="text-green-600" />
        <p className="mt-4 font-display text-xl font-semibold text-charcoal-900">{t("common.enquirySuccess")}</p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-burgundy-600 hover:underline"
        >
          {lang === "ta" ? "மற்றொரு விசாரணை" : "Submit another enquiry"}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {/* Honeypot — hidden from users, bots fill it */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        {...register("website")}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="ef-name">{t("common.name")} *</label>
          <input id="ef-name" className={inputCls} placeholder={t("common.name")} {...register("name")} />
          {errors.name && <p className={errorCls}>{errors.name.message}</p>}
        </div>
        <div>
          <label className={labelCls} htmlFor="ef-mobile">{t("common.mobile")} *</label>
          <input id="ef-mobile" className={inputCls} placeholder="98765 43210" inputMode="numeric" maxLength={10} {...register("mobile")} />
          {errors.mobile && <p className={errorCls}>{errors.mobile.message}</p>}
        </div>
      </div>

      <div>
        <label className={labelCls} htmlFor="ef-email">{t("common.email")} {t("common.optional")}</label>
        <input id="ef-email" type="email" className={inputCls} placeholder="you@example.com" {...register("email")} />
        {errors.email && <p className={errorCls}>{errors.email.message}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="ef-service">{t("common.interestedService")} *</label>
          <select id="ef-service" className={inputCls} {...register("service")}>
            <option value="">{t("common.selectService")}</option>
            {Object.entries(services).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
          {errors.service && <p className={errorCls}>{errors.service.message}</p>}
        </div>
        <div>
          <label className={labelCls} htmlFor="ef-location">{t("common.preferredLocation")} *</label>
          <select id="ef-location" className={inputCls} {...register("location")}>
            <option value="">{t("common.selectLocation")}</option>
            {INITIAL_LOCATIONS.map((l) => (
              <option key={l.slug} value={l.slug}>{lang === "ta" ? taName(l.slug) : l.name}</option>
            ))}
          </select>
          {errors.location && <p className={errorCls}>{errors.location.message}</p>}
        </div>
      </div>

      <div>
        <label className={labelCls} htmlFor="ef-budget">{t("common.budget")} {t("common.optional")}</label>
        <input id="ef-budget" className={inputCls} placeholder="e.g. ₹30,00,000" {...register("budget")} />
      </div>

      <div>
        <label className={labelCls} htmlFor="ef-message">{t("common.message")} *</label>
        <textarea id="ef-message" rows={4} className={`${inputCls} resize-none`} placeholder={t("common.message")} {...register("message")} />
        {errors.message && <p className={errorCls}>{errors.message.message}</p>}
      </div>

      {status === "error" && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{t("common.enquiryError")}</p>}
      {rateLimited && (
        <p className="rounded-lg bg-gold-500/10 px-4 py-3 text-sm text-maroon-900">
          {lang === "ta"
            ? "தயவுசெய்து ஒரு நிமிடத்திற்கு பிறகு மீண்டும் முயற்சிக்கவும்."
            : "Please wait a moment before submitting again."}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-maroon-800 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-maroon-700 hover:shadow-gold disabled:opacity-60"
      >
        {status === "submitting" ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
        {status === "submitting" ? t("common.submitting") : t("common.submitEnquiry")}
      </button>
      <p className="text-center text-xs text-charcoal-500">
        {lang === "ta"
          ? "விசாரணை பாதுகாப்பாகச் சேமிக்கப்படும்."
          : "Your enquiry is stored securely."}
      </p>
    </form>
  );
}

function taName(slug) {
  return { nainarkuppam: "நைனார்குப்பம்", othiyur: "ஓதியூர்", cheyyur: "செய்யூர்", chengalpattu: "செங்கல்பட்டு" }[slug] || slug;
}

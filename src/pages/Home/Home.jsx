import { useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Award, Handshake, HeartHandshake, MapPin, MessageSquareText, PhoneCall, Search, ShieldCheck } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { BUSINESS, INITIAL_LOCATIONS, PROPERTY_TYPES, LISTING_TYPES } from "../../constants/business";
import { useProperties } from "../../hooks/useProperties";
import SearchBar from "../../components/homepage/SearchBar";
import PropertyCard from "../../components/properties/PropertyCard";
import SectionHeading from "../../components/shared/SectionHeading";
import Reveal from "../../components/animations/Reveal";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import { usePageTitle } from "../../hooks/usePageTitle";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  { key: "sale", icon: Handshake },
  { key: "purchase", icon: ShieldCheck },
  { key: "rental", icon: HeartHandshake },
];

const WHY_ICONS = [Handshake, MessageSquareText, HeartHandshake, PhoneCall, Award];

const AREA_TA = { nainarkuppam: "நைனார்குப்பம்", othiyur: "ஓதியூர்", cheyyur: "செய்யூர்", chengalpattu: "செங்கல்பட்டு" };

export default function Home() {
  const { lang, t } = useLanguage();
  const { lang: routeLang } = useParams();
  const heroRef = useRef(null);
  const base = `/${routeLang || lang}`;
  const { properties } = useProperties();
  const featured = properties.filter((p) => p.isFeatured && p.status === "available").slice(0, 3);
  const services = t("servicesPage.items");
  const whyItems = t("home.whyItems");
  usePageTitle(
    lang === "ta"
      ? "Thirumurugan Enterprises | ஓதியூர், செய்யூர், ECR ரியல் எஸ்டேட்"
      : "Thirumurugan Enterprises | Real Estate in Othiyur, Cheyyur & ECR"
  );

  // GSAP hero parallax — decorative layers drift at different speeds on scroll.
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(".hero-parallax-slow", {
        yPercent: -18,
        ease: "none",
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 0.6 },
      });
      gsap.to(".hero-parallax-fast", {
        yPercent: -34,
        ease: "none",
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 0.9 },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div>
      {/* HERO */}
      <section ref={heroRef} className="relative overflow-hidden bg-maroon-950">
        {/* Layered backdrop: deep gradient + fine grid + gold glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgba(198,165,107,0.16),transparent_50%),radial-gradient(ellipse_at_85%_100%,rgba(143,38,61,0.55),transparent_55%),linear-gradient(180deg,#3d1019_0%,#4a1420_55%,#2c0d16_100%)]" />
        <div
          className="absolute inset-0 opacity-[0.13]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse at 30% 20%, black 30%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse at 30% 20%, black 30%, transparent 75%)",
          }}
        />
        {/* Parallax decorative layers */}
        <div className="hero-parallax-slow pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="hero-parallax-fast pointer-events-none absolute -right-24 bottom-0 h-[28rem] w-[28rem] rounded-full bg-burgundy-500/20 blur-3xl" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-maroon-950 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-24 sm:px-6 lg:px-8 lg:pt-32">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Copy */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-3"
              >
                <span className="h-px w-10 bg-gold-500" />
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400 sm:text-sm">
                  {BUSINESS.nameDisplay} · {BUSINESS.primaryLocation}
                </p>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 font-display text-4xl font-semibold leading-[1.12] text-white sm:text-5xl lg:text-[4.2rem]"
              >
                {t("home.heroTitle")}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
              >
                {t("home.heroDescription")}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <Button to={`${base}/properties`} variant="gold" size="lg">
                  {t("common.exploreProperties")} <ArrowRight size={18} />
                </Button>
                <Button to={`${base}/contact`} variant="light" size="lg">
                  {t("common.contactUs")}
                </Button>
              </motion.div>

            </div>

            {/* Showcase card */}
            <motion.div
              initial={{ opacity: 0, y: 40, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative hidden lg:block"
            >
              <div className="glass overflow-hidden rounded-3xl">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="https://picsum.photos/seed/te-hero-estate/900/600"
                    alt="Premium property"
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/80 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-gold-500 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-widest text-maroon-950">
                    {lang === "ta" ? LISTING_TYPES[0].ta : LISTING_TYPES[0].en}
                  </span>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-gold-300">Othiyur · ECR</p>
                      <p className="font-display text-lg font-semibold text-white">
                        {lang === "ta" ? PROPERTY_TYPES[0].ta : PROPERTY_TYPES[0].en}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between bg-white/[0.06] px-5 py-4">
                  <div className="flex gap-6 text-sm text-white/80">
                    <span><strong className="text-gold-400">2,400</strong> sqft</span>
                    <span><strong className="text-gold-400">18 ft</strong> road</span>
                  </div>
                  <span className="text-sm font-semibold text-gold-400">₹45L</span>
                </div>
              </div>
              {/* Floating accent card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="glass absolute -bottom-8 -left-10 flex items-center gap-3 rounded-2xl px-5 py-4"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500/20">
                  <Handshake size={20} className="text-gold-400" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{t("home.servicesTitle")}</p>
                  <p className="text-xs text-white/60">Sale · Purchase · Rental</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Search — in-flow glass card below hero copy */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="relative z-10 mx-auto -mt-2 max-w-6xl px-4 pb-14 sm:px-6 lg:px-8"
        >
          <div className="glass rounded-3xl p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="font-display text-lg font-semibold text-white">{t("home.searchTitle")}</h2>
                  <p className="text-xs text-white/60">{t("home.searchSubtitle")}</p>
                </div>
                <Search size={20} className="text-gold-400" />
              </div>
              <SearchBar dark />
            </div>
        </motion.div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="bg-ivory-100 pb-20 pt-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center">
            <SectionHeading
              eyebrow={lang === "ta" ? "சிறப்பம்சங்கள்" : "Featured"}
              title={t("home.featuredProperties")}
              subtitle={t("home.featuredSubtitle")}
            />
            <Button to={`${base}/properties`} variant="outline" size="sm" className="mt-6">
              {t("nav.properties")} <ArrowRight size={15} />
            </Button>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.1}>
                <PropertyCard property={p} />
              </Reveal>
            ))}
          </div>
          {featured.length === 0 && (
            <p className="mt-8 text-center text-charcoal-500">{t("home.noProperties")}</p>
          )}
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-gradient-to-br from-maroon-800 via-burgundy-600 to-maroon-950">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(198,165,107,0.25),transparent_50%)]" />
                <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-gold-500/30 bg-maroon-950/60 p-5 backdrop-blur">
                  <p className="font-display text-lg font-semibold text-white">{BUSINESS.nameDisplay}</p>
                  <p className="mt-1 text-xs text-gold-400">{BUSINESS.primaryLocation}</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-gold-500 px-6 py-5 shadow-gold sm:block">
                <p className="font-display text-2xl font-bold text-maroon-950">{BUSINESS.taglineEn.split(" ").slice(0, 2).join(" ")}</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-maroon-950/70">Est. Trust</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-burgundy-600">
              {lang === "ta" ? "எங்களைப் பற்றி" : "About Us"}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-charcoal-900 sm:text-4xl">
              {t("home.aboutTitle")}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-charcoal-500">{t("home.aboutText")}</p>
            <div className="mt-8">
              <Button to={`${base}/about`} variant="primary">
                {t("home.aboutCta")} <ArrowRight size={16} />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-3 mt-6 overflow-hidden rounded-[2rem] bg-maroon-800 py-20 sm:mx-6 lg:mx-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading dark eyebrow={lang === "ta" ? "சேவைகள்" : "What We Do"} title={t("home.servicesTitle")} subtitle={t("home.servicesSubtitle")} />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SERVICES.map((s, i) => {
              const data = services[s.key];
              const Icon = s.icon;
              return (
                <Reveal key={s.key} delay={i * 0.1}>
                  <Link
                    to={`${base}/services`}
                    className="group block h-full rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur transition-all duration-300 hover:border-gold-500/50 hover:bg-white/10"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-500 text-maroon-950 transition-transform duration-300 group-hover:scale-110">
                      <Icon size={26} />
                    </span>
                    <h3 className="mt-6 font-display text-xl font-semibold text-white">
                      {lang === "ta" ? data.taTitle : data.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">{data.description}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold-400 transition-transform group-hover:translate-x-1">
                      {t("common.learnMore")} <ArrowRight size={15} />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-ivory-100 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={lang === "ta" ? "எங்கள் வாக்குறுதி" : "Our Promise"} title={t("home.whyTitle")} subtitle={t("home.whySubtitle")} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {whyItems.map((item, i) => {
              const Icon = WHY_ICONS[i] || Handshake;
              return (
                <Reveal key={item.title} delay={i * 0.08}>
                  <Card hover className="h-full p-6 text-center">
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-maroon-800/5 text-maroon-800">
                      <Icon size={22} />
                    </span>
                    <h3 className="mt-4 font-display text-base font-semibold text-charcoal-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-500">{item.text}</p>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* AREAS WE SERVE */}
      {/* AREAS WE SERVE */}
      <section className="relative mx-3 mt-6 overflow-hidden rounded-[2rem] bg-gradient-to-br from-maroon-900 via-maroon-800 to-burgundy-600 py-20 sm:mx-6 lg:mx-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(198,165,107,0.18),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading dark eyebrow={lang === "ta" ? "சேவை பகுதி" : "Coverage"} title={t("home.areasTitle")} subtitle={t("home.areasSubtitle")} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INITIAL_LOCATIONS.map((loc, i) => (
              <Reveal key={loc.slug} delay={i * 0.08}>
                <Link
                  to={`${base}/locations/${loc.slug}`}
                  className="group glass relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition-all duration-300 hover:border-gold-400/50 hover:bg-white/10"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-500 text-maroon-950 transition-transform duration-300 group-hover:scale-110">
                    <MapPin size={20} />
                  </span>
                  <div>
                    <p className="font-display font-semibold text-white">{lang === "ta" ? AREA_TA[loc.slug] : loc.name}</p>
                    <p className="text-xs text-gold-300/80">{t("locations.viewProperties")}</p>
                  </div>
                  <ArrowRight size={16} className="ml-auto text-white/50 transition-all group-hover:translate-x-1 group-hover:text-gold-400" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS TEASER */}
      <section className="relative mx-3 mt-6 overflow-hidden rounded-[2rem] bg-gradient-to-br from-charcoal-900 via-[#2e2a33] to-charcoal-700 py-20 sm:mx-6 lg:mx-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(198,165,107,0.18),transparent_55%)]" />
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <SectionHeading dark eyebrow={lang === "ta" ? "வாடிக்கையாளர் கருத்துகள்" : "Client Stories"} title={t("home.testimonialsTitle")} subtitle={t("home.testimonialsSubtitle")} />
          <Reveal delay={0.15}>
            <div className="glass mx-auto mt-10 max-w-xl rounded-3xl px-8 py-8">
              <p className="text-sm leading-relaxed text-white/70">{t("testimonials.empty")}</p>
            </div>
            <div className="mt-8">
              <Button to={`${base}/testimonials`} variant="light">{t("nav.testimonials")}</Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative mx-3 mt-6 mb-6 overflow-hidden rounded-[2rem] bg-white py-20 shadow-[0_20px_60px_rgb(37_35_41/0.08)] ring-1 ring-warmgrey-300/50 sm:mx-6 lg:mx-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(198,165,107,0.18),transparent_60%),radial-gradient(ellipse_at_85%_-10%,rgba(143,38,61,0.08),transparent_55%)]" />
        <div className="hero-parallax-slow pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="hero-parallax-fast pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-burgundy-500/10 blur-3xl" />
        <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-7 px-4 text-center sm:px-6">
          <div className="flex items-center gap-4">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-gold-500" />
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-burgundy-600">
              {lang === "ta" ? "தொடங்குங்கள்" : "Get Started"}
            </p>
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-gold-500" />
          </div>
          <h2 className="font-display text-3xl font-semibold leading-tight text-charcoal-900 sm:text-4xl lg:text-5xl">
            {t("home.ctaTitle")}
          </h2>
          <div className="h-px w-28 bg-gradient-to-r from-gold-500 to-gold-300" />
          <p className="max-w-xl text-base leading-relaxed text-charcoal-500 sm:text-lg">{t("home.ctaText")}</p>
          <div className="mt-2 flex flex-wrap justify-center gap-4">
            <Button to={`${base}/contact`} variant="gold" size="lg">{t("common.contactUs")}</Button>
            <a
              href={`tel:${BUSINESS.phonePrimary.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 rounded-full border border-maroon-800/20 bg-white px-8 py-4 text-base font-semibold text-maroon-800 transition-all duration-300 hover:border-gold-500 hover:text-maroon-700"
            >
              <PhoneCall size={18} className="text-gold-600" /> {BUSINESS.phonePrimary}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

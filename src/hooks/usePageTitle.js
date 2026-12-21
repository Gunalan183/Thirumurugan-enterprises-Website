import { useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";

const SITE_NAME = "Thirumurugan Enterprises";
const DEFAULT_DESC =
  "Thirumurugan Enterprises - Real estate services in Othiyur, Cheyyur, ECR (East Coast Road) and Chengalpattu. Property sale, purchase and rental with personal assistance.";
const SITE_KEYWORDS =
  "Thirumurugan Enterprises, Othiyur real estate, Cheyyur property, ECR East Coast Road plots, Nainarkuppam land, Chengalpattu houses for sale, property rental Cheyyur";

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * Full per-page SEO: title, description, canonical, Open Graph, Twitter card,
 * html lang and og:locale. Call once per page.
 */
export function usePageTitle(title, description) {
  const location = useLocation();
  const { lang } = useParams();

  useEffect(() => {
    const desc = description || DEFAULT_DESC;
    const canonical = `${window.location.origin}${location.pathname}`;
    const fullTitle = title
      ? title.includes("|") ? title : `${title} | ${SITE_NAME}`
      : `${SITE_NAME} | Real Estate in Othiyur, Cheyyur & ECR`;
    const locale = lang === "ta" ? "ta_IN" : "en_IN";

    document.title = fullTitle;
    document.documentElement.lang = lang === "ta" ? "ta" : "en";

    upsertMeta("name", "description", desc);
    upsertMeta("name", "keywords", SITE_KEYWORDS);
    upsertLink("canonical", canonical);

    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:description", desc);
    upsertMeta("property", "og:url", canonical);
    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:locale", locale);
    upsertMeta("property", "og:locale:alternate", lang === "ta" ? "en_IN" : "ta_IN");

    upsertMeta("name", "twitter:card", "summary");
    upsertMeta("name", "twitter:title", fullTitle);
    upsertMeta("name", "twitter:description", desc);

    return () => {
      document.title = `${SITE_NAME} | Real Estate in Othiyur, Cheyyur & ECR`;
    };
  }, [title, description, location.pathname, lang]);
}

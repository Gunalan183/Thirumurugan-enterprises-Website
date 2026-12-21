export function formatPrice(price, lang = "en") {
  if (price == null) return null;
  const num = Number(price);
  if (Number.isNaN(num)) return null;
  if (lang === "ta") {
    // Indian numbering with Tamil labels handled by caller via t("common.perMonth")
    return `₹${num.toLocaleString("en-IN")}`;
  }
  return `₹${num.toLocaleString("en-IN")}`;
}

export function formatArea(area, unit) {
  const num = Number(area);
  if (Number.isNaN(num)) return "";
  const formatted = num % 1 === 0 ? num.toLocaleString("en-IN") : num.toLocaleString("en-IN", { maximumFractionDigits: 2 });
  return `${formatted} ${unit}`;
}

export function getPropertyText(property, lang) {
  return lang === "ta" ? property.ta : property.en;
}

export function getLocationName(locationSlug, lang, locations = []) {
  const loc = locations.find((l) => l.slug === locationSlug);
  if (!loc) return locationSlug;
  return lang === "ta" ? loc.nameTa : loc.nameEn;
}

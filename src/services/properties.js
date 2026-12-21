import { DEV_PROPERTIES, DEV_LOCATIONS, IS_DEV_DATA } from "../data/devProperties";

// Service layer: today it reads clearly-labelled development data.
// Phase 4 will replace the internals with Supabase queries; the exported
// function signatures stay the same so pages don't change.

const locMap = Object.fromEntries(DEV_LOCATIONS.map((l) => [l.slug, l]));

function normalize(p) {
  const loc = locMap[p.location_slug];
  return {
    slug: p.slug,
    isDev: p.isDev,
    propertyType: p.property_type,
    listingType: p.listing_type,
    price: p.price,
    area: p.area,
    areaUnit: p.area_unit,
    locationSlug: p.location_slug,
    locationName: loc ? loc.nameEn : p.location_slug,
    locationNameTa: loc ? loc.nameTa : p.location_slug,
    address: p.address,
    status: p.status,
    isFeatured: p.is_featured,
    images: p.images,
    amenities: p.amenities || [],
    roadAccess: p.road_access || "",
    documentation: p.documentation || "",
    en: p.en,
    ta: p.ta,
  };
}

export function getAllProperties() {
  return DEV_PROPERTIES.map(normalize);
}

export function getFeaturedProperties(limit = 6) {
  return getAllProperties()
    .filter((p) => p.isFeatured && p.status === "available")
    .slice(0, limit);
}

export function getPropertyBySlug(slug) {
  const found = DEV_PROPERTIES.find((p) => p.slug === slug);
  return found ? normalize(found) : null;
}

export function getSimilarProperties(property, limit = 3) {
  return getAllProperties()
    .filter((p) => p.slug !== property.slug && p.propertyType === property.propertyType)
    .slice(0, limit);
}

export function getLocations() {
  return DEV_LOCATIONS.map((l) => ({
    ...l,
    properties: getAllProperties().filter((p) => p.locationSlug === l.slug),
  }));
}

const UNIT_TO_SQFT = { sqft: 1, sqm: 10.7639, cents: 435.6, acre: 43560 };

function toSqft(area, unit) {
  return area * (UNIT_TO_SQFT[unit] || 1);
}

export function filterProperties(filters = {}, list = getAllProperties()) {
  return filterPropertyList(list, filters);
}

export function filterPropertyList(list, {
  listingType,
  propertyType,
  locationSlug,
  minPrice,
  maxPrice,
  minArea,
  maxArea,
  areaUnit,
  status,
} = {}) {
  return list.filter((p) => {
    if (listingType && listingType !== "all" && p.listingType !== listingType) return false;
    if (propertyType && propertyType !== "all" && p.propertyType !== propertyType) return false;
    if (locationSlug && locationSlug !== "all" && p.locationSlug !== locationSlug) return false;
    if (status && status !== "all" && p.status !== status) return false;
    if (p.price != null) {
      if (minPrice && p.price < Number(minPrice)) return false;
      if (maxPrice && p.price > Number(maxPrice)) return false;
    } else {
      // Price-on-request items are excluded when a price bound is set.
      if (minPrice || maxPrice) return false;
    }
    if (minArea || maxArea) {
      const sqft = toSqft(p.area, p.areaUnit);
      const lo = minArea ? Number(minArea) * (UNIT_TO_SQFT[areaUnit] || 1) : 0;
      const hi = maxArea ? Number(maxArea) * (UNIT_TO_SQFT[areaUnit] || 1) : Infinity;
      if (sqft < lo || sqft > hi) return false;
    }
    return true;
  });
}

export function searchProperties({ location, listingType, minPrice, maxPrice }) {
  return filterProperties({
    locationSlug: location && location !== "all" ? location : undefined,
    listingType: listingType && listingType !== "all" ? listingType : undefined,
    minPrice,
    maxPrice,
  });
}

export { IS_DEV_DATA };

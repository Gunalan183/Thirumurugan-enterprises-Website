import { BUSINESS } from "../../constants/business";

const data = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: BUSINESS.name,
  alternateName: [
    BUSINESS.nameDisplay,
    "Thirumurugan Enterprises Othiyur",
    "Thirumurugan Enterprises ECR",
    "Thirumurugan Enterprises Cheyyur",
  ],
  description:
    "Real estate services in Othiyur, Cheyyur, ECR (East Coast Road), Nainarkuppam and Chengalpattu — property sale, purchase and rental with personal assistance.",
  slogan: BUSINESS.taglineEn,
  url: typeof window !== "undefined" ? window.location.origin : "",
  telephone: BUSINESS.phonePrimary,
  email: BUSINESS.email,
  founder: { "@type": "Person", name: BUSINESS.proprietor },
  address: {
    "@type": "PostalAddress",
    streetAddress: "No. 225, Othiyur Ellaiamman Koil Check Post, Nainarkuppam Post, Cheyyur Taluk",
    addressLocality: "Othiyur",
    addressRegion: "Tamil Nadu",
    postalCode: "603302",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.coordinates.lat,
    longitude: BUSINESS.coordinates.lng,
  },
  areaServed: [
    { "@type": "City", name: "Othiyur" },
    { "@type": "City", name: "Cheyyur" },
    { "@type": "City", name: "Nainarkuppam" },
    { "@type": "AdministrativeArea", name: "Chengalpattu" },
    { "@type": "Place", name: "East Coast Road (ECR)" },
    { "@type": "AdministrativeArea", name: "Tamil Nadu" },
  ],
  knowsAbout: [
    "Residential plots",
    "Agricultural land",
    "Independent houses",
    "Apartments",
    "Commercial properties",
    "Property rental",
    "Property sale",
    "Property purchase",
  ],
  priceRange: "₹₹",
  openingHours: "Mo-Sa 09:00-18:00",
};

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

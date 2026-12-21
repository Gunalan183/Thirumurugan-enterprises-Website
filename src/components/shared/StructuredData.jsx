import { BUSINESS } from "../../constants/business";

const data = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: BUSINESS.name,
  alternateName: BUSINESS.nameDisplay,
  description: BUSINESS.taglineEn,
  telephone: BUSINESS.phonePrimary,
  email: BUSINESS.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "No. 225, Othiyur Ellaiamman Koil Check Post, Nainarkuppam Post, Cheyyur Taluk",
    addressLocality: "Chengalpattu",
    addressRegion: "Tamil Nadu",
    postalCode: "603302",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.coordinates.lat,
    longitude: BUSINESS.coordinates.lng,
  },
  areaServed: ["Cheyyur", "Chengalpattu", "Nainarkuppam", "Othiyur", "Tamil Nadu"],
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

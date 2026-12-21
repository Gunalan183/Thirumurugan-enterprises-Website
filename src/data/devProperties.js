/**
 * DEVELOPMENT SAMPLE DATA — NOT REAL BUSINESS LISTINGS.
 *
 * These records exist only so the frontend can be built and tested before
 * the Supabase backend (Phase 4) is connected. They are clearly fictional
 * and must never be presented as genuine Thirumurugan Enterprises listings.
 * The service layer (src/services/properties.js) will switch to Supabase
 * queries once credentials are configured; until then `isDevData` is true.
 */

export const IS_DEV_DATA = true;

const img = (seed) => `https://picsum.photos/seed/${seed}/1200/800`;

export const DEV_LOCATIONS = [
  { slug: "nainarkuppam", nameEn: "Nainarkuppam", nameTa: "நைனார்குப்பம்" },
  { slug: "othiyur", nameEn: "Othiyur", nameTa: "ஓதியூர்" },
  { slug: "cheyyur", nameEn: "Cheyyur", nameTa: "செய்யூர்" },
  { slug: "chengalpattu", nameEn: "Chengalpattu", nameTa: "செங்கல்பட்டு" },
];

export const DEV_PROPERTIES = [
  {
    slug: "dev-residential-plot-cheyyur",
    isDev: true,
    property_type: "residential_plot",
    listing_type: "sale",
    price: 4500000,
    area: 2400,
    area_unit: "sqft",
    location_slug: "cheyyur",
    address: "Near Cheyyur Bus Stand, Cheyyur",
    status: "available",
    is_featured: true,
    images: [img("te-plot1-a"), img("te-plot1-b"), img("te-plot1-c")],
    amenities: ["Road access", "Electricity connection", "Water connection", "Boundary wall"],
    road_access: "18 ft blacktop road on two sides",
    documentation: "Parent documents available; EC will be provided at time of sale",
    en: {
      title: "Residential Plot – Cheyyur (DEV SAMPLE)",
      description:
        "A well-located residential plot near Cheyyur town. Suitable for building a family home. Clear title, ready for registration.",
    },
    ta: {
      title: "குடியிருப்பு நிலம் – செய்யூர் (டெவ் மாதிரி)",
      description:
        "செய்யூர் நகருக்கு அருகில் நன்கு அமைந்த குடியிருப்பு நிலம். குடும்ப வீடு கட்ட ஏற்றது. தெளிவான உரிமை, பதிவு செய்ய தயாராக உள்ளது.",
    },
  },
  {
    slug: "dev-agricultural-land-nainarkuppam",
    isDev: true,
    property_type: "agricultural_land",
    listing_type: "sale",
    price: 2800000,
    area: 1.5,
    area_unit: "acre",
    location_slug: "nainarkuppam",
    address: "Nainarkuppam village limits",
    status: "available",
    is_featured: true,
    images: [img("te-agri1-a"), img("te-agri1-b")],
    amenities: ["Borewell", "Fencing", "Farm road access"],
    road_access: "Village road connecting to main road",
    documentation: "Patta and chitta available for verification",
    en: {
      title: "Agricultural Land – Nainarkuppam (DEV SAMPLE)",
      description:
        "Fertile agricultural land suitable for cultivation. Good water availability and farm access road.",
    },
    ta: {
      title: "விவசாய நிலம் – நைனார்குப்பம் (டெவ் மாதிரி)",
      description:
        "விவசாயத்துக்கு ஏற்ற வளமான நிலம். நல்ல நீர் கிடைக்கும் தன்மை மற்றும் பண்ணை சாலை அணுகல் உள்ளது.",
    },
  },
  {
    slug: "dev-individual-house-othiyur",
    isDev: true,
    property_type: "individual_house",
    listing_type: "sale",
    price: 7500000,
    area: 1800,
    area_unit: "sqft",
    location_slug: "othiyur",
    address: "Othiyur main road",
    status: "available",
    is_featured: false,
    images: [img("te-house1-a"), img("te-house1-b"), img("te-house1-c"), img("te-house1-d")],
    amenities: ["3 BHK layout", "East-facing", "Parking", "Garden area", "Water connection"],
    road_access: "Broad village road, 30 ft",
    documentation: "Sale deed and tax receipts available",
    en: {
      title: "Individual House – Othiyur (DEV SAMPLE)",
      description:
        "Spacious east-facing house with garden area. Well-maintained and ready to occupy.",
    },
    ta: {
      title: "தனிப்பட்ட வீடு – ஓதியூர் (டெவ் மாதிரி)",
      description:
        "தோட்டப் பகுதி கொண்ட விசாலமான கிழக்கு நோக்கிய வீடு. நன்றாக பராமரிக்கப்பட்டு, உடனடியாக குடியிருப்பதற்கு தயார்.",
    },
  },
  {
    slug: "dev-apartment-chengalpattu",
    isDev: true,
    property_type: "apartment",
    listing_type: "sale",
    price: 6200000,
    area: 1200,
    area_unit: "sqft",
    location_slug: "chengalpattu",
    address: "Chengalpattu town",
    status: "available",
    is_featured: true,
    images: [img("te-apt1-a"), img("te-apt1-b")],
    amenities: ["2 BHK", "Lift", "Water tank", "Security"],
    road_access: "Near main road, bus stand nearby",
    documentation: "Builder documents available on request",
    en: {
      title: "Apartment – Chengalpattu (DEV SAMPLE)",
      description:
        "Well-connected 2 BHK apartment in Chengalpattu town with essential amenities.",
    },
    ta: {
      title: "அடுக்குமாடி வீடு – செங்கல்பட்டு (டெவ் மாதிரி)",
      description:
        "செங்கல்பட்டு நகரத்தில் நன்கு இணைக்கப்பட்ட 2 BHK அடுக்குமாடி வீடு, அத்தியாவசிய வசதிகளுடன்.",
    },
  },
  {
    slug: "dev-rental-house-cheyyur",
    isDev: true,
    property_type: "individual_house",
    listing_type: "rent",
    price: 15000,
    area: 1400,
    area_unit: "sqft",
    location_slug: "cheyyur",
    address: "Cheyyur",
    status: "available",
    is_featured: false,
    images: [img("te-rent1-a"), img("te-rent1-b")],
    amenities: ["2 BHK", "Furnished", "Water connection"],
    road_access: "Residential area",
    documentation: "Rental agreement as per mutual terms",
    en: {
      title: "House for Rent – Cheyyur (DEV SAMPLE)",
      description:
        "Furnished 2 BHK house available on rent in Cheyyur. Suitable for a small family.",
    },
    ta: {
      title: "வீடு வாடகைக்கு – செய்யூர் (டெவ் மாதிரி)",
      description:
        "செய்யூரில் வாடகைக்கு கிடைக்கும் 2 BHK வீடு. சிறிய குடும்பத்திற்கு ஏற்றது.",
    },
  },
  {
    slug: "dev-commercial-land-chengalpattu",
    isDev: true,
    property_type: "commercial",
    listing_type: "sale",
    price: null,
    area: 6000,
    area_unit: "sqft",
    location_slug: "chengalpattu",
    address: "Chengalpattu main road",
    status: "available",
    is_featured: false,
    images: [img("te-comm1-a"), img("te-comm1-b")],
    amenities: ["Highway frontage", "Wide road access"],
    road_access: "National highway facing plot",
    documentation: "Documents available on verification",
    en: {
      title: "Commercial Land – Chengalpattu (DEV SAMPLE)",
      description:
        "Commercial land on the main road, suitable for shops, offices or business use. Price on request.",
    },
    ta: {
      title: "வணிக நிலம் – செங்கல்பட்டு (டெவ் மாதிரி)",
      description:
        "வணிக நிலம் — சாலை முகப்பு, கடைகள், அலுவலகங்கள் அல்லது வணிக பயன்பாட்டுக்கு ஏற்றது. விலையை வினவவும்.",
    },
  },
];

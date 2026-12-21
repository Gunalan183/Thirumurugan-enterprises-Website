export const BUSINESS = {
  name: "THIRUMURUGAN ENTERPRISES",
  nameDisplay: "Thirumurugan Enterprises",
  proprietor: "Sengen(i) (A) Raja",
  taglineEn: "Your Property Journey Starts With Trust.",
  taglineTa: "உங்கள் சொத்து பயணம் நம்பிக்கையுடன் தொடங்கட்டும்!",
  category: "Real Estate Services",
  phones: ["+91 99405 91551", "+91 97877 58369"],
  phonePrimary: "+91 99405 91551",
  phoneAlternate: "+91 97877 58369",
  whatsappNumbers: ["919940591551", "919778758369"],
  email: "thirumuruganenterprises2003@gmail.com",
  address: {
    line1: "No. 225, Othiyur Ellaiamman Koil Check Post,",
    line2: "Nainarkuppam Post, Cheyyur Taluk,",
    line3: "Chengalpattu District, Tamil Nadu – 603302.",
  },
  primaryLocation: "Othiyur, Cheyyur (ECR), Chengalpattu, Tamil Nadu",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3897.949131714234!2d80.02944157506558!3d12.319210787939285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTLCsDE5JzA5LjIiTiA4MMKwMDEnNTUuMyJF!5e0!3m2!1sen!2sin!4v1797853705653!5m2!1sen!2sin",
  coordinates: { lat: 12.319210787939285, lng: 80.02944157506558 },
  social: {
    // Populated by admin via site_settings; empty until supplied.
    facebook: "",
    instagram: "",
    youtube: "",
  },
};

export const PROPERTY_TYPES = [
  { id: "residential_plot", en: "Residential Plots", ta: "குடியிருப்பு நிலங்கள்" },
  { id: "agricultural_land", en: "Agricultural Lands", ta: "விவசாய நிலங்கள்" },
  { id: "individual_house", en: "Individual Houses", ta: "தனிப்பட்ட வீடுகள்" },
  { id: "apartment", en: "Apartments", ta: "அடுக்குமாடி வீடுகள்" },
  { id: "commercial", en: "Commercial Properties", ta: "வணிக சொத்துகள்" },
  { id: "rental", en: "Rental Properties", ta: "வாடகை சொத்துகள்" },
];

export const LISTING_TYPES = [
  { id: "sale", en: "For Sale", ta: "விற்பனைக்கு" },
  { id: "rent", en: "For Rent", ta: "வாடகைக்கு" },
];

export const INITIAL_LOCATIONS = [
  { name: "Nainarkuppam", slug: "nainarkuppam" },
  { name: "Othiyur", slug: "othiyur" },
  { name: "Cheyyur", slug: "cheyyur" },
  { name: "Chengalpattu", slug: "chengalpattu" },
];

export function whatsappLink(phone, message) {
  const num = phone.replace(/\D/g, "");
  const text = encodeURIComponent(message);
  return `https://wa.me/${num}?text=${text}`;
}

export function defaultWhatsAppMessage(lang = "en") {
  return lang === "ta"
    ? "வணக்கம் Thirumurugan Enterprises, நான் உங்கள் சொத்து சேவைகளில் ஆர்வமாக உள்ளேன். மேலும் விவரங்கள் பெற விரும்புகிறேன்."
    : "Hello Thirumurugan Enterprises, I am interested in your property services. Please share more details.";
}

export function propertyWhatsAppMessage(title, url, lang = "en") {
  return lang === "ta"
    ? `வணக்கம் Thirumurugan Enterprises, நான் "${title}" interessant. விவரங்கள்: ${url}`
    : `Hello Thirumurugan Enterprises, I am interested in "${title}". Details: ${url}`;
}

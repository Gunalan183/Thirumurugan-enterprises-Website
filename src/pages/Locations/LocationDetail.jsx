import { useParams, Navigate } from "react-router-dom";
import Locations from "./Locations";

const VALID = ["nainarkuppam", "othiyur", "cheyyur", "chengalpattu"];

export default function LocationDetail() {
  const { slug, lang } = useParams();
  if (!VALID.includes(slug)) {
    return <Navigate to={`/${lang}/locations`} replace />;
  }
  return <Locations highlightSlug={slug} />;
}

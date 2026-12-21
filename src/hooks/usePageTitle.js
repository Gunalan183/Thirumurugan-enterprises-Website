import { useEffect } from "react";

export function usePageTitle(title, description) {
  useEffect(() => {
    if (title) document.title = title;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "description";
        document.head.appendChild(meta);
      }
      meta.content = description;
    }
    return () => {
      document.title = "Thirumurugan Enterprises | Real Estate in Cheyyur, Chengalpattu";
    };
  }, [title, description]);
}

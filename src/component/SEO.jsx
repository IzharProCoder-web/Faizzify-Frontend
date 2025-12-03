import { useEffect } from "react";

const SEO = ({
  title = "FAIZIFFY - Premium Perfumes & Fragrances | The Best Perfume Store",
  description = "Discover premium perfumes and fragrances at FAIZIFFY. Shop the best collection of luxury perfumes with exclusive offers and bundles. Free shipping available.",
  keywords = "perfumes, fragrances, luxury perfumes, perfume store, best perfumes, FAIZIFFY, perfume bundles, discount perfumes",
  image = "./FAIZZIFY-LOGO.png",
  url = "https://faiziffy.com",
  type = "website",
}) => {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Update or create meta tags
    const updateMetaTag = (property, content) => {
      let element = document.querySelector(`meta[property="${property}"]`) || 
                   document.querySelector(`meta[name="${property}"]`);
      
      if (!element) {
        element = document.createElement("meta");
        if (property.startsWith("og:") || property.startsWith("twitter:")) {
          element.setAttribute("property", property);
        } else {
          element.setAttribute("name", property);
        }
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    // Update description
    updateMetaTag("description", description);
    updateMetaTag("title", title);

    // Update keywords
    if (keywords) {
      updateMetaTag("keywords", keywords);
    }

    // Update Open Graph tags
    updateMetaTag("og:title", title);
    updateMetaTag("og:description", description);
    updateMetaTag("og:image", image);
    updateMetaTag("og:url", url);
    updateMetaTag("og:type", type);

    // Update Twitter tags
    updateMetaTag("twitter:card", "summary_large_image");
    updateMetaTag("twitter:title", title);
    updateMetaTag("twitter:description", description);
    updateMetaTag("twitter:image", image);
    updateMetaTag("twitter:url", url);

    // Update canonical URL
    let canonical = document.querySelector("link[rel='canonical']");
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);
  }, [title, description, keywords, image, url, type]);

  return null;
};

export default SEO;


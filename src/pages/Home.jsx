import React from "react";
import MainBanner from "../component/MainBanner";
import BestSeller from "../component/BestSeller";
import BottomBanner from "../component/BottomBanner";
import NewsLetter from "../component/NewsLetter";
import Reviews from "../component/Reviews";
import HomeAutoSlider from "../component/HomeAutoSlider";
import BundleOffers from "../component/BundleOffers";
import SEO from "../component/SEO";

const Home = () => {
  return (
    <div>
      <SEO
        title="FAIZIFFY - Premium Perfumes & Fragrances | The Best Perfume Store"
        description="Discover premium perfumes and fragrances at FAIZIFFY. Shop the best collection of luxury perfumes with exclusive offers, bundles, and free shipping. Find your signature scent today!"
        keywords="perfumes, fragrances, luxury perfumes, perfume store, best perfumes, FAIZIFFY, perfume bundles, discount perfumes, premium fragrances"
        url="https://faiziffy.com/"
      />
      <MainBanner />
      <HomeAutoSlider />
      <BestSeller />
      <BundleOffers />
      <Reviews />
      <BottomBanner />
      <NewsLetter />
    </div>
  );
};

export default Home;

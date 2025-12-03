import React, { useState, useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import { motion } from "framer-motion";

const BundleSkeleton = () => (
  <div className="bg-white overflow-hidden transition-all duration-300 animate-pulse">
    <div className="relative overflow-hidden">
      <div className="w-full h-48 sm:h-56 md:h-64 bg-gray-200"></div>
      <div className="absolute top-2 left-2">
        <div className="w-16 h-6 bg-gray-300 rounded-full"></div>
      </div>
      <div className="absolute top-2 right-2">
        <div className="w-20 h-6 bg-gray-300 rounded-full"></div>
      </div>
      <div className="absolute bottom-2 left-2 right-2">
        <div className="bg-gray-200 rounded-lg px-3 py-2">
          <div className="h-4 w-24 bg-gray-300 rounded"></div>
        </div>
      </div>
    </div>
    <div className="p-3 sm:p-4">
      <div className="h-5 sm:h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
      <div className="h-6 sm:h-8 bg-gray-200 rounded w-1/2 mb-3"></div>
      <div className="h-10 bg-gray-200 rounded w-full"></div>
    </div>
  </div>
);

const BundleOffers = () => {
  const { axios, currency, navigate } = useAppContext();
  const [bundles, setBundles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBundles();
  }, []);

  const fetchBundles = async () => {
    try {
      const { data } = await axios.get("/api/bundle/list");
      if (data.success) {
        setBundles(data.bundles.filter(b => b.isActive !== false) || []);
      }
    } catch (error) {
      console.error("Failed to load bundles:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <motion.div
        className="mt-16 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col items-center mb-8">
          <div className="h-8 sm:h-10 bg-gray-200 rounded w-64 mb-3 animate-pulse"></div>
          <div className="w-20 h-1 bg-gray-200 rounded-full animate-pulse"></div>
        </div>
        <div className="flex gap-4 items-center justify-center flex-wrap">
          {Array(3).fill(null).map((_, i) => (
            <BundleSkeleton key={i} />
          ))}
        </div>
      </motion.div>
    );
  }

  if (bundles.length === 0) {
    return null; // Don't show section if no bundles
  }

  return (
    <motion.div
      className="mt-16 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex flex-col items-center mb-8">
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#7B011E] text-center mb-3">
          Special Bundle Offers
        </h2>
        <div className="w-20 h-1 bg-[#7B011E] rounded-full"></div>
      </div>

      <div className="flex gap-4 items-center justify-center">
        {bundles.map((bundle) => {
          const discount = bundle.price > bundle.offerPrice 
            ? Math.round(((bundle.price - bundle.offerPrice) / bundle.price) * 100)
            : 0;
          
          return (
            <motion.div
              key={bundle._id}
              className="bg-white overflow-hidden transition-all duration-300 group"
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div 
                className="relative overflow-hidden cursor-pointer"
                onClick={() => {
                  navigate(`/bundle/${bundle._id}`);
                  window.scrollTo(0, 0);
                }}
              >
                <img
                  src={bundle.image}
                  alt={bundle.name}
                  className="w-full h-48 sm:h-56 md:h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-1 left-1 sm:top-2 sm:left-2">
                  {discount > 0 && (
                    <span className="bg-red-500 text-white px-1.5 py-1.5 sm:px-2 sm:py-2 rounded-full text-[10px] sm:text-xs font-bold shadow-lg">
                      {discount}% OFF
                    </span>
                  )}
                </div>
                <div className="absolute top-1 right-1 sm:top-2 sm:right-2 bg-[#7B011E]/90 backdrop-blur-sm text-white px-1.5 py-1.5 sm:px-2 sm:py-2 rounded-full text-[10px] sm:text-xs font-semibold shadow-md">
                  Bundle Offer
                </div>
                <div className="absolute bottom-2 left-2 right-2 sm:left-4 sm:right-4">
                  <div className="bg-white/95 backdrop-blur-sm rounded-lg md:px-3 px-2 py-2">
                    <p className="text-xs font-medium text-[#2A2A2A]/70 text-center">
                      <span className="font-bold text-[#7B011E]">{bundle.products?.length || 0}</span> premium products
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-3 sm:p-4">
                <h3 
                  className="font-heading text-sm sm:text-base md:text-lg lg:text-xl font-bold text-[#7B011E] mb-1 sm:mb-2 cursor-pointer hover:text-[#5A0015] transition-colors capitalize line-clamp-2"
                  onClick={() => {
                    navigate(`/bundle/${bundle._id}`);
                    window.scrollTo(0, 0);
                  }}
                >
                  {bundle.name}
                </h3>
                <div className="flex items-baseline gap-2 mb-3 sm:mb-4">
                  <p className="text-xl sm:text-2xl md:text-3xl font-bold text-[#7B011E]">
                    <span className="pr-1">{currency}</span>{bundle.offerPrice?.toLocaleString() || 0}
                  </p>
                  {bundle.price > bundle.offerPrice && (
                    <p className="text-xs sm:text-sm md:text-base text-[#2A2A2A]/50 line-through">
                      {currency}{bundle.price?.toLocaleString()}
                    </p>
                  )}
                </div>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/bundle/${bundle._id}`);
                    window.scrollTo(0, 0);
                  }}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-[#7B011E] text-white rounded-lg hover:bg-[#5A0015] transition-all duration-200 font-semibold shadow-md hover:shadow-lg active:scale-95 flex items-center justify-center gap-2 text-xs sm:text-sm"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  <span className="hidden sm:inline">View Bundle</span>
                  <span className="sm:hidden">View</span>
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default BundleOffers;


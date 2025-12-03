import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import TesterKitCard from "../component/TesterKitCard";
import ReviewSection from "../component/ReviewSection";
import SEO from "../component/SEO";
import { motion } from "framer-motion";
import { FaStar, FaShoppingCart, FaCheckCircle, FaTruck, FaShieldAlt, FaUndo, FaTag } from "react-icons/fa";
import toast from "react-hot-toast";

const TesterKitDetailSkeleton = () => (
  <div className="mt-12 px-4  max-w-7xl mx-auto pb-12 animate-pulse">
    <div className="mb-6">
      <div className="h-4 bg-gray-200 rounded w-48"></div>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
      <div className="h-[420px] bg-gray-200 rounded-2xl"></div>
      <div className="space-y-6">
        <div className="h-10 bg-gray-200 rounded w-3/4"></div>
        <div className="h-6 bg-gray-200 rounded w-1/2"></div>
        <div className="h-24 bg-gray-200 rounded"></div>
        <div className="h-12 bg-gray-200 rounded w-full"></div>
        <div className="h-12 bg-gray-200 rounded w-full"></div>
      </div>
    </div>
  </div>
);

const TesterKitDetail = () => {
  const { testerKits, navigate, currency, addToCart } = useAppContext();
  const { id } = useParams();
  const [relatedKits, setRelatedKits] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const testerKit = testerKits.find((item) => item._id === id);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, [testerKit]);

  useEffect(() => {
    if (testerKits.length > 0 && testerKit) {
      let kitsCopy = testerKits.slice()
        .filter(item => item._id !== testerKit._id && item.inStock)
        .sort(() => Math.random() - 0.5)
        .slice(0, 5);
      setRelatedKits(kitsCopy);
    }
  }, [testerKits, testerKit]);

  const handleAddToCart = () => {
    const cartItemId = `testerkit-${testerKit._id}`;
    addToCart(cartItemId);
    toast.success("Tester Kit Added to Cart");
  };

  const handleBuyNow = () => {
    const cartItemId = `testerkit-${testerKit._id}`;
    addToCart(cartItemId);
    navigate("/cart");
    window.scrollTo(0, 0);
  };

  if (loading) {
    return <TesterKitDetailSkeleton />;
  }

  if (!testerKit) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F5F1E6] via-white to-[#F5F1E6] flex justify-center items-center px-4">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Tester Kit Not Found</h2>
          <p className="text-gray-600 mb-6">The tester kit you're looking for doesn't exist or has been removed.</p>
          <Link 
            to="/" 
            className="inline-block px-6 py-3 bg-[#7B011E] text-white font-semibold rounded-xl hover:bg-[#5A0015] transition-all duration-300 shadow-md hover:shadow-lg"
          >
            Go to Home
          </Link>
        </div>
      </div>
    );
  }

  const currentPrice = testerKit.offerPrice || testerKit.price;
  const discount = testerKit.offerPrice < testerKit.price 
    ? Math.round(((testerKit.price - testerKit.offerPrice) / testerKit.price) * 100) 
    : 0;

  const testerKitImage = testerKit.image || "./FAIZZIFY-LOGO.png";
  const testerKitDescription = testerKit.description || `Buy ${testerKit.name} - Premium tester kit at FAIZIFFY. ${testerKit.offerPrice ? `Special offer price: ${currency}${testerKit.offerPrice}` : `Price: ${currency}${testerKit.price}`}. Free shipping available.`;
  const testerKitUrl = `https://faiziffy.com/tester-kit/${testerKit._id}`;

  return (
    <div className="mt-12 max-w-7xl mx-auto pb-12">
      <SEO
        title={`${testerKit.name} - Tester Kit | FAIZIFFY`}
        description={testerKitDescription}
        keywords={`${testerKit.name}, tester kit, perfume sample, fragrance sample, FAIZIFFY, buy tester kit online`}
        image={testerKitImage}
        url={testerKitUrl}
        type="product"
      />
      <nav className="mb-6" aria-label="Breadcrumb">
        <p className="text-sm text-[#2A2A2A]">
          <Link to="/" className="text-[#2A2A2A] hover:text-[#7B011E] transition-colors">
            Home
          </Link>{" "}
          /
          <span className="text-[#2A2A2A]/70 ml-1">{testerKit.name}</span>
        </p>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <div className="relative rounded-xl overflow-hidden border-2 border-[#7B011E]/10 shadow-lg">
            <img
              src={testerKit.image}
              alt={testerKit.name}
              className="w-full h-[420px] md:h-[500px] object-cover"
            />
            {discount > 0 && (
              <div className="absolute top-4 left-4">
                <span className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-1">
                  <FaTag className="w-4 h-4" />
                  {discount}% OFF
                </span>
              </div>
            )}
            <div className="absolute top-4 right-4">
              <span className="bg-[#7B011E]/90 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold shadow-md">
                Tester Kit
              </span>
            </div>
          </div>
        </motion.div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-[#7B011E] mb-4 leading-tight">
              {testerKit.name}
            </h1>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar key={star} className="w-5 h-5 text-yellow-400" />
                ))}
              </div>
              <span className="text-sm text-[#2A2A2A]/70">(4.0 average rating)</span>
              {testerKit.inStock ? (
                <span className="flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-semibold border border-green-200">
                  <FaCheckCircle className="w-3 h-3" />
                  In Stock
                </span>
              ) : (
                <span className="flex items-center gap-1.5 px-3 py-1 bg-red-50 text-red-700 rounded-full text-xs font-semibold border border-red-200">
                  Out of Stock
                </span>
              )}
            </div>
          </div>

          <div className="bg-[#F5F1E6] rounded-xl p-6 border border-[#7B011E]/10">
            <div className="flex items-baseline gap-4 mb-2 flex-wrap">
              <p className="text-4xl md:text-5xl font-bold text-[#7B011E]">
                {currency}{currentPrice.toLocaleString()}
              </p>
              {testerKit.offerPrice < testerKit.price && (
                <p className="text-xl text-[#2A2A2A]/50 line-through">
                  {currency}{testerKit.price?.toLocaleString()}
                </p>
              )}
            </div>
            {discount > 0 && (
              <p className="text-sm text-green-600 font-semibold mb-4">
                You save {currency}{(testerKit.price - testerKit.offerPrice).toLocaleString()} ({discount}% off)
              </p>
            )}
            <div className="pt-4 border-t border-[#7B011E]/20">
              <p className="text-sm text-[#2A2A2A]/70">
                Inclusive of all taxes • Authentic fragrances guaranteed
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4 border border-[#7B011E]/10">
              <h3 className="font-semibold text-[#7B011E] mb-2 flex items-center gap-2">
                <FaCheckCircle className="w-5 h-5 text-green-500" />
                Key Highlights
              </h3>
              <p className="text-sm text-[#2A2A2A]/70">
                Try before you buy! Sample our premium fragrances with our affordable tester kits.
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 border border-[#7B011E]/10">
              <p className="text-lg font-semibold text-[#7B011E] mb-3 flex items-center gap-2">
                <span className="w-1 h-6 bg-[#7B011E] rounded-full"></span>
                About Tester Kit
              </p>
              <div className="text-gray-700 leading-relaxed">
                <p>{testerKit.description}</p>
              </div>
            </div>
          </div>

          {testerKit.inStock ? (
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={handleAddToCart}
                className="flex-1 px-6 py-4 bg-[#7B011E] text-white rounded-lg hover:bg-[#5A0015] transition-all duration-200 font-semibold shadow-md hover:shadow-lg active:scale-95 flex items-center justify-center gap-2"
              >
                <FaShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 px-6 py-4 bg-white border-2 border-[#7B011E] text-[#7B011E] rounded-lg hover:bg-[#7B011E] hover:text-white transition-all duration-200 font-semibold shadow-md hover:shadow-lg active:scale-95"
              >
                Buy Now
              </button>
            </div>
          ) : (
            <button
              disabled
              className="w-full px-6 py-4 bg-gray-400 text-white rounded-lg cursor-not-allowed font-semibold"
            >
              Out of Stock
            </button>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl border border-[#7B011E]/10 p-4 flex items-center gap-3 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-[#7B011E]/10 flex items-center justify-center text-[#7B011E]">
                <FaTruck className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-sm text-[#2A2A2A]">Fast Delivery</p>
                <p className="text-xs text-[#2A2A2A]/70">Across Pakistan</p>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-[#7B011E]/10 p-4 flex items-center gap-3 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-[#7B011E]/10 flex items-center justify-center text-[#7B011E]">
                <FaShieldAlt className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-sm text-[#2A2A2A]">Secure Payment</p>
                <p className="text-xs text-[#2A2A2A]/70">COD available</p>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-[#7B011E]/10 p-4 flex items-center gap-3 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-[#7B011E]/10 flex items-center justify-center text-[#7B011E]">
                <FaUndo className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-sm text-[#2A2A2A]">Easy Returns</p>
                <p className="text-xs text-[#2A2A2A]/70">7-day policy</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#7B011E]/10">
            <p className="text-sm font-semibold text-[#2A2A2A] mb-4">Tester Kit Details</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[#2A2A2A]/70">Type:</span>
                <span className="font-semibold text-[#2A2A2A]">Tester Kit</span>
              </div>
              <div className="flex justify-between sm:col-span-2">
                <span className="text-[#2A2A2A]/70">SKU:</span>
                <span className="font-mono text-xs text-[#2A2A2A]">{testerKit._id.slice(-8).toUpperCase()}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mb-16">
        <ReviewSection
          reviewableType="TesterKit"
          reviewableId={testerKit._id}
          subjectName={testerKit.name}
        />
      </div>

      {relatedKits.length > 0 && (
        <section>
          <div className="text-center mb-10">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#7B011E] mb-3">
              More Tester Kits
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-transparent via-[#7B011E] to-transparent rounded-full mx-auto"></div>
            <p className="text-[#2A2A2A]/70 mt-4">Discover more tester kits</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 sm:gap-6 mb-12">
            {relatedKits.map((kit, index) => (
              <TesterKitCard key={kit._id || index} testerKit={kit} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default TesterKitDetail;


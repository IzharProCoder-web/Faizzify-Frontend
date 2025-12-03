import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import ReviewSection from "../component/ReviewSection";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FaShoppingCart, FaCheck, FaStar, FaTag } from "react-icons/fa";
import SEO from "../component/SEO";

const ViewBundle = () => {
  const { axios, currency, navigate, addBundleToCart } = useAppContext();
  const { id } = useParams();
  const [bundle, setBundle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    fetchBundle();
  }, [id]);

  const fetchBundle = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`/api/bundle/${id}`);
      if (data.success) {
        setBundle(data.bundle);
      } else {
        toast.error(data.message || "Bundle not found");
        navigate("/products");
      }
    } catch (error) {
      toast.error("Failed to load bundle");
      navigate("/products");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!bundle || !bundle.products || bundle.products.length === 0) {
      toast.error("Bundle is empty");
      return;
    }

    setAddingToCart(true);
    try {
      addBundleToCart(bundle);
    } catch (error) {
      toast.error("Failed to add bundle to cart");
    } finally {
      setAddingToCart(false);
    }
  };

  const handleBuyNow = async () => {
    if (!bundle || !bundle.products || bundle.products.length === 0) {
      toast.error("Bundle is empty");
      return;
    }

    setAddingToCart(true);
    try {
      addBundleToCart(bundle);
      // Navigate to cart
      setTimeout(() => {
        navigate("/cart");
        window.scrollTo(0, 0);
      }, 500);
    } catch (error) {
      toast.error("Failed to add bundle to cart");
    } finally {
      setAddingToCart(false);
    }
  };

const BundleDetailSkeleton = () => (
  <div className="mt-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-12 animate-pulse">
    <div className="mb-6">
      <div className="h-4 bg-gray-200 rounded w-64"></div>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
      <div className="h-96 bg-gray-200 rounded-xl"></div>
      <div className="space-y-6">
        <div className="h-10 bg-gray-200 rounded w-3/4"></div>
        <div className="h-6 bg-gray-200 rounded w-1/2"></div>
        <div className="h-20 bg-gray-200 rounded"></div>
        <div className="h-12 bg-gray-200 rounded w-full"></div>
        <div className="h-12 bg-gray-200 rounded w-full"></div>
      </div>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
      {Array(5).fill(null).map((_, i) => (
        <div key={i} className="h-80 bg-gray-200 rounded"></div>
      ))}
    </div>
  </div>
);

  if (loading) {
    return <BundleDetailSkeleton />;
  }

  if (!bundle) {
    return (
      <div className="mt-12 flex justify-center items-center min-h-[60vh]">
        <div className="text-center">
          <p className="font-heading text-2xl font-medium text-[#2A2A2A] mb-4">Bundle not found</p>
          <Link
            to="/products"
            className="inline-block px-6 py-3 bg-[#7B011E] text-white rounded-lg hover:bg-[#5A0015] transition-colors"
          >
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const discount = bundle.price > bundle.offerPrice
    ? Math.round(((bundle.price - bundle.offerPrice) / bundle.price) * 100)
    : 0;

  const totalOriginalPrice = bundle.products?.reduce((sum, product) => {
    return sum + (product.offerPrice || product.price || 0);
  }, 0) || 0;

  const bundleImage = bundle?.bundleImage || "./FAIZZIFY-LOGO.png";
  const bundleDescription = bundle?.description || `Buy ${bundle?.bundleName || 'Bundle'} - Premium perfume bundle at FAIZIFFY. Special bundle offer with multiple fragrances. Free shipping available.`;
  const bundleUrl = `https://faiziffy.com/bundle/${id}`;

  return (
    <div className="mt-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-12">
      {bundle && (
        <SEO
          title={`${bundle.bundleName} - Perfume Bundle | FAIZIFFY`}
          description={bundleDescription}
          keywords={`${bundle.bundleName}, perfume bundle, fragrance bundle, luxury perfumes bundle, FAIZIFFY bundles, buy perfume bundle`}
          image={bundleImage}
          url={bundleUrl}
          type="product"
        />
      )}
      {/* Breadcrumb */}
      <nav className="mb-6">
        <p className="text-sm text-[#2A2A2A]">
          <Link to="/" className="text-[#2A2A2A] hover:text-[#7B011E] transition-colors">Home</Link> /
          <Link to="/products" className="text-[#2A2A2A] hover:text-[#7B011E] transition-colors ml-1"> Products</Link> /
          <span className="text-[#2A2A2A]/70 ml-1"> {bundle.name}</span>
        </p>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
        {/* Bundle Image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <div className="relative rounded-xl overflow-hidden border-2 border-[#7B011E]/10 shadow-lg">
            <img
              src={bundle.image}
              alt={bundle.name}
              className="w-full h-[400px] md:h-[500px] object-cover"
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
                Bundle Offer
              </span>
            </div>
          </div>
        </motion.div>

        {/* Bundle Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-[#7B011E] mb-4">
              {bundle.name}
            </h1>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar
                    key={star}
                    className="w-5 h-5 text-yellow-400"
                  />
                ))}
              </div>
              <span className="text-sm text-[#2A2A2A]/70">
                ({bundle.products?.length || 0} premium products)
              </span>
            </div>
          </div>

          {/* Price Section */}
          <div className="bg-[#F5F1E6] rounded-xl p-6 border border-[#7B011E]/10">
            <div className="flex items-baseline gap-4 mb-2">
              <p className="text-4xl md:text-5xl font-bold text-[#7B011E]">
                {currency}{bundle.offerPrice?.toLocaleString() || 0}
              </p>
              {bundle.price > bundle.offerPrice && (
                <p className="text-xl text-[#2A2A2A]/50 line-through">
                  {currency}{bundle.price?.toLocaleString()}
                </p>
              )}
            </div>
            {discount > 0 && (
              <p className="text-sm text-green-600 font-semibold mb-4">
                You save {currency}{(bundle.price - bundle.offerPrice).toLocaleString()} ({discount}% off)
              </p>
            )}
            <div className="pt-4 border-t border-[#7B011E]/20">
              <p className="text-sm text-[#2A2A2A]/70">
                <span className="font-semibold">Total Original Price:</span> {currency}{totalOriginalPrice.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Bundle Info */}
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4 border border-[#7B011E]/10">
              <h3 className="font-semibold text-[#7B011E] mb-2 flex items-center gap-2">
                <FaCheck className="w-5 h-5 text-green-500" />
                What's Included
              </h3>
              <p className="text-sm text-[#2A2A2A]/70">
                This bundle contains <span className="font-bold text-[#7B011E]">{bundle.products?.length || 0} premium products</span> at an amazing discounted price!
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={handleAddToCart}
              disabled={addingToCart}
              className="flex-1 px-6 py-4 bg-[#7B011E] text-white rounded-lg hover:bg-[#5A0015] transition-all duration-200 font-semibold shadow-md hover:shadow-lg active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FaShoppingCart className="w-5 h-5" />
              {addingToCart ? "Adding..." : "Add to Cart"}
            </button>
            <button
              onClick={handleBuyNow}
              disabled={addingToCart}
              className="flex-1 px-6 py-4 bg-white border-2 border-[#7B011E] text-[#7B011E] rounded-lg hover:bg-[#7B011E] hover:text-white transition-all duration-200 font-semibold shadow-md hover:shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Buy Now
            </button>
          </div>
        </motion.div>
      </div>

      <div className="mt-12">
        <ReviewSection
          reviewableType="Bundle"
          reviewableId={bundle._id}
          subjectName={bundle.name}
        />
      </div>

      {/* Products in Bundle */}
      {bundle.products && bundle.products.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#7B011E]">
              Products in This Bundle
            </h2>
            <span className="text-sm text-[#2A2A2A]/70 bg-[#F5F1E6] px-4 py-2 rounded-full font-medium">
              {bundle.products.length} {bundle.products.length === 1 ? 'Product' : 'Products'}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
            {bundle.products.map((product, index) => {
              const productDiscount = product.price > product.offerPrice
                ? Math.round(((product.price - product.offerPrice) / product.price) * 100)
                : 0;

              return (
                <motion.div
                  key={product._id || index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white overflow-hidden transition-all duration-300 group cursor-pointer active:scale-[0.98]"
                  onClick={() => navigate(`/products/${product._id}`)}
                >
                  {/* Product Image */}
                  <div className="relative overflow-hidden bg-gray-100">
                    <img
                      src={product.image?.[0] || "/placeholder.jpg"}
                      alt={product.name}
                      className="w-full  group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Discount Badge */}
                    {productDiscount > 0 && (
                      <div className="absolute top-1 left-0">
                        <span className="bg-red-500 text-white px-2.5 py-1 rounded-full text-xs font-bold shadow-lg flex items-center gap-1">
                          <FaTag className="w-3 h-3" />
                          {productDiscount}% OFF
                        </span>
                      </div>
                    )}
                    {/* Category Badge */}
                    {product.category && (
                      <div className="absolute top-3 right-3">
                        <span className="bg-[#7B011E]/90 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-xs font-semibold shadow-md">
                          {product.category}
                        </span>
                      </div>
                    )}
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300"></div>
                  </div>

                  {/* Product Info */}
                  <div className="p-5">
                    {/* Product Name */}
                    <h3 className="font-heading font-bold text-[#2A2A2A] mb-2 line-clamp-2 group-hover:text-[#7B011E] transition-colors text-base leading-tight min-h-[3rem] capitalize">
                      {product.name}
                    </h3>

                    {/* Inspire By */}
                    {product.inspireBy && (
                      <p className="text-xs text-[#2A2A2A]/60 mb-1">
                        ✨ Inspired by {product.inspireBy}
                      </p>
                    )}

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <FaStar
                            key={star}
                            className="w-3.5 h-3.5 text-yellow-400"
                          />
                        ))}
                      </div>
                      <span className="text-xs text-[#2A2A2A]/60">(4.5)</span>
                    </div>

                    {/* Price Section */}
                    <div className="mb-4 ">
                      <div className="flex items-baseline flex-wrap gap-2">
                        <p className="text-xl font-bold text-[#7B011E]">
                          {currency}{product.offerPrice?.toLocaleString() || product.price?.toLocaleString() || 0}
                        </p>
                        {product.price > product.offerPrice && (
                          <>
                            <p className="text-sm text-[#2A2A2A]/50 line-through">
                              {currency}{product.price?.toLocaleString()}
                            </p>
                            {productDiscount > 0 && (
                              <span className="text-xs font-medium text-green-600">
                                Save {productDiscount}%
                              </span>
                            )}
                          </>
                        )}
                      </div>
                    </div>

                    {/* View Product Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/products/${product._id}`);
                      }}
                      className="w-full px-2 py-2.5 bg-[#7B011E] text-white rounded-lg hover:bg-[#5A0015] transition-all duration-200 font-semibold text-sm shadow-sm hover:shadow-md active:scale-95 flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      View Product
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ViewBundle;


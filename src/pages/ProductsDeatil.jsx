import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import ProductCard from "../component/ProductCard";
import ReviewSection from "../component/ReviewSection";
import SEO from "../component/SEO";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import { motion } from "framer-motion";
import { FaStar, FaShoppingCart, FaCheckCircle, FaTruck, FaShieldAlt, FaUndo, FaTag } from "react-icons/fa";

const ProductDetailSkeleton = () => (
  <div className="mt-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-12 animate-pulse">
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
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4">
      {Array(5).fill(null).map((_, i) => (
        <div key={i} className="h-64 bg-gray-200 rounded-xl"></div>
      ))}
    </div>
  </div>
);

const ProductsDetail = () => {
  const { products, navigate, currency, addToCart } = useAppContext();
  const { id } = useParams();
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [thumbnail, setThumbnail] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [loading, setLoading] = useState(true);
  
  const product = products.find((item) => item._id === id);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, [product]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (products.length > 0 && product) {
      let productsCopy = products.slice()
        .filter(item => item._id !== product._id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 5);
      setRelatedProducts(productsCopy);
    }
  }, [products, product]);

  useEffect(() => {
    if (product) {
      setThumbnail(product.image[0] ? product.image[0] : null);
    }
  }, [product]);

  const handleAddToCart = () => {
    const productWithSize = {
      ...product,
      selectedSize: '50ml',
      displayPrice: product.offerPrice || product.price,
      originalPrice: product.price
    };
    addToCart(productWithSize._id, productWithSize);
  };

  const handleBuyNow = () => {
    const productWithSize = {
      ...product,
      selectedSize: '50ml',
      displayPrice: product.offerPrice || product.price,
      originalPrice: product.price
    };
    addToCart(productWithSize._id, productWithSize);
    navigate("/cart");
    window.scrollTo(0, 0);
  };

  const ProductMedia = () => {
    if (!product) return null;

    if (isMobile) {
      return (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full"
        >
          <div className="relative rounded-xl overflow-hidden border-2 border-[#7B011E]/10 shadow-lg">
            <Swiper
              modules={[Autoplay, Pagination, Navigation]}
              spaceBetween={10}
              slidesPerView={1}
              pagination={{ clickable: true }}
              navigation
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              className="w-full h-[400px]"
            >
              {product.image.map((image, index) => (
                <SwiperSlide key={index}>
                  <img
                    src={image}
                    alt={`${product.name}-${index}`}
                    className="w-full h-[400px] object-cover"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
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
                Premium Pick
              </span>
            </div>
          </div>
        </motion.div>
      );
    }

    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        <div className="relative rounded-xl overflow-hidden border-2 border-[#7B011E]/10 shadow-lg">
          <img
            src={thumbnail || product.image[0]}
            alt={product.name}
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
              Bestseller
            </span>
          </div>
        </div>

        {product.image.length > 1 && (
          <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 mt-4">
            {product.image.map((image, index) => (
              <button
                key={index}
                onClick={() => setThumbnail(image)}
                className={`relative h-20 rounded-lg overflow-hidden border transition-all duration-300 ${
                  thumbnail === image
                    ? "border-[#7B011E] ring-2 ring-[#7B011E]/20"
                    : "border-gray-200 hover:border-[#7B011E]/50"
                }`}
              >
                <img
                  src={image}
                  alt={`thumb-${index}`}
                  className="w-full h-full object-cover"
                />
                {thumbnail === image && (
                  <div className="absolute inset-0 bg-[#7B011E]/10"></div>
                )}
              </button>
            ))}
          </div>
        )}
      </motion.div>
    );
  };

  const ProductInfoPanel = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div>
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-[#7B011E] mb-4 leading-tight">
          {product.name}
        </h1>
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <FaStar key={star} className="w-5 h-5 text-yellow-400" />
            ))}
          </div>
          <span className="text-sm text-[#2A2A2A]/70">(4.0 average rating)</span>
          <span className="flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-semibold border border-green-200">
            <FaCheckCircle className="w-3 h-3" />
            In Stock
          </span>
        </div>
      </div>

      <div className="bg-[#F5F1E6] rounded-xl p-6 border border-[#7B011E]/10">
        <div className="flex items-baseline gap-4 mb-2 flex-wrap">
          <p className="text-4xl md:text-5xl font-bold text-[#7B011E]">
            {currency}{currentPrice.toLocaleString()}
          </p>
          {product.offerPrice < product.price && (
            <p className="text-xl text-[#2A2A2A]/50 line-through">
              {currency}{product.price?.toLocaleString()}
            </p>
          )}
        </div>
        {discount > 0 && (
          <p className="text-sm text-green-600 font-semibold mb-4">
            You save {currency}{(product.price - product.offerPrice).toLocaleString()} ({discount}% off)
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
            Premium fragrance with long-lasting notes crafted for special moments.
          </p>
        </div>

        <div className="bg-white rounded-lg p-4 border border-[#7B011E]/10">
          <p className="text-lg font-semibold text-[#7B011E] mb-3 flex items-center gap-2">
            <span className="w-1 h-6 bg-[#7B011E] rounded-full"></span>
            About Product
          </p>
          <div className="text-gray-700 leading-relaxed space-y-2">
            {product.description ? (
              product.description
                .split('\n')
                .filter(line => line.trim().length > 0)
                .map((line, index) => (
                  <p key={index} className="flex items-start gap-2">
                    <span className="text-[#7B011E] mt-1.5">•</span>
                    <span>{line.trim()}</span>
                  </p>
                ))
            ) : (
              <p className="text-gray-500">No description available</p>
            )}
          </div>
        </div>
      </div>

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
        <p className="text-sm font-semibold text-[#2A2A2A] mb-4">Product Details</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="flex justify-between">
            <span className="text-[#2A2A2A]/70">Category:</span>
            <span className="font-semibold text-[#2A2A2A] capitalize">{product.category}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#2A2A2A]/70">Size:</span>
            <span className="font-semibold text-[#2A2A2A]">50ml</span>
          </div>
          <div className="flex justify-between sm:col-span-2">
            <span className="text-[#2A2A2A]/70">SKU:</span>
            <span className="font-mono text-xs text-[#2A2A2A]">{product._id.slice(-8).toUpperCase()}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );

  if (loading) {
    return <ProductDetailSkeleton />;
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F5F1E6] via-white to-[#F5F1E6] flex justify-center items-center px-4">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Product Not Found</h2>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist or has been removed.</p>
          <Link 
            to="/products" 
            className="inline-block px-6 py-3 bg-[#7B011E] text-white font-semibold rounded-xl hover:bg-[#5A0015] transition-all duration-300 shadow-md hover:shadow-lg"
          >
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  const currentPrice = product.offerPrice || product.price;
  const discount = product.offerPrice < product.price 
    ? Math.round(((product.price - product.offerPrice) / product.price) * 100) 
    : 0;

  const productImage = product.image?.[0] || product.image || "./FAIZZIFY-LOGO.png";
  const productDescription = product.description || `Buy ${product.name} - Premium ${product.category} perfume at FAIZIFFY. ${product.offerPrice ? `Special offer price: ${currency}${product.offerPrice}` : `Price: ${currency}${product.price}`}. Free shipping available.`;
  const productUrl = `https://faiziffy.com/products/${product.category?.toLowerCase() || 'all'}/${product._id}`;

  return (
    <div className="mt-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-12">
      <SEO
        title={`${product.name} - ${product.category} Perfume | FAIZIFFY`}
        description={productDescription}
        keywords={`${product.name}, ${product.category} perfume, luxury fragrance, ${product.category}, FAIZIFFY, buy perfume online`}
        image={productImage}
        url={productUrl}
        type="product"
      />
      <nav className="mb-6" aria-label="Breadcrumb">
        <p className="text-sm text-[#2A2A2A]">
          <Link to="/" className="text-[#2A2A2A] hover:text-[#7B011E] transition-colors">
            Home
          </Link>{" "}
          /
          <Link to="/products" className="text-[#2A2A2A] hover:text-[#7B011E] transition-colors ml-1">
            {" "}
            Products
          </Link>{" "}
          /
          <span className="text-[#2A2A2A]/70 ml-1">{product.name}</span>
        </p>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
        <ProductMedia />
        <ProductInfoPanel />
      </div>

      <div className="mb-16">
        <ReviewSection
          reviewableType="Product"
          reviewableId={product._id}
          subjectName={product.name}
        />
      </div>

      <section>
        <div className="text-center mb-10">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#7B011E] mb-3">
            You May Also Like
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-transparent via-[#7B011E] to-transparent rounded-full mx-auto"></div>
          <p className="text-[#2A2A2A]/70 mt-4">Discover more amazing products</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 sm:gap-6 mb-12">
          {relatedProducts
            .filter((product) => product.inStock)
            .map((product, index) => (
              <ProductCard key={index} product={product} />
            ))}
        </div>

        <div className="flex justify-center">
          <button
            onClick={() => {
              navigate("/products");
              window.scrollTo(0, 0);
            }}
            className="px-8 py-4 border-2 border-[#7B011E] text-[#7B011E] font-semibold rounded-xl hover:bg-[#7B011E] hover:text-white transition-all duration-300 shadow-md hover:shadow-lg active:scale-95"
          >
            View All Products
          </button>
        </div>
      </section>
    </div>
  );
};

export default ProductsDetail;

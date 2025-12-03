import React, { useState, useRef } from "react";
import { FaShoppingCart, FaStar } from "react-icons/fa";
import { useAppContext } from "../context/AppContext";

const ProductCard = ({ product }) => {
  const [imageLoading, setImageLoading] = useState(true);
  const addToCartButtonRef = useRef(null);

  const {
    currency,
    cartItems,
    addToCart,
    removeFromCart,
    navigate,
  } = useAppContext();

  // Generate random rating between 3.0 and 5.0 for each product
  const [randomRating] = useState(() => 
    parseFloat((Math.random() * 2 + 3).toFixed(1)) // Random between 3.0 and 5.0
  );

  const ImageSkeleton = () => (
    <div className="w-full h-full aspect-[4/3] bg-gray-200 animate-pulse rounded-lg" />
  );

  const hasImage = product?.image?.[0] && product.image[0] !== "/placeholder.png";

  const discountPercentage = product.price !== product.offerPrice 
    ? Math.round(((product.price - product.offerPrice) / product.price) * 100)
    : 0;

  const currentPrice = product.offerPrice ?? product.price;
  const originalPrice = product.price;
  const hasOriginalPrice = originalPrice && currentPrice && originalPrice > currentPrice;

  return (
    product && (
      <article className="group cursor-pointer  bg-white transition-all duration-300  overflow-hidden w-full max-w-xs ">
        <div 
          className="relative bg-gray-50  overflow-hidden"
          onClick={() => {
            if (product?._id) {
              navigate(`/products/${product._id}`);
              window.scrollTo(0, 0);
            }
          }}
        >
          {hasImage ? (
            <>
              {imageLoading && <ImageSkeleton />}
              <img
                src={product.image[0]}
                alt={product.name}
                onLoad={() => setImageLoading(false)}
                onError={() => setImageLoading(false)}
                className={`w-full h-full  transition-transform duration-500 group-hover:scale-105 ${
                  imageLoading ? "opacity-0" : "opacity-100"
                }`}
                style={{ position: imageLoading ? "absolute" : "relative" }}
              />
            </>
          ) : (
            <ImageSkeleton />
          )}

          {discountPercentage > 0 && (
            <div className="absolute top-2 left-2 bg-[#7B011E] text-[#F5F1E6] px-2 py-1 text-xs font-medium rounded">
              {discountPercentage}% OFF
            </div>
          )}

          {product.category && (
            <div className="absolute top-2 right-2 bg-[#F5F1E6] text-[#7B011E] px-2 py-1 text-xs font-medium rounded border border-[#7B011E]/30">
              {product.category}
            </div>
          )}
        </div>

        <div className="pt-1  md:pt-2   flex flex-col gap-1 py-2 pl-2">
          <h3 className="font-heading font-bold text-[#000] text-[16px] sm:text-base ">
            {product.name}
          </h3>

          <div className="flex items-center gap-1 mb-0.5" >
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }, (_, i) => (
                <FaStar
                  key={i}
                  className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${
                    i < Math.floor(randomRating) 
                      ? "text-yellow-400" 
                      : i < randomRating 
                        ? "text-yellow-400 opacity-70" 
                        : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-600">({randomRating})</span>
          </div>

          {product.inspireBy ? (
            <p className="text-xs text-[#7B011E] mb-1 line-clamp-1 font-medium">
              ✨ Inspired by {product.inspireBy}
            </p>
          ) : (
            <p className="text-xs text-[#2A2A2A]/60 mb-1 line-clamp-1">Inspire By Scents And Stories</p>
          )}

          <div className="flex items-center mb-1">
            <p className="text-sm sm:text-[14px] font-bold text-[#7B011E] pl-1 ">
              <span className="pr-1">{currency}</span>
              {currentPrice?.toLocaleString()}
            </p>
            {hasOriginalPrice && (
              <del className="text-[10px] sm:text-[11px] pl-1.5 text-gray-800 ">
                {currency}
                {originalPrice?.toLocaleString()}
              </del>
            )}
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full"
          >
            {!cartItems[product._id] ? (
              <button
                ref={addToCartButtonRef}
                onClick={() => addToCart(product._id, addToCartButtonRef)}
                className="flex items-center justify-center gap-1.5 w-full bg-[#7B011E] hover:bg-[#5A0015] text-[#F5F1E6] py-2.5 sm:py-3 text-xs sm:text-sm font-medium transition-all duration-300 rounded-lg hover:shadow-lg active:scale-95"
              >
                <FaShoppingCart className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                Add to Cart
              </button>
            ) : (
              <div className="flex items-center justify-between bg-[#F5F1E6] rounded-lg border border-[#7B011E]/30 p-1">
                <button
                  onClick={() => removeFromCart(product._id)}
                  className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-[#7B011E] hover:bg-[#7B011E] hover:text-[#F5F1E6] font-medium text-lg transition-colors rounded"
                >
                  −
                </button>
                <span className="text-sm font-semibold text-[#2A2A2A]">
                  {cartItems[product._id]}
                </span>
                <button
                  ref={addToCartButtonRef}
                  onClick={() => addToCart(product._id, addToCartButtonRef)}
                  className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-[#7B011E] hover:bg-[#7B011E] hover:text-[#F5F1E6] font-medium text-lg transition-colors rounded"
                >
                  +
                </button>
              </div>
            )}
          </div>
        </div>
      </article>
    )
  );
};

export default ProductCard;
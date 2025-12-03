import React, { useState, useRef } from "react";
import { FaShoppingCart, FaStar } from "react-icons/fa";
import { useAppContext } from "../context/AppContext";

const TesterKitCard = ({ testerKit }) => {
  const [imageLoading, setImageLoading] = useState(true);
  const addToCartButtonRef = useRef(null);

  const {
    currency,
    cartItems,
    addToCart,
    removeFromCart,
    navigate,
  } = useAppContext();

  // Generate random rating between 3.0 and 5.0 for each tester kit
  const [randomRating] = useState(() => 
    parseFloat((Math.random() * 2 + 3).toFixed(1)) // Random between 3.0 and 5.0
  );

  const ImageSkeleton = () => (
    <div className="w-full h-full aspect-[4/3] bg-gray-200 animate-pulse rounded-lg" />
  );

  const hasImage = testerKit?.image && testerKit.image !== "/placeholder.png";

  const discountPercentage = testerKit.price !== testerKit.offerPrice 
    ? Math.round(((testerKit.price - testerKit.offerPrice) / testerKit.price) * 100)
    : 0;

  const currentPrice = testerKit.offerPrice ?? testerKit.price;
  const originalPrice = testerKit.price;
  const hasOriginalPrice = originalPrice && currentPrice && originalPrice > currentPrice;

  // Use a unique identifier for tester kits in cart (e.g., "testerkit-{id}")
  const cartItemId = `testerkit-${testerKit._id}`;

  return (
    testerKit && (
      <article className="group cursor-pointer bg-white transition-all duration-300 overflow-hidden w-full max-w-xs">
        <div 
          className="relative bg-gray-50 overflow-hidden cursor-pointer"
          onClick={() => {
            if (testerKit?._id) {
              navigate(`/tester-kit/${testerKit._id}`);
              window.scrollTo(0, 0);
            }
          }}
        >
          {hasImage ? (
            <>
              {imageLoading && <ImageSkeleton />}
              <img
                src={testerKit.image}
                alt={testerKit.name}
                onLoad={() => setImageLoading(false)}
                onError={() => setImageLoading(false)}
                className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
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

          <div className="absolute top-2 right-2 bg-[#F5F1E6] text-[#7B011E] px-2 py-1 text-xs font-medium rounded border border-[#7B011E]/30">
            Tester Kit
          </div>

          {!testerKit.inStock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="bg-red-500 text-white px-4 py-2 text-sm font-semibold rounded">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        <div className="pt-1 md:pt-2 flex flex-col gap-1 py-2 pl-2">
          <h3 className="font-heading font-bold text-[#000] text-[16px] sm:text-base">
            {testerKit.name}
          </h3>

          <div className="flex items-center gap-1 mb-0.5">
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

          <p className="text-xs text-[#2A2A2A]/60 mb-1 line-clamp-2">
            {testerKit.description}
          </p>

          <div className="flex items-center mb-1">
            <p className="text-sm sm:text-[14px] font-bold text-[#7B011E] pl-1">
              <span className="pr-1">{currency}</span>
              {currentPrice?.toLocaleString()}
            </p>
            {hasOriginalPrice && (
              <del className="text-[10px] sm:text-[11px] pl-1.5 text-gray-800">
                {currency}
                {originalPrice?.toLocaleString()}
              </del>
            )}
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full"
          >
            {!testerKit.inStock ? (
              <button
                disabled
                className="flex items-center justify-center gap-1.5 w-full bg-gray-400 text-white py-2.5 sm:py-3 text-xs sm:text-sm font-medium rounded-lg cursor-not-allowed"
              >
                Out of Stock
              </button>
            ) : !cartItems[cartItemId] ? (
              <button
                ref={addToCartButtonRef}
                onClick={() => addToCart(cartItemId, addToCartButtonRef)}
                className="flex items-center justify-center gap-1.5 w-full bg-[#7B011E] hover:bg-[#5A0015] text-[#F5F1E6] py-2.5 sm:py-3 text-xs sm:text-sm font-medium transition-all duration-300 rounded-lg hover:shadow-lg active:scale-95"
              >
                <FaShoppingCart className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                Add to Cart
              </button>
            ) : (
              <div className="flex items-center justify-between bg-[#F5F1E6] rounded-lg border border-[#7B011E]/30 p-1">
                <button
                  onClick={() => removeFromCart(cartItemId)}
                  className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-[#7B011E] hover:bg-[#7B011E] hover:text-[#F5F1E6] font-medium text-lg transition-colors rounded"
                >
                  −
                </button>
                <span className="text-sm font-semibold text-[#2A2A2A]">
                  {cartItems[cartItemId]}
                </span>
                <button
                  ref={addToCartButtonRef}
                  onClick={() => addToCart(cartItemId, addToCartButtonRef)}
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

export default TesterKitCard;


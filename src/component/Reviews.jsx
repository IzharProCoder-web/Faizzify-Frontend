import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

const customerReviews = [
  {
    id: 1,
    name: "Ayesha Khan",
    age: 28,
    gender: "female",
    rating: 5,
    comment: "Absolutely love this floral perfume! The scent lasts all day and gets me so many compliments.",
    date: "2025-12-15"
  },
  {
    id: 2,
    name: "Ali Ahmed",
    age: 32,
    gender: "male",
    rating: 5,
    comment: "Excellent woody scent for formal occasions. Perfectly balanced and sophisticated. Highly recommend!",
    date: "2025-12-10"
  },
  {
    id: 3,
    name: "Fatima Raza",
    age: 25,
    gender: "female",
    rating: 5,
    comment: "This citrus perfume is so refreshing! Perfect for summer days in Karachi heat. Love it!",
    date: "2025-12-08"
  },
  {
    id: 4,
    name: "Bilal Siddiqui",
    age: 35,
    gender: "male",
    rating: 5,
    comment: "Amazing value for money! The oriental essence is authentic, long-lasting, and absolutely captivating.",
    date: "2025-12-05"
  },
  {
    id: 5,
    name: "Sana Malik",
    age: 29,
    gender: "female",
    rating: 5,
    comment: "My new favorite! The aromatic blend is simply divine. Will definitely repurchase.",
    date: "2025-12-01"
  },
  {
    id: 6,
    name: "Omar Farooq",
    age: 31,
    gender: "male",
    rating: 5,
    comment: "Fantastic aqua notes! The fragrance is fresh, invigorating, and lasts incredibly long. Exceeded my expectations!",
    date: "2025-11-28"
  },
  {
    id: 7,
    name: "Zainab Hashmi",
    age: 26,
    gender: "female",
    rating: 5,
    comment: "Beautiful spicy accents that are perfectly balanced. Ideal for evening events. Absolutely stunning!",
    date: "2025-11-25"
  },
  {
    id: 8,
    name: "Usman Chaudhry",
    age: 33,
    gender: "male",
    rating: 5,
    comment: "Excellent floral fragrance! My wife loves when I wear this. Highly recommended.",
    date: "2025-11-20"
  }
];

const ReviewSkeleton = () => (
  <div className="bg-white rounded-lg shadow-md p-6 animate-pulse">
    <div className="flex items-center justify-between mb-4">
      <div className="space-y-2">
        <div className="h-5 bg-gray-200 rounded w-32"></div>
        <div className="h-4 bg-gray-200 rounded w-24"></div>
      </div>
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded w-20"></div>
        <div className="h-3 bg-gray-200 rounded w-16"></div>
      </div>
    </div>
    <div className="space-y-2">
      <div className="h-4 bg-gray-200 rounded"></div>
      <div className="h-4 bg-gray-200 rounded w-5/6"></div>
    </div>
  </div>
);

const Reviews = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const renderStars = (rating) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, index) => (
          <svg
            key={index}
            className={`w-4 h-4 ${
              index < rating ? 'text-yellow-400' : 'text-gray-300'
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {loading ? (
        <div className="h-10 bg-gray-200 rounded w-64 mx-auto mb-12 animate-pulse"></div>
      ) : (
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Customer Reviews
        </h2>
      )}
      
      <div className="relative">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array(4).fill(null).map((_, i) => (
              <ReviewSkeleton key={i} />
            ))}
          </div>
        ) : (
          <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 4,
            },
          }}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{
            clickable: true,
            el: '.swiper-pagination',
          }}
          loop={true}
          className="reviews-swiper"
        >
          {customerReviews.map((review) => (
            <SwiperSlide key={review.id}>
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow h-full">
                {/* Review Header */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">{review.name}</h3>
                    <p className="text-sm text-gray-600">
                      {review.age} • {review.gender === 'female' ? '♀' : '♂'}
                    </p>
                  </div>
                  <div className="text-right">
                    {renderStars(review.rating)}
                    <p className="text-xs text-gray-500 mt-1">
                      {formatDate(review.date)}
                    </p>
                  </div>
                </div>

                {/* Review Comment */}
                <p className="text-gray-700 text-sm leading-relaxed">
                  "{review.comment}"
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        )}
      </div>

      {/* Swiper Styles */}
      <style jsx>{`
        .reviews-swiper {
          padding: 20px 0;
        }
        .swiper-pagination-bullet {
          width: 12px;
          height: 12px;
          background: #d1d5db;
          opacity: 1;
        }
        .swiper-pagination-bullet-active {
          background: #2563eb;
        }
      `}</style>
    </div>
  );
};

export default Reviews;
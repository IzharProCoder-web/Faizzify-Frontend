import React, { useCallback, useEffect, useMemo, useState } from "react";
import { FaStar, FaUserCircle, FaCheckCircle } from "react-icons/fa";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useAppContext } from "../context/AppContext";

const MAX_REVIEW_LENGTH = 600;
const RATING_OPTIONS = [1, 2, 3, 4, 5];

const ReviewSection = ({ reviewableType, reviewableId, subjectName }) => {
  const { axios } = useAppContext();
  const [reviews, setReviews] = useState([]);
  const [stats, setStats] = useState({ totalReviews: 0, averageRating: 0 });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    rating: 0,
    content: "",
    userName: "",
  });

  const fetchReviews = useCallback(async () => {
    if (!reviewableId || !reviewableType) return;
    setLoading(true);
    try {
      const { data } = await axios.get("/api/reviews", {
        params: { reviewableType, reviewableId },
      });
      if (data.success) {
        setReviews(data.reviews || []);
        setStats(data.stats || { totalReviews: 0, averageRating: 0 });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load reviews");
    } finally {
      setLoading(false);
    }
  }, [axios, reviewableId, reviewableType]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const averageRatingDisplay = useMemo(
    () => stats.averageRating?.toFixed(1) || "0.0",
    [stats.averageRating]
  );

  const validateForm = () => {
    const validationErrors = {};
    if (!formData.rating) {
      validationErrors.rating = "Please select a rating.";
    }
    if (!formData.userName?.trim()) {
      validationErrors.userName = "Name is required.";
    }
    return validationErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const payload = {
        ...formData,
        reviewableType,
        reviewableId,
      };
      const { data } = await axios.post("/api/reviews", payload);
      if (data.success) {
        toast.success(data.message || "Review submitted successfully");
        setFormData({
          rating: 0,
          content: "",
          userName: "",
        });
        fetchReviews();
      } else {
        toast.error(data.message || "Unable to submit review");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to submit review");
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (value, size = "text-yellow-400") => (
    <div className="flex items-center gap-0.5">
      {RATING_OPTIONS.map((star) => (
        <FaStar
          key={star}
          className={`w-4 h-4 ${
            star <= value ? `${size} fill-current` : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );

  if (!reviewableId) {
    return null;
  }

  return (
    <section className="bg-gradient-to-b from-[#F5F1E6]/40 to-white rounded-3xl border border-[#7B011E]/10 p-6 sm:p-8 lg:p-12">
      <div className="flex flex-col lg:flex-row gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex-1"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <div>
              <p className="text-sm uppercase tracking-wide text-[#7B011E]/70 font-semibold">
                {stats.totalReviews > 0
                  ? `${stats.totalReviews} ${
                      stats.totalReviews === 1 ? "Review" : "Reviews"
                    }`
                  : "Be the first to review"}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#2A2A2A]">
                Reviews for {subjectName || reviewableType}
              </h2>
            </div>
            <div className="mt-4 sm:mt-0 bg-white rounded-2xl border border-[#7B011E]/10 px-6 py-4 text-center shadow-sm">
              <p className="text-4xl font-bold text-[#7B011E]">
                {averageRatingDisplay}
              </p>
              <div className="flex items-center justify-center mt-1">
                {renderStars(Math.round(stats.averageRating || 0))}
              </div>
              <p className="text-xs uppercase tracking-wide text-[#2A2A2A]/60 mt-1">
                Average Rating
              </p>
            </div>
          </div>

          <div className="space-y-4 max-h-[420px] overflow-y-auto pr-2 review-scroll">
            {loading ? (
              Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={`review-skeleton-${index}`}
                  className="animate-pulse bg-white border border-[#7B011E]/10 rounded-2xl p-4 shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gray-200" />
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-1/3 mb-2" />
                      <div className="h-3 bg-gray-200 rounded w-1/4" />
                    </div>
                  </div>
                  <div className="h-4 bg-gray-200 rounded w-2/3 mb-2" />
                  <div className="h-3 bg-gray-200 rounded" />
                </div>
              ))
            ) : reviews.length === 0 ? (
              <div className="bg-white border border-dashed border-[#7B011E]/30 rounded-2xl p-6 text-center text-[#2A2A2A]/70">
                <p className="font-semibold text-lg">
                  No reviews yet for {subjectName || "this item"}.
                </p>
                <p className="text-sm mt-1">
                  Share your experience to help others!
                </p>
              </div>
            ) : (
              reviews.map((review) => (
                <motion.div
                  key={review._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white border border-[#7B011E]/10 rounded-2xl p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between mb-3 gap-3">
                    <div className="flex items-center gap-3">
                      <FaUserCircle className="w-10 h-10 text-[#7B011E]/40" />
                      <div>
                        <p className="font-semibold text-[#2A2A2A] leading-tight">
                          {review.userName || "Enter Your Name"}
                        </p>
                        <p className="text-xs text-[#2A2A2A]/60">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    {renderStars(review.rating)}
                  </div>
                  {review.title && (
                    <h3 className="font-semibold text-[#7B011E] mb-2">
                      {review.title}
                    </h3>
                  )}
                  {review.content && (
                    <p className="text-sm text-[#2A2A2A]/80 leading-relaxed">
                      {review.content}
                    </p>
                  )}
                </motion.div>
              ))
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full lg:w-[420px] bg-white border border-[#7B011E]/10 rounded-3xl p-6 shadow-md"
        >
          <p className="text-sm font-semibold text-[#7B011E] mb-4 flex items-center gap-2">
            <FaCheckCircle className="text-green-500" />
            Share your experience
          </p>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-semibold text-[#2A2A2A] mb-2">
                Rating*
              </label>
              <div className="flex items-center gap-2">
                {RATING_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, rating: option }))
                    }
                    className={`p-2 rounded-xl border transition-all ${
                      formData.rating >= option
                        ? "bg-[#7B011E] text-white border-[#7B011E]"
                        : "border-[#7B011E]/20 text-[#2A2A2A]"
                    }`}
                    aria-label={`${option} star${option > 1 ? "s" : ""}`}
                  >
                    <FaStar className="w-5 h-5" />
                  </button>
                ))}
              </div>
              {errors.rating && (
                <p className="text-xs text-red-500 mt-1">{errors.rating}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              <div>
                <label className="block text-sm font-semibold text-[#2A2A2A] mb-1">
                  Name*
                </label>
                <input
                  type="text"
                  value={formData.userName}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      userName: e.target.value,
                    }))
                  }
                  className="w-full px-4 py-2.5 border border-[#7B011E]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7B011E]/40"
                  placeholder="Enter Your Name"
                />
                {errors.userName && (
                  <p className="text-xs text-red-500 mt-1">{errors.userName}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#2A2A2A] mb-1">
                Review
              </label>
              <textarea
                value={formData.content}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    content: e.target.value.slice(0, MAX_REVIEW_LENGTH),
                  }))
                }
                rows={5}
                maxLength={MAX_REVIEW_LENGTH}
                className="w-full px-4 py-3 border border-[#7B011E]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7B011E]/40 resize-none"
                placeholder="Tell us more about fragrance longevity, projection, packaging..."
              />
              <div className="flex items-center justify-between text-xs text-[#2A2A2A]/60 mt-1">
                <p>{errors.content}</p>
                <p>
                  {formData.content.trim()
                    ? formData.content.trim().split(/\s+/).length
                    : 0}{" "}
                  words · {formData.content.length}/{MAX_REVIEW_LENGTH} chars
                </p>
              </div>
            </div>

          

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 bg-[#7B011E] text-white rounded-xl font-semibold hover:bg-[#5A0015] transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        </motion.div>
      </div>

      <style>{`
        .review-scroll::-webkit-scrollbar {
          width: 6px;
        }
        .review-scroll::-webkit-scrollbar-thumb {
          background-color: rgba(123, 1, 30, 0.25);
          border-radius: 999px;
        }
      `}</style>
    </section>
  );
};

export default ReviewSection;


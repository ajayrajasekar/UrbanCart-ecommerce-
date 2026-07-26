import { useEffect, useState } from "react";
import { FiStar, FiTrash2 } from "react-icons/fi";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const StarRow = ({ value, onChange, size = 18 }) => (
  <div className="flex gap-1">
    {[1, 2, 3, 4, 5].map((n) => (
      <button
        key={n}
        type="button"
        onClick={() => onChange?.(n)}
        className={onChange ? "cursor-pointer" : "cursor-default"}
      >
        <FiStar
          size={size}
          className={n <= value ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
        />
      </button>
    ))}
  </div>
);

const ReviewSection = ({ productId }) => {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchReviews = async () => {
    const { data } = await api.get(`/products/${productId}/reviews`);
    setReviews(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchReviews();
    setRating(0);
    setComment("");
    setError("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  const userHasReviewed = user && reviews.some((r) => r.user === user._id);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) {
      setError("Please select a star rating");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      await api.post(`/products/${productId}/reviews`, { rating, comment });
      setRating(0);
      setComment("");
      await fetchReviews();
    } catch (err) {
      setError(err.response?.data?.message || "Could not submit review");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (reviewId) => {
    await api.delete(`/products/${productId}/reviews/${reviewId}`);
    await fetchReviews();
  };

  return (
    <div className="mt-16 max-w-3xl">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Customer Reviews</h2>

      {loading ? (
        <p className="text-gray-500 text-sm">Loading reviews...</p>
      ) : reviews.length === 0 ? (
        <p className="text-gray-500 text-sm mb-6">No reviews yet. Be the first to review this product!</p>
      ) : (
        <div className="space-y-4 mb-8">
          {reviews.map((r) => (
            <div key={r._id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{r.name}</p>
                  <StarRow value={r.rating} size={14} />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400">
                    {new Date(r.createdAt).toLocaleDateString()}
                  </span>
                  {user && (user._id === r.user || user.role === "admin") && (
                    <button
                      onClick={() => handleDelete(r._id)}
                      className="text-gray-400 hover:text-red-500"
                      title="Delete review"
                    >
                      <FiTrash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-2">{r.comment}</p>
            </div>
          ))}
        </div>
      )}

      {/* Review form — one review per user per product */}
      {user ? (
        userHasReviewed ? (
          <p className="text-sm text-gray-500 italic">You've already reviewed this product.</p>
        ) : (
          <form onSubmit={handleSubmit} className="bg-gray-50 p-5 rounded-xl border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-900 mb-2">Write a Review</h3>
            <StarRow value={rating} onChange={setRating} />
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your thoughts on this product..."
              required
              rows={3}
              className="w-full mt-3 border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-accent focus:outline-none"
            />
            {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
            <button
              type="submit"
              disabled={submitting}
              className="mt-3 bg-brand text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-accent transition disabled:opacity-50"
            >
              {submitting ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        )
      ) : (
        <p className="text-sm text-gray-500">Log in to write a review.</p>
      )}
    </div>
  );
};

export default ReviewSection;

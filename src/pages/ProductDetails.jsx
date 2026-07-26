import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";
import ReviewSection from "../components/ReviewSection";
import { FiStar, FiMinus, FiPlus, FiCheck, FiHeart } from "react-icons/fi";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, buyNow } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [selectedSize, setSelectedSize] = useState(null);
  const [sizeError, setSizeError] = useState("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
      setQty(1);
      setSelectedSize(null);
      setSizeError("");
      setAdded(false);
    };
    fetchProduct();
  }, [id]);

  if (!product) return <p className="text-center py-20 text-gray-500">Loading...</p>;

  // Stock is derived from the selected size for sized items (Clothing/Footwear),
  // or from the flat product stock for everything else (Electronics/Gadgets/Accessories).
  const activeStock = product.hasSizes
    ? product.sizes?.find((s) => s.label === selectedSize)?.stock ?? 0
    : product.stock;

  const validateSize = () => {
    if (product.hasSizes && !selectedSize) {
      setSizeError("Please select a size before continuing");
      return false;
    }
    setSizeError("");
    return true;
  };

  const handleAddToCart = () => {
    if (!validateSize()) return;
    addToCart(product, qty, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  // Unique "Buy Now" flow: skips the cart entirely and drops the shopper
  // straight into an express checkout for just this one item.
  const handleBuyNow = () => {
    if (!validateSize()) return;
    buyNow(product, qty, selectedSize);
    navigate("/checkout?mode=buynow");
  };

  const handleWishlistToggle = async () => {
    if (!user) {
      navigate("/login");
      return;
    }
    await toggleWishlist(product);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid md:grid-cols-2 gap-10">
        <div className="rounded-2xl overflow-hidden bg-gray-100">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-accent font-semibold uppercase text-sm">{product.category}</p>
              <h1 className="text-3xl font-bold text-gray-900 mt-1">{product.name}</h1>
            </div>
            <button
              onClick={handleWishlistToggle}
              className={`h-11 w-11 rounded-full flex items-center justify-center border-2 transition shrink-0 ${
                isWishlisted(product._id)
                  ? "bg-accent border-accent text-white"
                  : "border-gray-200 text-gray-400 hover:border-accent hover:text-accent"
              }`}
              title={isWishlisted(product._id) ? "Remove from wishlist" : "Add to wishlist"}
            >
              <FiHeart className={isWishlisted(product._id) ? "fill-white" : ""} />
            </button>
          </div>

          <div className="flex items-center gap-1 mt-2 text-yellow-500">
            <FiStar className="fill-yellow-400" />
            <span className="text-gray-600 text-sm">
              {product.rating?.toFixed(1)} ({product.numReviews} reviews)
            </span>
          </div>

          <p className="text-3xl font-bold text-gray-900 mt-4">₹{product.price}</p>
          <p className="text-gray-600 mt-4 leading-relaxed">{product.description}</p>

          {/* Size selector — only shown for Clothing & Footwear */}
          {product.hasSizes && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Select Size</h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes?.map((s) => (
                  <button
                    key={s.label}
                    disabled={s.stock === 0}
                    onClick={() => {
                      setSelectedSize(s.label);
                      setSizeError("");
                      setQty(1);
                    }}
                    className={`h-10 min-w-10 px-3 rounded-lg border text-sm font-medium transition
                      ${
                        selectedSize === s.label
                          ? "bg-brand text-white border-brand"
                          : s.stock === 0
                          ? "border-gray-200 text-gray-300 cursor-not-allowed line-through"
                          : "border-gray-300 text-gray-700 hover:border-accent hover:text-accent"
                      }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              {sizeError && <p className="text-red-500 text-xs mt-2">{sizeError}</p>}
              {selectedSize && (
                <p className="text-xs text-gray-500 mt-2">
                  {activeStock > 0 ? `${activeStock} left in size ${selectedSize}` : "Out of stock in this size"}
                </p>
              )}
            </div>
          )}

          {!product.hasSizes && (
            <p className={`mt-4 text-sm font-medium ${product.stock > 0 ? "text-green-600" : "text-red-600"}`}>
              {product.stock > 0 ? `In Stock (${product.stock} available)` : "Out of Stock"}
            </p>
          )}

          {/* Quantity selector */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-2">Quantity</h3>
            <div className="flex items-center border border-gray-300 rounded-full w-fit">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="p-3 text-gray-600 hover:text-accent"
              >
                <FiMinus />
              </button>
              <span className="px-4 font-medium">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(Math.max(activeStock, 1), q + 1))}
                className="p-3 text-gray-600 hover:text-accent"
              >
                <FiPlus />
              </button>
            </div>
          </div>

          {/* Action buttons: Add to Cart vs Buy Now (unique express flow) */}
          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <button
              onClick={handleAddToCart}
              disabled={activeStock === 0}
              className="flex-1 flex items-center justify-center gap-2 bg-white border-2 border-brand text-brand py-3 rounded-full font-semibold hover:bg-gray-50 transition disabled:opacity-50"
            >
              {added ? (
                <>
                  <FiCheck /> Added!
                </>
              ) : (
                "Add to Cart"
              )}
            </button>
            <button
              onClick={handleBuyNow}
              disabled={activeStock === 0}
              className="flex-1 bg-accent text-white py-3 rounded-full font-semibold hover:bg-orange-600 transition disabled:opacity-50"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>

      <ReviewSection productId={product._id} />
    </div>
  );
};

export default ProductDetails;

import { Link, useNavigate } from "react-router-dom";
import { FiStar, FiShoppingCart, FiHeart } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleQuickAdd = () => {
    // Sized items (Clothing/Footwear) require picking a size first —
    // send the shopper to the product page instead of adding blindly.
    if (product.hasSizes) {
      navigate(`/products/${product._id}`);
      return;
    }
    addToCart(product);
  };

  const handleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      navigate("/login");
      return;
    }
    await toggleWishlist(product);
  };

  const wishlisted = isWishlisted(product._id);

  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100">
      <div className="relative">
        <Link to={`/products/${product._id}`}>
          <div className="aspect-square overflow-hidden bg-gray-100">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </Link>
        <button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 h-8 w-8 rounded-full flex items-center justify-center shadow-sm transition ${
            wishlisted ? "bg-accent text-white" : "bg-white/90 text-gray-500 hover:text-accent"
          }`}
          title={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <FiHeart size={15} className={wishlisted ? "fill-white" : ""} />
        </button>
      </div>
      <div className="p-4">
        <p className="text-xs text-accent font-semibold uppercase tracking-wide">{product.category}</p>
        <Link to={`/products/${product._id}`}>
          <h3 className="mt-1 font-semibold text-gray-900 line-clamp-2 hover:text-accent transition">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-1 mt-1 text-sm text-yellow-500">
          <FiStar className="fill-yellow-400" />
          <span className="text-gray-600">{product.rating?.toFixed(1)} ({product.numReviews})</span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
          <button
            onClick={handleQuickAdd}
            className="bg-brand text-white p-2 rounded-full hover:bg-accent transition"
            title={product.hasSizes ? "Select size" : "Add to cart"}
          >
            <FiShoppingCart size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

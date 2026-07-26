import { Link } from "react-router-dom";
import { FiHeart, FiTrash2, FiShoppingCart } from "react-icons/fi";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

const Wishlist = () => {
  const { wishlist, toggleWishlist, loading } = useWishlist();
  const { addToCart } = useCart();

  if (loading) return <p className="text-center py-20 text-gray-500">Loading wishlist...</p>;

  if (wishlist.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <FiHeart className="mx-auto text-gray-300" size={48} />
        <h2 className="text-2xl font-bold text-gray-900 mt-4">Your wishlist is empty</h2>
        <Link to="/products" className="text-accent font-semibold mt-3 inline-block hover:underline">
          Browse Products →
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">My Wishlist</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {wishlist.map((product) => (
          <div
            key={product._id}
            className="flex gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100"
          >
            <Link to={`/products/${product._id}`}>
              <img src={product.image} alt={product.name} className="w-20 h-20 object-cover rounded-lg" />
            </Link>
            <div className="flex-1">
              <Link to={`/products/${product._id}`}>
                <h3 className="font-semibold text-gray-900 hover:text-accent transition">{product.name}</h3>
              </Link>
              <p className="text-gray-500 text-sm">₹{product.price}</p>

              <div className="flex items-center gap-3 mt-2">
                <button
                  onClick={() => (product.hasSizes ? null : addToCart(product))}
                  disabled={product.hasSizes}
                  className="text-sm flex items-center gap-1 bg-brand text-white px-3 py-1.5 rounded-full hover:bg-accent transition disabled:opacity-50"
                  title={product.hasSizes ? "Select a size on the product page" : "Add to cart"}
                >
                  <FiShoppingCart size={14} /> Add
                </button>
                <button
                  onClick={() => toggleWishlist(product)}
                  className="text-red-500 hover:text-red-700"
                  title="Remove from wishlist"
                >
                  <FiTrash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;

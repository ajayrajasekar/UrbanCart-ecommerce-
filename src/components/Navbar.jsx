import { Link, useNavigate } from "react-router-dom";
import { FiShoppingCart, FiUser, FiLogOut, FiSearch, FiHeart, FiGrid } from "react-icons/fi";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/products?keyword=${search}`);
  };

  return (
    <nav className="sticky top-0 z-50 bg-brand text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link to="/" className="text-2xl font-extrabold tracking-tight text-white">
            Urban<span className="text-accent">Cart</span>
          </Link>

          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md">
            <div className="relative w-full">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full rounded-full py-2 pl-4 pr-10 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button type="submit" className="absolute right-3 top-2.5 text-gray-500">
                <FiSearch />
              </button>
            </div>
          </form>

          <div className="flex items-center gap-5">
            <Link to="/products" className="hidden sm:block text-sm font-medium hover:text-accent transition">
              Shop
            </Link>

            <Link to="/cart" className="relative">
              <FiShoppingCart className="text-xl" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {user && (
              <Link to="/wishlist" className="relative">
                <FiHeart className="text-xl" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>
            )}

            {user?.role === "admin" && (
              <Link to="/admin" className="hidden sm:flex items-center gap-1 text-sm hover:text-accent" title="Admin Dashboard">
                <FiGrid /> Admin
              </Link>
            )}

            {user ? (
              <div className="flex items-center gap-3">
                <Link to="/profile" className="flex items-center gap-1 text-sm hover:text-accent">
                  <FiUser /> {user.name?.split(" ")[0]}
                </Link>
                <button onClick={logout} className="text-sm hover:text-accent" title="Logout">
                  <FiLogOut />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="text-sm font-semibold bg-accent px-4 py-1.5 rounded-full hover:bg-orange-600 transition"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

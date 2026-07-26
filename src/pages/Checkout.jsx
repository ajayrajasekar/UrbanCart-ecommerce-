import { useState, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../api/axios";
import { useCart } from "../context/CartContext";
import { FiZap, FiTag, FiCheck, FiX } from "react-icons/fi";

const Checkout = () => {
  const { cartItems, cartTotal, clearCart, buyNowItem, clearBuyNow } = useCart();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ address: "", city: "", postalCode: "", country: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Coupon state
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState(null); // { code, discount }
  const [couponError, setCouponError] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);

  // Buy Now mode processes a single item stashed by the product page,
  // completely independent from whatever is sitting in the shopper's cart.
  const isBuyNow = searchParams.get("mode") === "buynow" && buyNowItem;

  const items = useMemo(
    () => (isBuyNow ? [buyNowItem] : cartItems),
    [isBuyNow, buyNowItem, cartItems]
  );
  const subtotal = isBuyNow ? buyNowItem.price * buyNowItem.qty : cartTotal;
  const discount = coupon?.discount || 0;
  const total = Math.max(0, subtotal - discount);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleApplyCoupon = async () => {
    if (!couponInput.trim()) return;
    setCouponLoading(true);
    setCouponError("");
    try {
      const { data } = await api.post("/coupons/validate", { code: couponInput.trim(), subtotal });
      setCoupon({ code: data.code, discount: data.discount });
    } catch (err) {
      setCoupon(null);
      setCouponError(err.response?.data?.message || "Invalid coupon code");
    } finally {
      setCouponLoading(false);
    }
  };

  const handleRemoveCoupon = () => {
    setCoupon(null);
    setCouponInput("");
    setCouponError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const orderItems = items.map((item) => ({
        product: item._id,
        qty: item.qty,
        size: item.size || undefined,
      }));
      await api.post("/orders", {
        items: orderItems,
        shippingAddress: form,
        couponCode: coupon?.code || undefined,
      });

      if (isBuyNow) {
        clearBuyNow();
      } else {
        clearCart();
      }
      navigate("/my-orders");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong placing your order");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900">Nothing to check out</h2>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      {isBuyNow && (
        <div className="flex items-center gap-2 bg-orange-50 text-accent text-sm font-semibold px-4 py-2 rounded-lg mb-4 w-fit">
          <FiZap /> Express Checkout — Buy Now
        </div>
      )}

      <h1 className="text-2xl font-bold text-gray-900 mb-6">Checkout</h1>

      {/* Order summary of items being purchased right now */}
      <div className="space-y-3 mb-4">
        {items.map((item) => (
          <div key={item.lineId} className="flex gap-3 bg-white p-3 rounded-xl shadow-sm border border-gray-100">
            <img src={item.image} alt={item.name} className="w-14 h-14 object-cover rounded-lg" />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{item.name}</p>
              <p className="text-xs text-gray-500">
                Qty: {item.qty}
                {item.size ? ` · Size ${item.size}` : ""}
              </p>
            </div>
            <p className="text-sm font-semibold text-gray-900">₹{item.price * item.qty}</p>
          </div>
        ))}
      </div>

      {/* Coupon code entry */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-1">
          <FiTag /> Have a coupon?
        </h3>
        {coupon ? (
          <div className="flex items-center justify-between bg-green-50 text-green-700 text-sm px-3 py-2 rounded-lg">
            <span className="flex items-center gap-1 font-medium">
              <FiCheck /> {coupon.code} applied — you saved ₹{coupon.discount}
            </span>
            <button onClick={handleRemoveCoupon} className="text-green-700 hover:text-red-600">
              <FiX />
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <input
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
              placeholder="e.g. WELCOME10"
              className="flex-1 border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-accent focus:outline-none"
            />
            <button
              type="button"
              onClick={handleApplyCoupon}
              disabled={couponLoading}
              className="bg-brand text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-accent transition disabled:opacity-50"
            >
              {couponLoading ? "Checking..." : "Apply"}
            </button>
          </div>
        )}
        {couponError && <p className="text-red-500 text-xs mt-2">{couponError}</p>}
      </div>

      {error && <p className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-4">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div>
          <label className="text-sm font-medium text-gray-700">Address</label>
          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            required
            className="w-full mt-1 border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-accent focus:outline-none"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700">City</label>
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              required
              className="w-full mt-1 border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-accent focus:outline-none"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Postal Code</label>
            <input
              name="postalCode"
              value={form.postalCode}
              onChange={handleChange}
              required
              className="w-full mt-1 border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-accent focus:outline-none"
            />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700">Country</label>
          <input
            name="country"
            value={form.country}
            onChange={handleChange}
            required
            className="w-full mt-1 border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-accent focus:outline-none"
          />
        </div>

        <div className="border-t pt-4 space-y-1">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-sm text-green-600">
              <span>Discount</span>
              <span>-₹{discount}</span>
            </div>
          )}
          <div className="flex justify-between font-bold text-gray-900 text-base pt-1">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-brand text-white py-3 rounded-full font-semibold hover:bg-accent transition disabled:opacity-50"
        >
          {loading ? "Placing Order..." : isBuyNow ? "Confirm & Pay" : "Place Order"}
        </button>
      </form>
    </div>
  );
};

export default Checkout;

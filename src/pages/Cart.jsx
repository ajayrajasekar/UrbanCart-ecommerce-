import { Link, useNavigate } from "react-router-dom";
import { FiTrash2, FiMinus, FiPlus } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const Cart = () => {
  const { cartItems, removeFromCart, updateQty, cartTotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) return navigate("/login");
    navigate("/checkout");
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900">Your cart is empty</h2>
        <Link to="/products" className="text-accent font-semibold mt-3 inline-block hover:underline">
          Continue Shopping →
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Your Cart</h1>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div key={item.lineId} className="flex gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{item.name}</h3>
                <p className="text-gray-500 text-sm">
                  ₹{item.price} each{item.size ? ` · Size ${item.size}` : ""}
                </p>

                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center border border-gray-300 rounded-full">
                    <button onClick={() => updateQty(item.lineId, item.qty - 1)} className="p-2 text-gray-600">
                      <FiMinus size={14} />
                    </button>
                    <span className="px-2 text-sm">{item.qty}</span>
                    <button onClick={() => updateQty(item.lineId, item.qty + 1)} className="p-2 text-gray-600">
                      <FiPlus size={14} />
                    </button>
                  </div>
                  <button onClick={() => removeFromCart(item.lineId)} className="text-red-500 hover:text-red-700">
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </div>
              <p className="font-bold text-gray-900">₹{item.price * item.qty}</p>
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
          <h2 className="font-bold text-lg text-gray-900 mb-4">Order Summary</h2>
          <div className="flex justify-between text-gray-600 mb-2">
            <span>Subtotal</span>
            <span>₹{cartTotal}</span>
          </div>
          <div className="flex justify-between text-gray-600 mb-4">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="flex justify-between font-bold text-gray-900 border-t pt-4 mb-6">
            <span>Total</span>
            <span>₹{cartTotal}</span>
          </div>
          <button
            onClick={handleCheckout}
            className="w-full bg-accent text-white py-3 rounded-full font-semibold hover:bg-orange-600 transition"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;

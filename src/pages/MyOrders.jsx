import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import OrderTracker from "../components/OrderTracker";

const statusColors = {
  Processing: "bg-yellow-100 text-yellow-700",
  Shipped: "bg-blue-100 text-blue-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      const { data } = await api.get("/orders/my-orders");
      setOrders(data);
      setLoading(false);
    };
    fetchOrders();
  }, []);

  if (loading) return <p className="text-center py-20 text-gray-500">Loading orders...</p>;

  if (orders.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900">No orders yet</h2>
        <Link to="/products" className="text-accent font-semibold mt-3 inline-block hover:underline">
          Start Shopping →
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">My Orders</h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order._id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="text-sm text-gray-500">Order ID</p>
                <p className="font-mono text-sm text-gray-900">{order._id}</p>
              </div>
              <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusColors[order.status]}`}>
                {order.status}
              </span>
            </div>

            {/* Visual tracking timeline */}
            <OrderTracker status={order.status} statusHistory={order.statusHistory} />

            <div className="divide-y divide-gray-100 border-t border-gray-100 pt-2">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 py-2">
                  <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-lg" />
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

            <div className="mt-3 pt-3 border-t border-gray-100 space-y-1">
              {order.discount > 0 && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Coupon ({order.couponCode})</span>
                  <span>-₹{order.discount}</span>
                </div>
              )}
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                <p className="font-bold text-gray-900">Total: ₹{order.totalPrice}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrders;

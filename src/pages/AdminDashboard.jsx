import { useEffect, useState } from "react";
import api from "../api/axios";
import { FiPackage, FiUsers, FiDollarSign, FiShoppingBag, FiAlertTriangle } from "react-icons/fi";

const statusColors = {
  Processing: "bg-yellow-100 text-yellow-700",
  Shipped: "bg-blue-100 text-blue-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

const STATUS_OPTIONS = ["Processing", "Shipped", "Delivered", "Cancelled"];

const StatCard = ({ icon: Icon, label, value, accent }) => (
  <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
    <div className={`h-11 w-11 rounded-full flex items-center justify-center ${accent}`}>
      <Icon size={18} />
    </div>
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-xl font-bold text-gray-900">{value}</p>
    </div>
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);

  const fetchStats = async () => {
    const { data } = await api.get("/admin/stats");
    setStats(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleStatusChange = async (orderId, status) => {
    setUpdating(orderId);
    try {
      await api.put(`/orders/${orderId}/status`, { status });
      await fetchStats();
    } finally {
      setUpdating(null);
    }
  };

  if (loading) return <p className="text-center py-20 text-gray-500">Loading dashboard...</p>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Admin Dashboard</h1>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={FiDollarSign}
          label="Total Revenue"
          value={`₹${stats.totalRevenue.toLocaleString()}`}
          accent="bg-green-100 text-green-600"
        />
        <StatCard
          icon={FiShoppingBag}
          label="Total Orders"
          value={stats.totalOrders}
          accent="bg-blue-100 text-blue-600"
        />
        <StatCard
          icon={FiPackage}
          label="Total Products"
          value={stats.totalProducts}
          accent="bg-orange-100 text-accent"
        />
        <StatCard
          icon={FiUsers}
          label="Total Users"
          value={stats.totalUsers}
          accent="bg-purple-100 text-purple-600"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent orders with inline status control */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h2 className="font-bold text-gray-900 mb-4">Recent Orders</h2>
          <div className="space-y-3">
            {stats.recentOrders.map((order) => (
              <div key={order._id} className="border border-gray-100 rounded-lg p-3">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{order.user?.name || "Unknown"}</p>
                    <p className="text-xs text-gray-500 font-mono">{order._id}</p>
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColors[order.status]}`}>
                    {order.status}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold text-gray-900">₹{order.totalPrice}</p>
                  <select
                    value={order.status}
                    disabled={updating === order._id}
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    className="text-xs border border-gray-300 rounded-lg px-2 py-1.5 focus:ring-2 focus:ring-accent focus:outline-none disabled:opacity-50"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
            {stats.recentOrders.length === 0 && (
              <p className="text-sm text-gray-500">No orders yet.</p>
            )}
          </div>
        </div>

        {/* Sidebar: status breakdown + low stock alerts */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h2 className="font-bold text-gray-900 mb-4">Orders by Status</h2>
            <div className="space-y-2">
              {stats.statusBreakdown.map((s) => (
                <div key={s._id} className="flex justify-between items-center text-sm">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${statusColors[s._id]}`}>
                    {s._id}
                  </span>
                  <span className="font-semibold text-gray-900">{s.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FiAlertTriangle className="text-accent" /> Low Stock Alerts
            </h2>
            {stats.lowStockProducts.length === 0 ? (
              <p className="text-sm text-gray-500">All stock levels look healthy.</p>
            ) : (
              <div className="space-y-2">
                {stats.lowStockProducts.map((p) => (
                  <div key={p._id} className="flex justify-between items-center text-sm">
                    <span className="text-gray-700">{p.name}</span>
                    <span className="text-red-600 font-semibold">{p.stock} left</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

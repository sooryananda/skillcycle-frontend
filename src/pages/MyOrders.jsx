import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";

const statusConfig = {
  pending: { label: "Pending", color: "bg-yellow-100 text-yellow-700" },
  accepted: { label: "Accepted", color: "bg-green-100 text-green-700" },
  rejected: { label: "Declined", color: "bg-red-100 text-red-600" },
  completed: { label: "Completed", color: "bg-blue-100 text-blue-700" },
};

export default function MyOrders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyOrders = async () => {
    setLoading(true);
    try {
      const res = await API.get("/api/orders/my");
      setOrders(res.data.orders || []);
    } catch (err) {
      console.error("Failed to fetch orders", err);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">My Orders</h2>
        <p className="text-gray-500 mb-6">Track your custom order requests</p>

        {loading ? (
          <p className="text-center text-gray-400 py-12">Loading...</p>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-12 text-center">
            <p className="text-4xl mb-4">📦</p>
            <p className="text-gray-500 mb-4">No orders yet</p>
            <button
              onClick={() => navigate("/skills")}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
            >
              Browse Skill Marketplace
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, idx) => (
              <div key={order.id || idx} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-800">Order {order.listing_id || order.id}</h3>
                    <p className="text-sm text-gray-500">Order reference: {order.id}</p>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusConfig[order.status]?.color || "bg-slate-100 text-slate-700"}`}>
                    {statusConfig[order.status]?.label || order.status || "Pending"}
                  </span>
                </div>
                <div className="flex gap-4 text-sm text-gray-600">
                  <div>
                    <span className="font-medium text-gray-700">Price:</span> ₹{order.price}
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Method:</span> {order.meeting_method || "Online"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function BookSlot() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [form, setForm] = useState({
    market_date: "",
    location: "",
    description: "",
    role: user?.role || "seller",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: replace with real API call when Member 3 builds backend
    console.log("Slot booking to submit:", form);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow p-10 text-center max-w-sm">
          <p className="text-5xl mb-4">🎪</p>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Slot Requested!</h2>
          <p className="text-gray-500 text-sm mb-2">
            Your slot booking is pending confirmation.
          </p>
          <p className="text-gray-400 text-xs mb-6">
            You will be notified once your slot is confirmed.
          </p>
          <button
            onClick={() => navigate("/slots")}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
          >
            View Market Slots
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="max-w-xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-1">Book a Market Slot</h2>
        <p className="text-gray-500 mb-6">
          Reserve your stall at the Sunday market
        </p>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow p-6 space-y-4">

          {/* Role selection if user has secondary role */}
          {user?.secondary_role && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Booking as
              </label>
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              >
                <option value={user.role}>
                  {user.role === "seller" ? "Seller" : "Repair Person"}
                </option>
                <option value={user.secondary_role}>
                  {user.secondary_role === "seller" ? "Seller" : "Repair Person"}
                </option>
              </select>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Market Date
            </label>
            <input
              type="date"
              name="market_date"
              value={form.market_date}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Market Location
            </label>
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="e.g. Koramangala, Bangalore"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              What will you be offering?
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="e.g. Handmade jewellery and terracotta products"
            />
          </div>

          {/* Info box */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-sm text-yellow-800">
            Your slot number will be assigned after confirmation. You will receive a notification once confirmed.
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition"
          >
            Request Slot
          </button>
        </form>
      </div>
    </div>
  );
}
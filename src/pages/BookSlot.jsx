import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";

export default function BookSlot() {
  const navigate = useNavigate();
  const { user, activeRole, switchActiveRole } = useAuth();
  const isBrowserOnly = activeRole === 'browser';
  const hasProviderRole = (user?.role && user.role !== 'browser') || (user?.secondary_role && user.secondary_role !== '');
  const switchTarget = user?.role !== 'browser' ? user?.role : user?.secondary_role;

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/api/market-bookings/book", form);
      setSubmitted(true);
    } catch (err) {
      console.error("Booking error:", err);
    }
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

  if (isBrowserOnly) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 border border-gray-200 max-w-md w-full text-center space-y-5 shadow-lg">
          <div className="w-16 h-16 bg-green-50 text-green-700 rounded-full flex items-center justify-center mx-auto text-3xl">🛍️</div>
          <h3 className="font-extrabold text-slate-800 text-lg">Seller/Provider Mode Required</h3>
          {hasProviderRole ? (
            <>
              <p className="text-gray-500 text-sm leading-relaxed">
                You are currently on the <strong>Browser side</strong>. To book a market slot, please switch your account mode to <strong>{switchTarget === 'seller' ? 'Seller' : 'Skill & Service Creator'}</strong>.
              </p>
              <button
                onClick={() => switchActiveRole(switchTarget)}
                className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-extrabold rounded-xl text-sm transition cursor-pointer shadow-md shadow-green-150"
              >
                Switch to {switchTarget === 'seller' ? 'Seller' : 'Skill & Service Creator'} Mode
              </button>
            </>
          ) : (
            <>
              <p className="text-gray-500 text-sm leading-relaxed">
                You are browsing as a <strong>Browser</strong>. To book a market slot/stall, add a <strong>Seller</strong> role to your account — no need to create a new account.
              </p>
              <button
                onClick={() => navigate("/profile")}
                className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-extrabold rounded-xl text-sm transition cursor-pointer shadow-md shadow-green-150"
              >
                Add Seller Role in Profile
              </button>
            </>
          )}
          <button
            onClick={() => navigate("/slots")}
            className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold rounded-xl text-sm transition cursor-pointer"
          >
            Back to Slots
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
                  {user.role === "seller" ? "Seller" : user.role === "browser" ? "Browser" : "Skill & Service Creator"}
                </option>
                <option value={user.secondary_role}>
                  {user.secondary_role === "seller" ? "Seller" : user.secondary_role === "browser" ? "Browser" : "Skill & Service Creator"}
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
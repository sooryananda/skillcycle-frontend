import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";

export default function CustomOrder() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  // Seller info can be passed via navigation state
  const sellerInfo = location.state || {
    seller_name: "The Seller",
    skill_listing_id: null,
    skill_title: "Custom Product",
  };

  const [form, setForm] = useState({
    description: "",
    budget: "",
    deadline: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // TODO: replace with real API call when Member 3 builds backend
      console.log("Custom order to submit:", {
        ...form,
        skill_listing_id: sellerInfo.skill_listing_id,
        budget: parseFloat(form.budget),
      });
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow p-10 text-center max-w-sm">
          <p className="text-4xl mb-4">🔒</p>
          <p className="text-gray-700 font-semibold mb-2">Login Required</p>
          <p className="text-gray-500 text-sm mb-6">
            You need to be logged in to place a custom order
          </p>
          <button
            onClick={() => navigate("/login")}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow p-10 text-center max-w-sm">
          <p className="text-5xl mb-4">✅</p>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Order Sent!</h2>
          <p className="text-gray-500 text-sm mb-2">
            Your custom order request has been sent to{" "}
            <span className="font-medium">{sellerInfo.seller_name}</span>.
          </p>
          <p className="text-gray-400 text-xs mb-6">
            The seller will review and respond to your request.
          </p>
          <button
            onClick={() => navigate("/skills")}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
          >
            Back to Skill Marketplace
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="max-w-xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-1">
          Place a Custom Order
        </h2>
        <p className="text-gray-500 mb-6">
          Send your requirements to{" "}
          <span className="font-medium text-gray-700">{sellerInfo.seller_name}</span>
        </p>

        {/* Order Summary Card */}
        <div className="bg-purple-50 border border-purple-100 rounded-xl p-4 mb-6 flex gap-3 items-center">
          <span className="text-3xl">🎨</span>
          <div>
            <p className="text-sm text-purple-500">Requesting from</p>
            <p className="font-semibold text-purple-800">{sellerInfo.skill_title}</p>
            <p className="text-sm text-purple-600">by {sellerInfo.seller_name}</p>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-2 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow p-6 space-y-4"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              What do you want made?
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={4}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="Describe exactly what you want — size, color, design, material preferences..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Your Budget (₹)
              </label>
              <input
                type="number"
                name="budget"
                value={form.budget}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                placeholder="500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Needed By
              </label>
              <input
                type="date"
                name="deadline"
                value={form.deadline}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>
          </div>

          {/* Buyer info preview */}
          <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-600">
            <p className="font-medium text-gray-700 mb-1">Your contact info</p>
            <p>{user?.name} · {user?.phone || "No phone added"}</p>
            <p className="text-gray-400 text-xs mt-1">
              This will be shared with the seller
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition"
          >
            Send Order Request
          </button>
        </form>
      </div>
    </div>
  );
}
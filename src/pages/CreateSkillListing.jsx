import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const skillTypes = [
  "Pottery", "Painting", "Cooking", "Crochet",
  "Tailoring", "Candles", "Jewellery", "Other"
];

export default function CreateSkillListing() {
  const navigate = useNavigate();
  const { user, activeRole, switchActiveRole } = useAuth();
  const isBrowserOnly = activeRole === 'browser';
  const hasProviderRole = (user?.role && user.role !== 'browser') || (user?.secondary_role && user.secondary_role !== '');
  const switchTarget = user?.role !== 'browser' ? user?.role : user?.secondary_role;

  const [form, setForm] = useState({
    title: "",
    description: "",
    skill_type: "",
    price: "",
    is_custom_order: false,
    location: "",
    market_date: "",
    image_url: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: replace with real API call when Member 3 builds backend
    console.log("Skill listing to submit:", form);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow p-10 text-center max-w-sm">
          <p className="text-5xl mb-4">🎨</p>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Listing Submitted!</h2>
          <p className="text-gray-500 text-sm mb-6">
            Your skill listing will be live once the backend is connected.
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

  if (isBrowserOnly) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 border border-gray-200 max-w-md w-full text-center space-y-5 shadow-lg">
          <div className="w-16 h-16 bg-green-50 text-green-700 rounded-full flex items-center justify-center mx-auto text-3xl">🛍️</div>
          <h3 className="font-extrabold text-slate-800 text-lg">Seller Mode/Role Required</h3>
          {hasProviderRole ? (
            <>
              <p className="text-gray-500 text-sm leading-relaxed">
                You are currently on the <strong>Browser side</strong>. To list skills, please switch your account mode to <strong>{switchTarget === 'seller' ? 'Seller' : 'Skill & Service Creator'}</strong>.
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
                You are browsing as a <strong>Browser</strong>. To sell items/skills, add a <strong>Seller</strong> role to your account — no need to create a new account.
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
            onClick={() => navigate("/skills")}
            className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold rounded-xl text-sm transition cursor-pointer"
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
        <h2 className="text-2xl font-bold text-gray-800 mb-1">List Your Skill</h2>
        <p className="text-gray-500 mb-6">
          Showcase your handmade products or creative skills
        </p>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="e.g. Handmade Terracotta Jewellery"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="Describe your product or skill..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Skill Type</label>
            <select
              name="skill_type"
              value={form.skill_type}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            >
              <option value="">Select skill type</option>
              {skillTypes.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                placeholder="250"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                placeholder="e.g. Bangalore"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Market Date</label>
            <input
              type="date"
              name="market_date"
              value={form.market_date}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Image URL (optional)
            </label>
            <input
              type="text"
              name="image_url"
              value={form.image_url}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="flex items-center gap-3 py-2">
            <input
              type="checkbox"
              name="is_custom_order"
              id="custom_order"
              checked={form.is_custom_order}
              onChange={handleChange}
              className="w-4 h-4 accent-green-600"
            />
            <label htmlFor="custom_order" className="text-sm text-gray-700">
              I accept custom orders for this product
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition"
          >
            Submit Listing
          </button>
        </form>
      </div>
    </div>
  );
}
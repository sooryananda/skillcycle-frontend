import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";

const skillOptions = [
  "Electronics",
  "Furniture",
  "Tailoring",
  "Plumbing",
  "Appliances",
  "Woodwork",
  "Painting",
  "Other",
];

export default function CreateRepairListing() {
  const navigate = useNavigate();
  const { user, activeRole, switchActiveRole } = useAuth();
  const isBrowserOnly = activeRole === 'browser';
  const hasProviderRole = (user?.role && user.role !== 'browser') || (user?.secondary_role && user.secondary_role !== '');
  const switchTarget = user?.role !== 'browser' ? user?.role : user?.secondary_role;

  const [form, setForm] = useState({
    title: "",
    description: "",
    skills: [],
    price_range_min: "",
    price_range_max: "",
    location: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const toggleSkill = (skill) => {
    setForm((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.skills.length === 0) {
      alert("Please select at least one skill");
      return;
    }
    try {
      await API.post("/api/repair", {
        title: form.title,
        description: form.description,
        skills: form.skills,
        price_range_min: parseFloat(form.price_range_min) || 0,
        price_range_max: parseFloat(form.price_range_max) || 0,
        location: "Koramangala, Bangalore",
      });
      setSubmitted(true);
    } catch (err) {
      console.error("Failed to create repair listing", err.response?.data || err);
      alert(err.response?.data?.error || "Something went wrong");
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow p-10 text-center max-w-sm">
          <p className="text-5xl mb-4">🎉</p>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Repair Skill Added!</h2>
          <p className="text-gray-500 text-sm mb-2">
            Your repair service is now listed for this Sunday's market.
          </p>
          <p className="text-gray-400 text-xs mb-6">
            Buyers in Koramangala can now discover and find you.
          </p>
          <button
            onClick={() => navigate("/my-repair-listings")}
            className="bg-green-700 text-white px-6 py-2 rounded-xl hover:bg-green-800 transition font-bold"
          >
            View My Repair Listings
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
          <h3 className="font-extrabold text-slate-800 text-lg">Provider Mode/Role Required</h3>
          {hasProviderRole ? (
            <>
              <p className="text-gray-500 text-sm leading-relaxed">
                You are currently on the <strong>Browser side</strong>. To list repair services, please switch your account mode to <strong>{switchTarget === 'seller' ? 'Seller' : 'Skill & Service Creator'}</strong>.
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
                You are browsing as a <strong>Browser</strong>. To list services, add a <strong>Seller</strong> or <strong>Skill & Service Creator</strong> role to your account — no need to create a new account.
              </p>
              <button
                onClick={() => navigate("/profile")}
                className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-extrabold rounded-xl text-sm transition cursor-pointer shadow-md shadow-green-150"
              >
                Add Role in Profile
              </button>
            </>
          )}
          <button
            onClick={() => navigate("/repair")}
            className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold rounded-xl text-sm transition cursor-pointer"
          >
            Back to Repair Marketplace
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="max-w-xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-1">
          List Your Repair Service
        </h2>
        <p className="text-gray-500 mb-6">
          Tell the community what you can fix at Sunday's market
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow p-6 space-y-4"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Service Title
            </label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="e.g. Electronics & Phone Repair"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="Describe what you can repair and your experience..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Skills (select all that apply)
            </label>
            <div className="flex flex-wrap gap-2">
              {skillOptions.map((skill) => (
                <button
                  type="button"
                  key={skill}
                  onClick={() => toggleSkill(skill)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium border transition ${form.skills.includes(skill)
                    ? "bg-green-600 text-white border-green-600"
                    : "bg-white text-gray-600 border-gray-300 hover:border-green-400"
                    }`}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Min Price (₹)
              </label>
              <input
                type="number"
                name="price_range_min"
                value={form.price_range_min}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                placeholder="100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Max Price (₹)
              </label>
              <input
                type="number"
                name="price_range_max"
                value={form.price_range_max}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                placeholder="800"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location
              </label>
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
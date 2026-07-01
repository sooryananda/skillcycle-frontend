import { useState } from "react";
import { useNavigate } from "react-router-dom";

const skillTypes = [
  "Pottery", "Painting", "Cooking", "Crochet",
  "Tailoring", "Candles", "Jewellery", "Other"
];

export default function CreateSkillListing() {
  const navigate = useNavigate();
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
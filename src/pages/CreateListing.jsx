import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { Sparkles, MapPin, Globe, Users, Shield } from "lucide-react";

const categories = ["Furniture", "Electronics", "Clothing", "Books", "Handmade", "Other"];
const conditions = ["New", "Like New", "Good", "Fair", "Needs Repair"];

// Simulated AI score from image URL deterministically
function simulateAIScore(url) {
  if (!url) return null;
  let hash = 0;
  for (let i = 0; i < url.length; i++) {
    hash = (hash << 5) - hash + url.charCodeAt(i);
    hash |= 0;
  }
  return 72 + (Math.abs(hash) % 27); // 72–98
}

export default function CreateListing() {
  const navigate = useNavigate();
  const { user, activeRole, switchActiveRole } = useAuth();
  const isBrowserOnly = activeRole === 'browser';
  const hasSellerRole = user?.role === 'seller' || user?.secondary_role === 'seller';

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    condition: "",
    location: "",
    image_url: "",
    market_date: "",
    verification_method: "online",
    meetup_address: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiChecking, setAiChecking] = useState(false);
  const [aiScore, setAiScore] = useState(null);
  const aiTimer = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    // Trigger AI check when image URL changes
    if (name === "image_url") {
      setAiScore(null);
      clearTimeout(aiTimer.current);
      if (value.trim()) {
        setAiChecking(true);
        aiTimer.current = setTimeout(() => {
          setAiScore(simulateAIScore(value));
          setAiChecking(false);
        }, 1800);
      } else {
        setAiChecking(false);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload = {
        title: form.title,
        description: form.description,
        price: parseFloat(form.price) || 0,
        category: form.category,
        condition: form.condition,
        location: form.location,
        image_url: form.image_url,
        market_date: form.market_date,
        verification_method: form.verification_method,
        meetup_address: form.meetup_address,
        skill_type: form.category,
        is_custom_order: false,
      };
      await API.post("/api/listings", payload);
      navigate("/my-listings");
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const scoreColor =
    aiScore >= 85
      ? "text-green-700 bg-green-50 border-green-200"
      : aiScore >= 70
        ? "text-yellow-700 bg-yellow-50 border-yellow-200"
        : "text-red-700 bg-red-50 border-red-200";

  if (isBrowserOnly) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 border border-gray-200 max-w-md w-full text-center space-y-5 shadow-lg">
          <div className="w-16 h-16 bg-green-50 text-green-700 rounded-full flex items-center justify-center mx-auto text-3xl">🛍️</div>
          <h3 className="font-extrabold text-slate-800 text-lg">Seller Mode/Role Required</h3>
          {hasSellerRole ? (
            <>
              <p className="text-gray-500 text-sm leading-relaxed">
                You are currently on the <strong>Browser side</strong>. To sell items, please switch your account mode to <strong>Seller</strong>.
              </p>
              <button
                onClick={() => switchActiveRole('seller')}
                className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-extrabold rounded-xl text-sm transition cursor-pointer shadow-md shadow-green-150"
              >
                Switch to Seller Mode
              </button>
            </>
          ) : (
            <>
              <p className="text-gray-500 text-sm leading-relaxed">
                You are browsing as a <strong>Browser</strong>. To list items, add a <strong>Seller</strong> role to your account — no need to create a new account.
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
            onClick={() => navigate("/marketplace")}
            className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold rounded-xl text-sm transition cursor-pointer"
          >
            Back to Marketplace
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header bar */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center">
        <h1 className="text-lg font-extrabold text-green-700">SkillCycle</h1>
        <button
          onClick={() => navigate("/marketplace")}
          className="text-sm font-semibold text-gray-500 hover:text-green-600 transition cursor-pointer"
        >
          ← Back to Marketplace
        </button>
      </div>

      <div className="max-w-xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-extrabold text-slate-800 mb-1">Create a Listing</h2>
        <p className="text-gray-400 text-sm mb-6">List your item with AI verification and flexible pickup options</p>

        {error && (
          <div className="bg-red-50 text-red-600 border border-red-200 px-4 py-3 rounded-xl mb-4 text-sm font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Basic Info */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">Item Details</h3>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Title</label>
              <input
                type="text" name="title" value={form.title} onChange={handleChange} required
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                placeholder="e.g. Vintage Wooden Chair"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
              <textarea
                name="description" value={form.description} onChange={handleChange} rows={3}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                placeholder="Describe your item — condition, features, reason for selling..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Price (₹)</label>
                <input
                  type="number" name="price" value={form.price} onChange={handleChange} required
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                  placeholder="450"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Location</label>
                <input
                  type="text" name="location" value={form.location} onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                  placeholder="e.g. Bangalore"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Category</label>
                <select name="category" value={form.category} onChange={handleChange} required
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-white"
                >
                  <option value="">Select category</option>
                  {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Condition</label>
                <select name="condition" value={form.condition} onChange={handleChange} required
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-white"
                >
                  <option value="">Select condition</option>
                  {conditions.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Market Date</label>
              <input
                type="date" name="market_date" value={form.market_date} onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>
          </div>

          {/* AI Image Check */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-green-600" />
              <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">AI Image Verification</h3>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Image URL</label>
              <input
                type="text" name="image_url" value={form.image_url} onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                placeholder="https://example.com/my-item.jpg"
              />
            </div>

            {/* AI Checking state */}
            {aiChecking && (
              <div className="border border-green-200 bg-green-50 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Sparkles className="w-4 h-4 text-green-600 animate-pulse" />
                  <span className="text-xs font-bold text-green-700">Running AI authenticity scan...</span>
                </div>
                <div className="w-full bg-green-100 rounded-full h-1.5 overflow-hidden">
                  <div className="h-full bg-green-500 rounded-full animate-[scan_1.8s_ease-in-out_forwards]"
                    style={{ animation: "width 1.8s ease-in-out forwards", width: "100%" }}
                  />
                </div>
                <style>{`
                  @keyframes scan {
                    0% { width: 0% }
                    100% { width: 100% }
                  }
                `}</style>
              </div>
            )}

            {/* AI Score result */}
            {aiScore !== null && !aiChecking && (
              <div className={`border rounded-xl p-4 ${scoreColor}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wide">AI Detection Result</p>
                    <p className="text-2xl font-black mt-1">{aiScore}% <span className="text-sm font-bold">Authentic</span></p>
                  </div>
                  <Shield className="w-8 h-8 opacity-30" />
                </div>
                <div className="w-full bg-white/60 rounded-full h-2 mt-3 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${aiScore >= 85 ? "bg-green-500" : aiScore >= 70 ? "bg-yellow-500" : "bg-red-500"}`}
                    style={{ width: `${aiScore}%` }}
                  />
                </div>
                <p className="text-xs mt-2 opacity-75">
                  {aiScore >= 85
                    ? "✅ High confidence — your item looks authentic and well-presented."
                    : aiScore >= 70
                      ? "⚠️ Moderate confidence — consider using a clearer, better-lit photo."
                      : "❌ Low confidence — buyers may flag this image. Use an original clear photo."}
                </p>
              </div>
            )}
          </div>

          {/* Verification Method */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">Verification Options for Buyers</h3>
            <p className="text-xs text-gray-400">Choose how buyers can verify your item before completing the purchase.</p>

            <div className="grid grid-cols-3 gap-3">
              {[
                { value: "online", label: "Online Only", icon: <Globe className="w-5 h-5" />, desc: "Digital confirmation" },
                { value: "offline", label: "In-Person Only", icon: <MapPin className="w-5 h-5" />, desc: "Physical meetup" },
                { value: "both", label: "Both (Flexible)", icon: <Users className="w-5 h-5" />, desc: "Buyer's choice" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setForm({ ...form, verification_method: opt.value })}
                  className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 text-center transition cursor-pointer ${form.verification_method === opt.value
                    ? "border-green-500 bg-green-50 text-green-700"
                    : "border-slate-200 text-gray-500 hover:border-green-300"
                    }`}
                >
                  {opt.icon}
                  <span className="text-xs font-bold leading-tight">{opt.label}</span>
                  <span className="text-[10px] text-gray-400 leading-tight">{opt.desc}</span>
                </button>
              ))}
            </div>

            {/* Meetup address — shown only if offline or both */}
            {(form.verification_method === "offline" || form.verification_method === "both") && (
              <div className="animate-fadeIn">
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  <MapPin className="inline w-3.5 h-3.5 mr-1" />
                  Meetup Address
                </label>
                <input
                  type="text" name="meetup_address" value={form.meetup_address} onChange={handleChange}
                  required={form.verification_method === "offline"}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                  placeholder="e.g. Indiranagar Metro Station, Bangalore"
                />
                <p className="text-xs text-gray-400 mt-1">
                  Buyers will see this location and can schedule a visit. All payments still go through the app.
                </p>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-extrabold py-3.5 rounded-xl transition disabled:opacity-50 text-sm cursor-pointer shadow-md shadow-green-100"
          >
            {loading ? "Creating Listing..." : "🚀 Create Listing"}
          </button>
        </form>
      </div>
    </div>
  );
}
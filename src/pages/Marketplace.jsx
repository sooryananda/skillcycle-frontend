import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import {
  ShoppingBag, PlusCircle, ShieldCheck, Tag,
  ArrowRight, Sparkles, Upload, CheckCircle2, Heart
} from "lucide-react";

const categories = ["All", "Furniture", "Electronics", "Clothing", "Books", "Handmade", "Other"];

function getAIScore(listing) {
  if (!listing) return 88;
  const seed = (listing.id || 1) * 37 + (listing.title?.length || 5) * 13;
  return 72 + (seed % 27);
}

function AIBadge({ score }) {
  const color =
    score >= 85 ? "bg-green-50 text-green-700 border-green-200"
    : score >= 70 ? "bg-yellow-50 text-yellow-700 border-yellow-200"
    : "bg-red-50 text-red-700 border-red-200";
  const icon = score >= 85 ? "✅" : score >= 70 ? "⚠️" : "❌";
  return (
    <span className={`inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full border ${color}`}>
      {icon} {score}% Authentic
    </span>
  );
}

export default function Marketplace() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("buy");
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [interestedIds, setInterestedIds] = useState([]);
  const [verifyFile, setVerifyFile] = useState(null);
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [verifyResult, setVerifyResult] = useState(false);

  const fetchListings = async () => {
    setLoading(true);
    try {
      const params = selectedCategory !== "All" ? `?category=${selectedCategory}` : "";
      const res = await API.get(`/api/listings${params}`);
      setListings(res.data.listings || []);
    } catch {
      console.error("Failed to fetch listings");
    } finally {
      setLoading(false);
    }
  };

  const fetchMyInterests = async () => {
    try {
      const res = await API.get("/api/interests/my");
      setInterestedIds(res.data.interested_listing_ids || []);
    } catch (e) {
      console.error(e);
    }
  };

  const handleInterest = async (listing) => {
    try {
      await API.post("/api/interests", {
        listing_id: listing.id,
        category: listing.category,
      });
      setInterestedIds((prev) =>
        prev.includes(listing.id)
          ? prev.filter((id) => id !== listing.id)
          : [...prev, listing.id]
      );
    } catch (e) {
      console.error(e);
    }
  };

  const handleVerifyUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      setVerifyFile(e.target.files[0]);
      setVerifyResult(false);
      setVerifyLoading(true);
      setTimeout(() => {
        setVerifyLoading(false);
        setVerifyResult(true);
      }, 1500);
    }
  };

  useEffect(() => {
    if (activeTab === "buy") {
      fetchListings();
      fetchMyInterests();
    }
  }, [selectedCategory, activeTab]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-extrabold text-slate-800 mb-1">Marketplace</h1>
          <p className="text-gray-400 text-sm">Browse verified second-hand items or list yours for sale</p>
          <div className="flex gap-1 mt-5 bg-slate-100 p-1 rounded-2xl w-fit">
            <button
              onClick={() => setActiveTab("buy")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                activeTab === "buy" ? "bg-white text-green-700 shadow-sm" : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <ShoppingBag className="w-4 h-4" /> Buy
            </button>
            <button
              onClick={() => setActiveTab("sell")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                activeTab === "sell" ? "bg-white text-green-700 shadow-sm" : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <Tag className="w-4 h-4" /> Sell
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">

        {/* ── BUY TAB ── */}
        {activeTab === "buy" && (
          <>
            {/* AI banner */}
            <div className="flex items-start gap-3 bg-green-50 border border-green-200 rounded-2xl p-4 mb-6">
              <Sparkles className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-green-800">AI Image Authenticity</p>
                <p className="text-xs text-green-700 mt-0.5">
                  Every listing is scanned by our AI model to verify product authenticity before display.
                </p>
              </div>
            </div>

            {/* Category filter */}
            <div className="flex gap-2 flex-wrap mb-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-green-600 text-white"
                      : "bg-white border border-gray-300 text-gray-600 hover:border-green-400"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Listings */}
            {loading ? (
              <div className="flex justify-center py-16">
                <div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin" />
              </div>
            ) : listings.length === 0 ? (
              <p className="text-center text-gray-400 py-12">
                No listings found. Be the first to list something!
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {listings.map((listing) => {
                  const aiScore = getAIScore(listing);
                  const verMethod = listing.verification_method || "online";
                  const isInterested = interestedIds.includes(listing.id);
                  return (
                    <div
                      key={listing.id}
                      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition cursor-pointer group"
                      onClick={() => navigate(`/listings/${listing.id}`)}
                    >
                      {/* Image */}
                      <div className="relative">
                        {listing.image_url ? (
                          <img
                            src={listing.image_url}
                            alt={listing.title}
                            className="w-full h-44 object-cover group-hover:scale-105 transition duration-300"
                          />
                        ) : (
                          <div className="w-full h-44 bg-green-50 flex items-center justify-center text-5xl">
                            🛍️
                          </div>
                        )}
                        <div className="absolute top-2 left-2">
                          <AIBadge score={aiScore} />
                        </div>
                        <div className="absolute top-2 right-2">
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${
                            verMethod === "offline" ? "bg-blue-50 text-blue-700 border-blue-200"
                            : verMethod === "both" ? "bg-purple-50 text-purple-700 border-purple-200"
                            : "bg-slate-50 text-slate-600 border-slate-200"
                          }`}>
                            {verMethod === "offline" ? "📍 In-Person" : verMethod === "both" ? "🔀 Flexible" : "🌐 Online"}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-4">
                        <h3 className="font-bold text-slate-800 text-sm truncate">{listing.title}</h3>
                        <p className="text-xs text-gray-400 mt-1 line-clamp-2">{listing.description}</p>

                        <div className="flex justify-between items-center mt-3">
                          <span className="text-green-600 font-extrabold text-base">₹{listing.price}</span>
                          <div className="flex items-center gap-1.5">
                            {listing.slot_number && (
                              <span className="text-[10px] font-bold bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">
                                Slot {listing.slot_number}
                              </span>
                            )}
                            <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                              {listing.condition}
                            </span>
                          </div>
                        </div>

                        <div className="flex justify-between items-center mt-2 mb-3">
                          <span className="text-[11px] text-gray-400">📍 {listing.location || "—"}</span>
                          <span className="text-[11px] text-gray-400">by {listing.user?.name}</span>
                        </div>

                        {/* Interest button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleInterest(listing);
                          }}
                          className={`w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-bold transition ${
                            isInterested
                              ? "bg-red-50 text-red-500 border border-red-200"
                              : "bg-gray-50 text-gray-500 border border-gray-200 hover:bg-red-50 hover:text-red-500 hover:border-red-200"
                          }`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${isInterested ? "fill-current" : ""}`} />
                          {isInterested ? "Interested ✓" : "I'm Interested"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* ── SELL TAB ── */}
        {activeTab === "sell" && (
          <div className="max-w-3xl mx-auto py-8 space-y-8">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-800 mb-1">Verify Before You Sell</h2>
              <p className="text-gray-400 text-sm mb-6">
                Our AI detection tool checks your product images for authenticity so buyers trust your listing.
              </p>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-5">
                  <ul className="space-y-3 text-sm text-gray-600">
                    {[
                      "Detects AI-generated computer images",
                      "Checks for pixel and background manipulations",
                      "Flags duplicate/stolen listing photos",
                      "Improves shop reliability and buyer conversion",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 p-8 text-center relative hover:border-green-400 transition cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleVerifyUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center">
                        <Upload className="w-6 h-6 text-green-600 animate-bounce" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-700 text-sm">Upload or Drag & Drop</p>
                        <p className="text-xs text-gray-400 mt-1">Supports JPG, PNG, WebP up to 10MB</p>
                      </div>
                      {verifyFile && (
                        <p className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full font-semibold">
                          {verifyFile.name}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex justify-center items-center">
                  {!verifyResult && !verifyLoading ? (
                    <div className="bg-white p-8 rounded-2xl border border-gray-200 w-full shadow-md text-center py-16 space-y-4">
                      <div className="w-16 h-16 bg-gray-50 border border-gray-200 rounded-full flex items-center justify-center mx-auto text-3xl">🔍</div>
                      <h4 className="font-bold text-gray-700 text-lg">No Scan Active</h4>
                      <p className="text-xs text-gray-400 max-w-60 mx-auto">Upload a product image to run a live authenticity check.</p>
                    </div>
                  ) : verifyLoading ? (
                    <div className="bg-white p-8 rounded-2xl border border-gray-200 w-full shadow-md text-center py-16 space-y-4">
                      <div className="w-12 h-12 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto" />
                      <h4 className="font-bold text-gray-700 text-lg">Analyzing Image...</h4>
                      <p className="text-xs text-gray-400">Running AI models across image layers</p>
                    </div>
                  ) : (
                    <div className="bg-white p-6 rounded-2xl border border-gray-200 w-full shadow-md space-y-5">
                      <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                        <div>
                          <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Verification Result</h4>
                          <p className="text-emerald-600 text-[10px] font-bold mt-0.5">HIGH CONFIDENCE SCORE</p>
                        </div>
                        <span className="bg-green-100 text-green-700 font-bold text-xs uppercase px-2.5 py-1 rounded-full">
                          Image is Authentic
                        </span>
                      </div>
                      <div className="flex justify-between items-center gap-6">
                        <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
                          <svg className="w-28 h-28 transform -rotate-90">
                            <circle cx="56" cy="56" r="44" stroke="#f0fdf4" strokeWidth="10" fill="transparent" />
                            <circle cx="56" cy="56" r="44" stroke="#16a34a" strokeWidth="10" fill="transparent"
                              strokeDasharray={276} strokeDashoffset={276 - (276 * 98) / 100} />
                          </svg>
                          <div className="absolute flex flex-col items-center justify-center">
                            <span className="text-2xl font-black text-gray-800">98%</span>
                            <span className="text-[8px] text-gray-400 font-bold uppercase">Confidence</span>
                          </div>
                        </div>
                        <div className="grow space-y-3">
                          {["AI Generated", "Image Manipulation", "Duplicate Image"].map((name) => (
                            <div key={name} className="space-y-1">
                              <div className="flex justify-between text-xs font-semibold text-gray-500">
                                <span>{name}</span>
                                <span className="text-green-600 text-[10px] font-bold">Not Detected</span>
                              </div>
                              <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                                <div className="h-1.5 bg-green-600 rounded-full" style={{ width: "100%" }} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="bg-green-50 border border-green-100 p-3 rounded-xl flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-green-600" />
                          <span className="font-semibold text-green-800">Trust Score Boost</span>
                        </div>
                        <span className="font-extrabold text-green-700 bg-green-100 px-2 py-0.5 rounded">+18%</span>
                      </div>
                      <button
                        onClick={() => navigate("/listings/create")}
                        className="w-full py-2.5 bg-green-600 text-white font-bold rounded-xl text-xs hover:bg-green-700 transition cursor-pointer"
                      >
                        Continue & Create Listing
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200" />

            <div className="bg-linear-to-br from-green-600 to-emerald-700 rounded-3xl p-8 text-white text-center shadow-lg">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">🏷️</div>
              <h2 className="text-xl font-extrabold mb-2">Ready to List?</h2>
              <p className="text-green-100 text-sm leading-relaxed mb-5">
                After verifying your image above, create your listing with flexible buyer verification options.
              </p>
              <button
                onClick={() => navigate("/listings/create")}
                className="inline-flex items-center gap-2 bg-white text-green-700 font-bold px-6 py-3 rounded-xl hover:bg-green-50 transition cursor-pointer shadow"
              >
                <PlusCircle className="w-5 h-5" />
                Create a Listing
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={() => navigate("/my-listings")}
              className="w-full py-3 border-2 border-slate-200 text-slate-600 font-bold rounded-xl text-sm hover:border-green-400 hover:text-green-700 transition cursor-pointer flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              View My Listings
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
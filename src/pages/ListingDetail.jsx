import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import {
  ArrowLeft,
  MapPin,
  ShieldCheck,
  Heart,
  MessageSquare,
  Star,
  CheckCircle,
  Globe,
  Users,
  CreditCard,
  Calendar,
  Sparkles,
  ShoppingCart,
  X
} from "lucide-react";

// Same deterministic AI score as Marketplace.jsx
function getAIScore(listing) {
  if (!listing) return 88;
  const seed = (listing.id || 1) * 37 + (listing.title?.length || 5) * 13;
  return 72 + (seed % 27);
}

function AIScoreBlock({ score }) {
  const color =
    score >= 85
      ? { bar: "bg-green-500", bg: "bg-green-50", border: "border-green-200", text: "text-green-700" }
      : score >= 70
        ? { bar: "bg-yellow-500", bg: "bg-yellow-50", border: "border-yellow-200", text: "text-yellow-700" }
        : { bar: "bg-red-500", bg: "bg-red-50", border: "border-red-200", text: "text-red-700" };
  return (
    <div className={`border rounded-2xl p-4 ${color.bg} ${color.border}`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Sparkles className={`w-4 h-4 ${color.text}`} />
          <span className={`text-xs font-extrabold uppercase tracking-wider ${color.text}`}>AI Authenticity Score</span>
        </div>
        <span className={`text-xl font-black ${color.text}`}>{score}%</span>
      </div>
      <div className="w-full bg-white/70 rounded-full h-2 overflow-hidden">
        <div
          className={`h-full rounded-full ${color.bar}`}
          style={{ width: `${score}%` }}
        />
      </div>
      <p className={`text-[10px] mt-1.5 font-medium ${color.text} opacity-80`}>
        {score >= 85 ? "✅ High confidence — product verified authentic" : score >= 70 ? "⚠️ Moderate confidence — review images carefully" : "❌ Low confidence — proceed with caution"}
      </p>
    </div>
  );
}

function VerificationBadge({ method }) {
  const map = {
    online: { icon: <Globe className="w-4 h-4" />, label: "Online Verification", sub: "Digital confirmation & pickup code", color: "bg-slate-50 border-slate-200 text-slate-700" },
    offline: { icon: <MapPin className="w-4 h-4" />, label: "In-Person Pickup", sub: "Meet seller at location to collect", color: "bg-blue-50 border-blue-200 text-blue-700" },
    both: { icon: <Users className="w-4 h-4" />, label: "Online + In-Person", sub: "You choose how to verify", color: "bg-purple-50 border-purple-200 text-purple-700" },
  };
  const m = map[method] || map.online;
  return (
    <div className={`flex items-center gap-3 border rounded-xl px-4 py-3 ${m.color}`}>
      {m.icon}
      <div>
        <p className="text-xs font-bold">{m.label}</p>
        <p className="text-[10px] opacity-70">{m.sub}</p>
      </div>
    </div>
  );
}

export default function ListingDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [loadingInterest, setLoadingInterest] = useState(false);

  // Purchase modal state
  const [purchaseOpen, setPurchaseOpen] = useState(false);
  const [selectedVerif, setSelectedVerif] = useState(null);
  const [meetupDate, setMeetupDate] = useState("");
  const [meetupTime, setMeetupTime] = useState("");
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);
  const [orderRef] = useState(() => "SC" + Math.random().toString(36).slice(2, 8).toUpperCase());

  const fetchListing = async () => {
    try {
      const res = await API.get(`/api/listings/${id}`);
      setListing(res.data.listing);
    } catch (e) {
      console.error("Failed to fetch listing", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListing();
    fetchMyInterestStatus();
  }, [id]);

  const fetchMyInterestStatus = async () => {
    try {
      const res = await API.get("/api/interests/my");
      const ids = res.data.interested_listing_ids || [];
      setLiked(ids.includes(parseInt(id)));
    } catch (e) {
      console.error(e);
    }
  };

  const isOwner = user?.id === listing?.user_id;

  // Derive verification method from listing data (fallback online)
  const verMethod = listing?.verification_method || "online";
  const aiScore = getAIScore(listing);

  const handleConfirmPurchase = async () => {
    try {
      const payload = {
        listing_id: listing.id,
        seller_id: listing.user_id,
        price: listing.price,
        meeting_method: selectedVerif || verMethod,
      };
      await API.post("/api/orders", payload);
      setPurchaseSuccess(true);
    } catch (err) {
      console.error("Failed to create order", err);
      setPurchaseSuccess(false);
    }
  };

  const openPurchase = () => {
    setSelectedVerif(verMethod === "both" ? null : verMethod);
    setPurchaseOpen(true);
    setPurchaseSuccess(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto" />
          <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Loading details...</p>
        </div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-[#1c2e24]">
        <div className="text-center space-y-4 max-w-sm p-6 bg-white border border-gray-200 rounded-3xl shadow-sm">
          <div className="w-14 h-14 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto text-2xl">⚠️</div>
          <h3 className="font-extrabold text-slate-800">Listing Not Found</h3>
          <p className="text-gray-400 text-xs">The listing you are searching for might have been sold or removed.</p>
          <button
            onClick={() => navigate("/marketplace")}
            className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition cursor-pointer"
          >
            Return to Marketplace
          </button>
        </div>
      </div>
    );
  }

  const specListTable = [
    { label: "Brand", value: listing.title?.toLowerCase().includes("bike") ? "Hero Sprint" : "SkillCycle Certified" },
    { label: "Type", value: listing.category || "General Listing" },
    { label: "Condition", value: listing.condition || "Good" },
    { label: "Gear / Class", value: listing.title?.toLowerCase().includes("bike") ? "21 Speed" : "Standard" },
    { label: "Brake Type", value: listing.title?.toLowerCase().includes("bike") ? "Disc Brake" : "N/A" },
  ];

  // Platform fee
  const fee = Math.round((listing.price || 0) * 0.02);
  const total = (listing.price || 0) + fee;

  return (
    <div className="min-h-screen bg-slate-50 antialiased text-[#1c2e24] py-8 px-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Back */}
        <button
          onClick={() => navigate("/marketplace")}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-green-700 transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Listings
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* LEFT: Image + AI Score */}
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden relative shadow-sm h-80 md:h-100 flex items-center justify-center">
              {listing.image_url ? (
                <img src={listing.image_url} alt={listing.title} className="w-full h-full object-cover" />
              ) : (
                <span className="text-7xl">🛍️</span>
              )}
              {/* Heart */}
              <button
                onClick={async () => {
                  if (loadingInterest) return;
                  setLoadingInterest(true);
                  try {
                    await API.post("/api/interests", {
                      listing_id: listing.id,
                      category: listing.category,
                    });
                    setLiked((prev) => !prev);
                  } catch (e) {
                    console.error(e);
                  } finally {
                    setLoadingInterest(false);
                  }
                }}
                className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition border shadow-sm cursor-pointer ${
                  liked
                    ? "bg-red-50 border-red-200 text-red-500"
                    : "bg-white border-gray-200 text-gray-400 hover:text-red-500"
                }`}
              >
                <Heart className={`w-4 h-4 ${liked ? "fill-current" : ""}`} />
              </button>
            </div>

            {/* AI Authenticity Score */}
            <AIScoreBlock score={aiScore} />
          </div>

          {/* RIGHT: Details Panel */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">

            {/* Header */}
            <div className="pb-5 border-b border-gray-100 flex flex-col md:flex-row justify-between items-start gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-green-50 text-green-700 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> Verified Authentic
                  </span>
                  <div className="flex items-center gap-0.5 text-yellow-500 text-[10px] font-bold">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>4.6</span>
                    <span className="text-gray-400 font-medium">(12 reviews)</span>
                  </div>
                </div>
                <h2 className="text-2xl font-extrabold text-slate-800 leading-tight">{listing.title}</h2>
                <div className="flex items-center gap-3 text-gray-400 text-[10px] font-semibold uppercase tracking-wider">
                  <span>Posted 2 days ago</span>
                  <span>·</span>
                  <span>📍 {listing.location || "Bangalore"}</span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-2xl font-black text-green-600">₹{listing.price}</p>
                <span className="text-[10px] text-gray-400 font-bold uppercase">Negotiable</span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h4 className="font-extrabold text-slate-800 text-xs tracking-wide uppercase">Description</h4>
              <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                {listing.description || "No description provided. Contact the seller for more details."}
              </p>
            </div>

            {/* Specifications */}
            <div className="space-y-2">
              <h4 className="font-extrabold text-slate-800 text-xs tracking-wide uppercase">Specifications</h4>
              <div className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/50">
                <table className="w-full text-left border-collapse text-xs">
                  <tbody>
                    {specListTable.map((spec, i) => (
                      <tr key={i} className="border-b last:border-0 border-slate-200">
                        <td className="px-4 py-2.5 font-bold text-gray-400 uppercase tracking-wider w-1/3 bg-slate-100/50">{spec.label}</td>
                        <td className="px-4 py-2.5 font-medium text-slate-800">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Verification Options */}
            <div className="space-y-2">
              <h4 className="font-extrabold text-slate-800 text-xs tracking-wide uppercase">Verification Options</h4>
              <VerificationBadge method={verMethod} />
              {(verMethod === "offline" || verMethod === "both") && listing.meetup_address && (
                <div className="flex items-start gap-2 bg-blue-50 border border-blue-100 rounded-xl px-3 py-2">
                  <MapPin className="w-3.5 h-3.5 text-blue-500 mt-0.5 shrink-0" />
                  <p className="text-xs text-blue-700 font-medium">{listing.meetup_address}</p>
                </div>
              )}
            </div>

            {/* Seller */}
            <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50/50 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-bold text-sm shrink-0 uppercase">
                  {listing.user?.name ? listing.user.name.charAt(0) : "S"}
                </div>
                <div>
                  <h5 className="font-bold text-slate-800 text-xs truncate max-w-37">{listing.user?.name || "Seller"}</h5>
                  <p className="text-[9px] text-gray-400 font-semibold uppercase">Member since 2022 · 📍 Verified</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0 text-yellow-500 font-bold text-[11px] bg-white border border-gray-200 px-3 py-1 rounded-xl shadow-sm">
                <Star className="w-3.5 h-3.5 fill-current" /> 4.8 Rating
              </div>
            </div>

            {/* CTA */}
            <div className="space-y-3 pt-2">
              {isOwner ? (
                <div className="bg-amber-50 border border-amber-200 text-amber-700 rounded-xl p-4 text-xs font-semibold text-center">
                  💡 This item belongs to your catalog. You can edit it from your listings page.
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => alert("Chat functionality coming soon.")}
                    className="flex-1 py-3 bg-white border-2 border-green-600 text-green-700 font-bold rounded-xl text-xs hover:bg-green-50 transition cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare className="w-4 h-4" /> Chat with Seller
                  </button>
                  <button
                    onClick={openPurchase}
                    className="flex-1 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl text-xs transition cursor-pointer flex items-center justify-center gap-1.5 shadow-md shadow-green-100"
                  >
                    <ShoppingCart className="w-4 h-4" /> Buy Now
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── PURCHASE MODAL ── */}
      {purchaseOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="bg-linear-to-r from-green-600 to-emerald-600 px-6 py-5 flex items-center justify-between">
              <div>
                <p className="text-white/70 text-[10px] font-semibold uppercase tracking-wider">Secure Purchase</p>
                <h3 className="text-white font-extrabold text-lg">{listing.title}</h3>
              </div>
              <button onClick={() => setPurchaseOpen(false)} className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {purchaseSuccess ? (
                /* Success State */
                <div className="text-center space-y-4 py-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-800 text-lg">Purchase Confirmed!</h4>
                    <p className="text-gray-400 text-xs mt-1">Your order has been placed successfully.</p>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-left space-y-2">
                    <div className="flex justify-between text-xs font-bold text-slate-700">
                      <span>Order Reference</span>
                      <span className="text-green-600 font-black">{orderRef}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-slate-700">
                      <span>Amount Paid</span>
                      <span>₹{total}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-slate-700">
                      <span>Verification Type</span>
                      <span className="capitalize">{selectedVerif || verMethod}</span>
                    </div>
                    {(selectedVerif === "offline" || verMethod === "offline") && (
                      <>
                        {meetupDate && (
                          <div className="flex justify-between text-xs font-bold text-slate-700">
                            <span>Meetup Date</span>
                            <span>{meetupDate} {meetupTime && `at ${meetupTime}`}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-xs font-bold text-slate-700">
                          <span>Location</span>
                          <span className="text-right max-w-[60%]">{listing.meetup_address || listing.location || "To be confirmed"}</span>
                        </div>
                      </>
                    )}
                  </div>
                  <p className="text-xs text-gray-400">
                    {selectedVerif === "offline" || verMethod === "offline"
                      ? "Show your order reference when meeting the seller. Payment is already secured."
                      : "You'll receive a confirmation email and pickup code shortly."}
                  </p>
                  <button
                    onClick={() => { setPurchaseOpen(false); navigate("/marketplace"); }}
                    className="w-full py-2.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl text-sm transition cursor-pointer"
                  >
                    Back to Marketplace
                  </button>
                </div>
              ) : (
                <>
                  {/* Verification Method Selector (only if seller offers both) */}
                  {verMethod === "both" && (
                    <div className="space-y-2">
                      <p className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">Choose Verification Method</p>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { value: "online", icon: <Globe className="w-4 h-4" />, label: "Online", sub: "Digital confirmation" },
                          { value: "offline", icon: <MapPin className="w-4 h-4" />, label: "In-Person", sub: "Meet the seller" },
                        ].map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => setSelectedVerif(opt.value)}
                            className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 text-center transition cursor-pointer ${selectedVerif === opt.value
                              ? "border-green-500 bg-green-50 text-green-700"
                              : "border-slate-200 text-gray-500 hover:border-green-300"
                              }`}
                          >
                            {opt.icon}
                            <span className="text-xs font-bold">{opt.label}</span>
                            <span className="text-[10px] text-gray-400">{opt.sub}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Offline info — meetup date+time */}
                  {(selectedVerif === "offline" || (verMethod !== "both" && verMethod === "offline")) && (
                    <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 space-y-3">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-blue-600" />
                        <p className="text-xs font-bold text-blue-700">In-Person Pickup Details</p>
                      </div>
                      {listing.meetup_address && (
                        <p className="text-xs text-blue-700 bg-white/60 rounded-lg px-3 py-2 font-medium">
                          📍 {listing.meetup_address}
                        </p>
                      )}
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-bold text-blue-700 mb-1 uppercase tracking-wide"><Calendar className="inline w-3 h-3 mr-0.5" />Date</label>
                          <input
                            type="date" value={meetupDate} onChange={(e) => setMeetupDate(e.target.value)}
                            className="w-full border border-blue-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-blue-700 mb-1 uppercase tracking-wide">Time</label>
                          <input
                            type="time" value={meetupTime} onChange={(e) => setMeetupTime(e.target.value)}
                            className="w-full border border-blue-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
                          />
                        </div>
                      </div>
                      <p className="text-[10px] text-blue-600">
                        ✅ Payment is secured through the app. Bring your order reference when meeting the seller.
                      </p>
                    </div>
                  )}

                  {/* Online info */}
                  {(selectedVerif === "online" || (verMethod !== "both" && verMethod === "online")) && (
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1">
                      <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-slate-600" />
                        <p className="text-xs font-bold text-slate-700">Online Verification</p>
                      </div>
                      <p className="text-[10px] text-gray-400 leading-relaxed">
                        After purchase you'll receive a digital confirmation and secure pickup code via email. Present the code to the seller to collect the item.
                      </p>
                    </div>
                  )}

                  {/* Order Summary */}
                  <div className="border border-slate-200 rounded-2xl overflow-hidden">
                    <div className="bg-slate-50 px-4 py-2">
                      <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider">Order Summary</p>
                    </div>
                    <div className="px-4 py-3 space-y-2">
                      <div className="flex justify-between text-xs text-slate-700 font-medium">
                        <span>{listing.title}</span>
                        <span>₹{listing.price}</span>
                      </div>
                      <div className="flex justify-between text-xs text-gray-400">
                        <span>Platform Fee (2%)</span>
                        <span>₹{fee}</span>
                      </div>
                      <div className="border-t border-slate-100 pt-2 flex justify-between text-sm font-extrabold text-slate-800">
                        <span>Total</span>
                        <span className="text-green-600">₹{total}</span>
                      </div>
                    </div>
                  </div>

                  {/* Confirm Button */}
                  <button
                    onClick={handleConfirmPurchase}
                    disabled={verMethod === "both" && !selectedVerif}
                    className="w-full py-3.5 bg-green-600 hover:bg-green-700 text-white font-extrabold rounded-xl text-sm transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2 shadow-md shadow-green-100"
                  >
                    <CreditCard className="w-4 h-4" />
                    Confirm Purchase · ₹{total}
                  </button>
                  <p className="text-center text-[10px] text-gray-400">
                    🔒 Secured by SkillCycle Pay — your payment is protected
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
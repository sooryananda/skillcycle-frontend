import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";
import { Heart } from "lucide-react";

const skillFilters = ["All", "Pottery", "Painting", "Cooking", "Crochet", "Tailoring", "Other"];

export default function SkillMarketplace() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedSkill, setSelectedSkill] = useState("All");
  const [customOnly, setCustomOnly] = useState(false);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [interestedIds, setInterestedIds] = useState([]);

  const fetchListings = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedSkill !== "All") params.append("skill_type", selectedSkill);
      if (customOnly) params.append("custom_only", "true");
      const res = await API.get(`/api/skills?${params.toString()}`);
      setListings(res.data.listings || []);
    } catch (e) {
      console.error(e);
      setListings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
    fetchMyInterests();
  }, [selectedSkill, customOnly, user]);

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
        category: listing.skill_type,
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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Skills & Handmade Products</h2>
        <p className="text-gray-500 mb-6">Discover handmade products and skilled creators at this Sunday's market</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {skillFilters.map((skill) => (
            <button
              key={skill}
              onClick={() => setSelectedSkill(skill)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${selectedSkill === skill
                  ? "bg-green-600 text-white"
                  : "bg-white border border-gray-300 text-gray-600 hover:border-green-400"
                }`}
            >
              {skill}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => setCustomOnly(!customOnly)}
            className={`w-10 h-5 rounded-full transition-colors ${customOnly ? "bg-green-600" : "bg-gray-300"}`}
          >
            <div className={`w-4 h-4 bg-white rounded-full shadow transition-transform mx-0.5 ${customOnly ? "translate-x-5" : "translate-x-0"}`} />
          </button>
          <span className="text-sm text-gray-600">Custom orders only</span>
        </div>

        {loading ? (
          <p className="text-center text-gray-400 py-12">Loading...</p>
        ) : listings.length === 0 ? (
          <p className="text-center text-gray-400 py-12">No skill listings found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {listings.map((listing) => (
              <div
                key={listing.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition cursor-pointer"
                onClick={() => navigate('/listings/' + listing.id)}
              >
                <div className="w-full h-36 bg-purple-50 rounded-lg flex items-center justify-center text-4xl mb-3">🎨</div>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-semibold text-gray-800">{listing.title}</h3>
                  {listing.is_custom_order && <span className="text-xs bg-purple-100 text-purple-600 px-2 py-0.5 rounded-full ml-1 shrink-0">Custom</span>}
                </div>
                <p className="text-sm text-gray-500 mb-3 line-clamp-2">{listing.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-green-600 font-bold">₹{listing.price}</span>
                  {listing.slot_number && (
                    <span className="text-[10px] font-bold bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">
                      Slot {listing.slot_number}
                    </span>
                  )}
                  <span className="text-xs bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full">{listing.skill_type}</span>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between">
                  <span className="text-xs text-gray-400">by {listing.user?.name}</span>
                  <span className="text-xs text-gray-400">{listing.location}</span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleInterest(listing);
                  }}
                  className={`mt-2 w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-bold transition ${
                    interestedIds.includes(listing.id)
                      ? "bg-red-50 text-red-500 border border-red-200"
                      : "bg-gray-50 text-gray-500 border border-gray-200 hover:bg-red-50 hover:text-red-500 hover:border-red-200"
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${interestedIds.includes(listing.id) ? "fill-current" : ""}`} />
                  {interestedIds.includes(listing.id) ? "Interested ✓" : "I'm Interested"}
                </button>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
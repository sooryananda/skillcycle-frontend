import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";

const skillFilters = ["All", "Pottery", "Painting", "Cooking", "Crochet", "Tailoring", "Other"];

export default function SkillMarketplace() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedSkill, setSelectedSkill] = useState("All");
  const [customOnly, setCustomOnly] = useState(false);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchListings = async () => {
    setLoading(true);
    try {
      if (user) {
        const res = await API.get(`/api/listings`);
        let data = res.data.listings || [];
        if (selectedSkill !== "All") data = data.filter((l) => l.skill_type === selectedSkill);
        if (customOnly) data = data.filter((l) => l.is_custom_order);
        setListings(data);
      } else {
        setListings([]);
      }
    } catch (e) {
      console.error(e);
      setListings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSkill, customOnly, user]);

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
                  <span className="text-xs bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full">{listing.skill_type}</span>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between">
                  <span className="text-xs text-gray-400">by {listing.user?.name}</span>
                  <span className="text-xs text-gray-400">{listing.location}</span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
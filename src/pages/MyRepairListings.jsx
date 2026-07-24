import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function MyRepairListings() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMyRepairListings();
  }, []);

  const fetchMyRepairListings = async () => {
    setLoading(true);
    try {
      const res = await API.get("/api/repair/my");
      setListings(res.data.listings || []);
    } catch (err) {
      console.error("Failed to fetch repair listings", err);
      setListings([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this repair listing?")) return;
    try {
      await API.delete(`/api/repair/${id}`);
      setListings(listings.filter((l) => l.id !== id));
    } catch (err) {
      console.error("Failed to delete", err);
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-gray-800">My Repair Listings</h2>
          <p className="text-gray-500 text-sm mt-1">
            Services you've registered for this Sunday's market
          </p>
        </div>
        <button
          onClick={() => navigate("/repair/create")}
          className="bg-green-700 text-white px-4 py-2 rounded-xl hover:bg-green-800 transition text-sm font-bold"
        >
          + Add Skill
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin" />
        </div>
      ) : listings.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center shadow-sm">
          <p className="text-4xl mb-4">🔧</p>
          <p className="text-gray-500 mb-4 text-sm">
            You haven't added any repair skills yet.
          </p>
          <button
            onClick={() => navigate("/repair/create")}
            className="bg-green-700 text-white px-6 py-2 rounded-xl hover:bg-green-800 transition text-sm font-bold"
          >
            Add your first repair skill
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {listings.map((listing) => (
            <div
              key={listing.id}
              className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-xl shrink-0">
                    🔧
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-sm">{listing.title}</h3>
                    <p className="text-xs text-gray-400 mt-0.5">{listing.description}</p>
                  </div>
                </div>
                {listing.slot_number && (
                  <span className="text-[10px] font-bold bg-blue-100 text-blue-700 px-2 py-1 rounded-full shrink-0">
                    Slot {listing.slot_number}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-1 mb-3">
                {listing.skills?.split(",").map((skill) => (
                  <span
                    key={skill}
                    className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-medium"
                  >
                    {skill.trim()}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <div className="text-sm font-extrabold text-green-700">
                  ₹{listing.price_range_min} – ₹{listing.price_range_max}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400">
                    {new Date(listing.market_date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                  <button
                    onClick={() => handleDelete(listing.id)}
                    className="text-xs px-3 py-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
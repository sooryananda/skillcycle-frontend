import { useState, useEffect } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import { Search, Wrench } from "lucide-react";
import { Heart } from "lucide-react";

const skillFilters = [
  "All", "Electronics", "Furniture", "Tailoring",
  "Plumbing", "Appliances", "Woodwork", "Painting", "Other"
];

export default function RepairMarketplace() {
  const navigate = useNavigate();
  const [selectedSkill, setSelectedSkill] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [interestedIds, setInterestedIds] = useState([]);

  useEffect(() => {
    fetchListings();
    fetchMyInterests();
  }, []);

  const fetchListings = async () => {
    setLoading(true);
    try {
      const res = await API.get("/api/repair");
      setListings(res.data.listings || []);
    } catch (e) {
      console.error(e);
      setListings([]);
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
        category: listing.skills?.split(",")[0]?.trim() || "Repair",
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

  const filtered = listings.filter((l) => {
    const matchesSkill =
      selectedSkill === "All" ||
      l.skills.toLowerCase().includes(selectedSkill.toLowerCase());
    const matchesSearch =
      searchQuery === "" ||
      l.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.skills.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSkill && matchesSearch;
  });

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-gray-800">Available Repair Services</h2>
          <p className="text-gray-500 text-sm mt-1">
            Repair persons available at this Sunday's market — Koramangala, Bangalore
          </p>
        </div>
        <button
          onClick={() => navigate("/repair/create")}
          className="bg-green-700 text-white px-4 py-2 rounded-xl hover:bg-green-800 transition text-sm font-bold shrink-0"
        >
          + Offer a Repair Service
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search by skill or title..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-white"
        />
      </div>

      {/* Skill filters */}
      <div className="flex flex-wrap gap-2">
        {skillFilters.map((skill) => (
          <button
            key={skill}
            onClick={() => setSelectedSkill(skill)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${
              selectedSkill === skill
                ? "bg-green-700 text-white"
                : "bg-white border border-gray-200 text-gray-600 hover:border-green-400"
            }`}
          >
            {skill}
          </button>
        ))}
      </div>

      {/* Listings */}
      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white border border-gray-100 rounded-2xl p-16 text-center shadow-sm">
          <p className="text-4xl mb-4">🔧</p>
          <p className="text-gray-500 text-sm mb-2">
            No repair services found for this Sunday.
          </p>
          <p className="text-gray-400 text-xs">
            Are you a repair person?{" "}
            <button
              onClick={() => navigate("/repair/create")}
              className="text-green-700 font-bold hover:underline"
            >
              Register your skills here
            </button>
          </p>
        </div>
      ) : (
        <>
          <p className="text-xs text-gray-400 font-medium">
            {filtered.length} repair {filtered.length === 1 ? "person" : "persons"} available this Sunday
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((listing) => (
              <div
                key={listing.id}
                className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-3 hover:shadow-md transition"
              >
                {/* Top row */}
                <div className="flex items-start justify-between">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                    <Wrench className="w-5 h-5 text-blue-600" />
                  </div>
                  {listing.slot_number && (
                    <span className="text-[10px] font-bold bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                      Slot {listing.slot_number}
                    </span>
                  )}
                </div>

                {/* Title and description */}
                <div>
                  <h3 className="font-bold text-gray-800 text-sm">{listing.title}</h3>
                  {listing.description && (
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                      {listing.description}
                    </p>
                  )}
                </div>

                {/* Skill tags */}
                <div className="flex flex-wrap gap-1">
                  {listing.skills?.split(",").map((skill) => (
                    <span
                      key={skill}
                      className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-medium"
                    >
                      {skill.trim()}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                  <span className="font-extrabold text-green-700 text-sm">
                    ₹{listing.price_range_min} – ₹{listing.price_range_max}
                  </span>
                  <span className="text-xs text-gray-400">
                    by {listing.user?.name}
                  </span>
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
        </>
      )}
    </div>
  );
}
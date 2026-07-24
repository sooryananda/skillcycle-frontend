import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function MyListings() {
  const [items, setItems] = useState([]);
  const [skills, setSkills] = useState([]);
  const [repairs, setRepairs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [itemsRes, skillsRes, repairsRes] = await Promise.all([
        API.get("/api/listings/my/listings").catch(() => ({ data: { listings: [] } })),
        API.get("/api/skills/my").catch(() => ({ data: { listings: [] } })),
        API.get("/api/repair/my").catch(() => ({ data: { listings: [] } })),
      ]);
      setItems(itemsRes.data.listings || []);
      setSkills(skillsRes.data.listings || []);
      setRepairs(repairsRes.data.listings || []);
    } catch (err) {
      console.error("Failed to fetch listings", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteItem = async (id) => {
    if (!window.confirm("Delete this listing?")) return;
    await API.delete(`/api/listings/${id}`);
    setItems(items.filter((l) => l.id !== id));
  };

  const handleDeleteSkill = async (id) => {
    if (!window.confirm("Delete this skill listing?")) return;
    await API.delete(`/api/skills/${id}`);
    setSkills(skills.filter((l) => l.id !== id));
  };

  const handleDeleteRepair = async (id) => {
    if (!window.confirm("Delete this repair listing?")) return;
    await API.delete(`/api/repair/${id}`);
    setRepairs(repairs.filter((l) => l.id !== id));
  };

  const totalCount = items.length + skills.length + repairs.length;

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-gray-800">My Listings</h2>
          <p className="text-gray-500 text-sm mt-1">
            All your listings for this Sunday's market
          </p>
        </div>
      </div>

      {loading ? (
        <p className="text-center text-gray-400 py-12">Loading...</p>
      ) : totalCount === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center shadow-sm">
          <p className="text-4xl mb-4">📦</p>
          <p className="text-gray-500 mb-4">You have no listings yet</p>
          <button
            onClick={() => navigate("/listings/create")}
            className="bg-green-700 text-white px-6 py-2 rounded-xl hover:bg-green-800 transition text-sm font-bold"
          >
            Create your first listing
          </button>
        </div>
      ) : (
        <div className="space-y-8">

          {/* Item Listings */}
          {items.length > 0 && (
            <div>
              <h3 className="text-sm font-extrabold text-gray-500 uppercase tracking-wider mb-3">
                🛍️ Item Listings ({items.length})
              </h3>
              <div className="space-y-3">
                {items.map((listing) => (
                  <ListingRow
                    key={listing.id}
                    listing={listing}
                    emoji="🛍️"
                    sub={`${listing.category} · ${listing.condition}`}
                    slotColor="bg-orange-100 text-orange-700"
                    onView={() => navigate(`/listings/${listing.id}`)}
                    onDelete={() => handleDeleteItem(listing.id)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Skill Listings */}
          {skills.length > 0 && (
            <div>
              <h3 className="text-sm font-extrabold text-gray-500 uppercase tracking-wider mb-3">
                🎨 Skill Listings ({skills.length})
              </h3>
              <div className="space-y-3">
                {skills.map((listing) => (
                  <ListingRow
                    key={listing.id}
                    listing={listing}
                    emoji="🎨"
                    sub={`${listing.skill_type}${listing.is_custom_order ? " · Accepts custom orders" : ""}`}
                    slotColor="bg-purple-100 text-purple-700"
                    onDelete={() => handleDeleteSkill(listing.id)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Repair Listings */}
          {repairs.length > 0 && (
            <div>
              <h3 className="text-sm font-extrabold text-gray-500 uppercase tracking-wider mb-3">
                🔧 Repair Listings ({repairs.length})
              </h3>
              <div className="space-y-3">
                {repairs.map((listing) => (
                  <ListingRow
                    key={listing.id}
                    listing={listing}
                    emoji="🔧"
                    sub={listing.skills}
                    price={`₹${listing.price_range_min} – ₹${listing.price_range_max}`}
                    slotColor="bg-blue-100 text-blue-700"
                    onDelete={() => handleDeleteRepair(listing.id)}
                  />
                ))}
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
}

function ListingRow({ listing, emoji, sub, price, slotColor, onView, onDelete }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-4 flex justify-between items-center shadow-sm">
      <div className="flex gap-4 items-center">
        <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-2xl shrink-0">
          {emoji}
        </div>
        <div>
          <h3 className="font-bold text-gray-800 text-sm">{listing.title}</h3>
          <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-green-700 font-extrabold text-sm">
              {price || `₹${listing.price}`}
            </span>
            {listing.slot_number && (
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${slotColor}`}>
                Slot {listing.slot_number}
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="flex gap-2">
        {onView && (
          <button
            onClick={onView}
            className="text-xs px-3 py-1.5 border border-gray-200 rounded-lg hover:border-green-400 transition font-medium"
          >
            View
          </button>
        )}
        <button
          onClick={onDelete}
          className="text-xs px-3 py-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition font-medium"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
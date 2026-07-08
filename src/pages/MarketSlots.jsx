import { useState, useEffect } from "react";
import API from "../api/axios";

// No mock slots — only session/server-driven slot data allowed

export default function MarketSlots() {
  const [filter, setFilter] = useState("All");

  const [slots, setSlots] = useState([]);
  useEffect(() => {
    const fetchSlots = async () => {
      try {
        const res = await API.get("/api/market-bookings");
        setSlots(res.data.bookings || []);
      } catch (err) {
        console.error("Failed to fetch market slots", err);
      }
    };
    fetchSlots();
  }, []);

  const filtered = filter === "All" ? slots : slots.filter((s) => s.role === filter);

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="max-w-4xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Sunday Market Slots</h2>
        <p className="text-gray-500 mb-2">
          See who has booked a stall for this Sunday
        </p>

        {/* Market Info Card */}
        <div className="bg-green-600 text-white rounded-2xl p-5 mb-6">
          <p className="text-sm opacity-80 mb-1">Next Market</p>
          <p className="text-2xl font-bold">Sunday, 6 July 2026</p>
          <p className="text-sm opacity-80 mt-1">Koramangala, Bangalore</p>
          <div className="flex gap-4 mt-3">
            <div className="rounded-lg px-3 py-2 text-center border border-white border-opacity-40">
              <p className="text-xl font-bold">{slots.length}</p>
              <p className="text-xs opacity-80">Total Slots</p>
            </div>
            <div className="rounded-lg px-3 py-2 text-center border border-white border-opacity-40">
              <p className="text-xl font-bold">
                {slots.filter((s) => s.role === "seller").length}
              </p>
              <p className="text-xs opacity-80">Sellers</p>
            </div>
            <div className="rounded-lg px-3 py-2 text-center border border-white border-opacity-40">
              <p className="text-xl font-bold">
                {slots.filter((s) => s.role === "repair_person").length}
              </p>
              <p className="text-xs opacity-80">Skill Creators</p>
            </div>
          </div>
        </div>

        {/* Filter */}
        <div className="flex gap-2 mb-6">
          {["All", "seller", "repair_person"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${filter === f
                ? "bg-green-600 text-white"
                : "bg-white border border-gray-300 text-gray-600 hover:border-green-400"
                }`}
            >
              {f === "All" ? "All" : f === "seller" ? "Sellers" : "Skill Creators"}
            </button>
          ))}
        </div>

        {/* Slots Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.length === 0 ? (
            <div className="col-span-full text-center text-gray-400 py-8">
              No market slots are available yet. Check back later or contact support for launch details.
            </div>
          ) : (
            filtered.map((slot) => (
              <div
                key={slot.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-4"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${slot.role === "seller" ? "bg-green-50" : "bg-blue-50"
                      }`}>
                      {slot.role === "seller" ? "🛍️" : "🔧"}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{slot.user.name}</p>
                      <p className="text-xs text-gray-400">
                        {slot.role === "seller" ? "Seller" : "Skill & Service Creator"}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-gray-700">
                      Slot {slot.slot_number}
                    </span>
                    <p className={`text-xs mt-0.5 ${slot.status === "confirmed" ? "text-green-500" : "text-yellow-500"
                      }`}>
                      {slot.status === "confirmed" ? "✓ Confirmed" : "⏳ Pending"}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-gray-500">{slot.description}</p>
              </div>
            ))
          )}
        </div>

        {slots.length === 0 && (
          <p className="text-center text-xs text-gray-300 mt-8">No slots to show for this session.</p>
        )}
      </div>
    </div>
  );
}
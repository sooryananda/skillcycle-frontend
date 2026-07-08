import { useState, useEffect } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Search,
  MapPin,
  Wrench,
  Sparkles,
  Home,
  Trash2,
  Tv,
  GraduationCap,
  Car,
  Utensils,
  Plus
} from "lucide-react";

// No mocked professionals: show only real/session-driven data

const popularServices = [
  { title: "Appliance Repair", minPrice: "199", bg: "bg-blue-50/50", icon: Tv, iconColor: "text-blue-600" },
  { title: "Cleaning Services", minPrice: "149", bg: "bg-amber-50/50", icon: Sparkles, iconColor: "text-amber-500" },
  { title: "Home Painting", minPrice: "299", bg: "bg-purple-50/50", icon: Wrench, iconColor: "text-purple-600" },
  { title: "Tutoring", minPrice: "199", bg: "bg-green-50/50", icon: GraduationCap, iconColor: "text-green-650" }
];

const categories = [
  { name: "All", icon: Plus },
  { name: "Home Repair", icon: Home },
  { name: "Cleaning", icon: Trash2 },
  { name: "Appliances", icon: Tv },
  { name: "Tutors", icon: GraduationCap },
  { name: "Drivers", icon: Car },
  { name: "Cooks", icon: Utensils },
  { name: "More", icon: Plus }
];

// Use backend listings when logged in; otherwise show no listings

export default function RepairMarketplace() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedSkill, setSelectedSkill] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchListings = async () => {
    try {
      if (user) {
        const res = await API.get('/api/listings');
        setListings(res.data.listings || []);
      } else {
        setListings([]);
      }
    } catch (e) {
      console.error(e);
      setListings([]);
    }
  };

  useEffect(() => {
    fetchListings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const filteredListings = listings.filter((l) => {
    const matchesCategory = selectedSkill === "All" ||
      l.skills.toLowerCase().includes(selectedSkill.toLowerCase()) ||
      (selectedSkill === "Home Repair" && l.skills.toLowerCase().includes("furniture")) ||
      (selectedSkill === "Appliances" && l.skills.toLowerCase().includes("electronics"));

    const matchesSearch = l.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.skills.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 antialiased text-[#1c2e24]">
      {/* Upper header */}
      <section className="bg-white border-b border-gray-150 py-10 px-6">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="space-y-1 text-center md:text-left">
            <h2 className="text-3xl font-extrabold text-slate-850">Services</h2>
            <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Find trusted professionals for your needs</p>
          </div>

          {/* Search Box + Geography dropdown */}
          <div className="flex flex-col md:flex-row gap-3 bg-white border border-gray-200 rounded-2xl p-2.5 shadow-sm">
            <div className="flex-1 relative flex items-center">
              <Search className="w-5 h-5 text-gray-450 left-3 absolute pointer-events-none" />
              <input
                type="text"
                placeholder="Search for services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent pl-10 pr-4 py-2.5 text-sm focus:outline-none"
              />
            </div>

            <div className="w-full md:w-56 border-t md:border-t-0 md:border-l border-gray-150 pt-2.5 md:pt-0 md:pl-3 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-green-600 shrink-0" />
              <select className="w-full bg-transparent text-sm font-bold text-slate-700 focus:outline-none appearance-none pr-6 cursor-pointer">
                <option>Pune, Maharashtra</option>
                <option>Mumbai, Maharashtra</option>
                <option>Bangalore, Karnataka</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Main area */}
      <main className="max-w-5xl mx-auto px-6 py-10 space-y-12">
        {/* Category Filters Icon Grid */}
        <div className="space-y-4">
          <h3 className="font-extrabold text-slate-800 text-sm tracking-wide uppercase">Service Categories</h3>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
            {categories.map((cat, i) => {
              const isActive = selectedSkill === cat.name ||
                (selectedSkill === "All" && cat.name === "All");
              return (
                <button
                  key={i}
                  onClick={() => setSelectedSkill(cat.name)}
                  className={`flex flex-col items-center gap-2 p-3 rounded-2xl border transition duration-150 cursor-pointer ${isActive
                    ? "bg-green-600 border-green-600 text-white shadow-md shadow-green-150"
                    : "bg-white border-slate-205 hover:bg-green-50/30 text-gray-600"
                    }`}
                >
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs shrink-0 ${isActive ? "bg-white/20 text-white" : "bg-slate-50 text-gray-500"
                    }`}>
                    <cat.icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold tracking-tight">{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Top Professionals */}
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <h3 className="font-extrabold text-slate-800 text-sm tracking-wide uppercase">Top Professionals Near You</h3>
            <button className="text-xs font-bold text-green-650 hover:underline">
              View All
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="col-span-full text-center text-gray-400 py-8">
              No professionals listed yet. Create a service listing to appear here.
            </div>
          </div>
        </div>

        {/* Popular Services Grid */}
        <div className="space-y-4">
          <h3 className="font-extrabold text-slate-800 text-sm tracking-wide uppercase">Popular Services</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {popularServices.map((srv, idx) => (
              <div
                key={idx}
                className={`p-5 rounded-2xl border border-slate-150/70 ${srv.bg} hover:shadow-xs transition duration-150 flex flex-col justify-between h-[120px]`}
              >
                <div className="flex justify-between items-start">
                  <span className={`w-8 h-8 rounded-lg bg-white shadow-xs flex items-center justify-center ${srv.iconColor}`}>
                    <srv.icon className="w-4 h-4" />
                  </span>
                </div>
                <div>
                  <h5 className="font-bold text-slate-800 text-xs">{srv.title}</h5>
                  <p className="text-[10px] text-green-600 font-bold mt-1">₹{srv.minPrice} Starting</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Listed Repair Requests (Dynamic listings from backend) */}
        <div className="space-y-4 bg-white border border-slate-205 rounded-3xl p-6 shadow-sm">
          <h3 className="font-extrabold text-slate-800 text-sm tracking-wide uppercase">Active Repair Requests</h3>
          {filteredListings.length === 0 ? (
            <p className="text-center text-xs text-gray-400 py-8">
              No matching listings found. Try adjusting filters.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {filteredListings.map((listing) => (
                <div
                  key={listing.id}
                  className="bg-slate-50 border border-slate-150 rounded-2xl p-4 flex flex-col justify-between h-[170px]"
                >
                  <div>
                    <h4 className="font-bold text-[#1c2e24] text-xs">{listing.title}</h4>
                    <p className="text-gray-400 text-[10px] mt-1 line-clamp-2">{listing.description}</p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-200/50">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="font-bold text-green-650">₹{listing.price_range_min} - ₹{listing.price_range_max}</span>
                      <span className="text-gray-400">📍 {listing.location}</span>
                    </div>
                    <div className="flex justify-between items-center text-[9px] text-gray-400 font-semibold uppercase">
                      <span>by {listing.user.name}</span>
                      <span>{new Date(listing.market_date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Become a Service Provider CTA banner */}
        <div className="bg-slate-900 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-6 shadow-md">
          {/* Subtle Decorative Circle */}
          <div className="absolute right-0 top-0 w-64 h-64 bg-green-500/5 rounded-full filter blur-xl transform translate-x-12 -translate-y-12"></div>

          <div className="space-y-2 z-10 text-center md:text-left">
            <h4 className="text-xl font-bold tracking-tight">Become a Service Provider</h4>
            <p className="text-gray-400 text-xs">
              Offer your repair, teaching, or cleaning services. Book a slot at this Sunday's physical market.
            </p>
          </div>
          <button
            onClick={() => navigate("/repair/create")}
            className="px-6 py-2.5 bg-green-600 text-white font-bold rounded-xl shadow-xs hover:bg-green-700 transition transform hover:-translate-y-0.5 z-10 text-xs whitespace-nowrap cursor-pointer"
          >
            Join Now
          </button>
        </div>
      </main>
    </div>
  );
}
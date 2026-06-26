import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const categories = ["All", "Furniture", "Electronics", "Clothing", "Books", "Handmade", "Other"];

export default function Marketplace() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const navigate = useNavigate();

  useEffect(() => {
    fetchListings();
  }, [selectedCategory]);

  const fetchListings = async () => {
    setLoading(true);
    try {
      const params = selectedCategory !== "All" ? `?category=${selectedCategory}` : "";
      const res = await API.get(`/api/listings${params}`);
      setListings(res.data.listings);
    } catch (err) {
      console.error("Failed to fetch listings");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-green-700">SkillCycle</h1>
        <button
          onClick={() => navigate("/dashboard")}
          className="text-sm text-gray-600 hover:text-green-600"
        >
          Dashboard
        </button>
      </nav>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Sunday Market</h2>
        <p className="text-gray-500 mb-6">Browse what's available this week</p>

        {/* Category Filter */}
        <div className="flex gap-2 flex-wrap mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                selectedCategory === cat
                  ? "bg-green-600 text-white"
                  : "bg-white border border-gray-300 text-gray-600 hover:border-green-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Listings Grid */}
        {loading ? (
          <p className="text-center text-gray-400 py-12">Loading listings...</p>
        ) : listings.length === 0 ? (
          <p className="text-center text-gray-400 py-12">
            No listings found. Be the first to list something!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {listings.map((listing) => (
              <div
                key={listing.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition"
              >
                {listing.image_url ? (
                  <img
                    src={listing.image_url}
                    alt={listing.title}
                    className="w-full h-40 object-cover rounded-lg mb-3"
                  />
                ) : (
                  <div className="w-full h-40 bg-green-50 rounded-lg mb-3 flex items-center justify-center text-4xl">
                    🛍️
                  </div>
                )}
                <h3 className="font-semibold text-gray-800">{listing.title}</h3>
                <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                  {listing.description}
                </p>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-green-600 font-bold">₹{listing.price}</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                    {listing.condition}
                  </span>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-gray-400">{listing.location}</span>
                  <span className="text-xs text-gray-400">
                    by {listing.user?.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
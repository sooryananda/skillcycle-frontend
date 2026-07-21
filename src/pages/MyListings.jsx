import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function MyListings() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchMyListings = async () => {
    setLoading(true);
    try {
      const res = await API.get("/api/listings/my/listings");
      setListings(res.data.listings || []);
    } catch (err) {
      console.error("Failed to fetch listings", err);
      setListings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyListings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this listing?")) return;
    try {
      await API.delete(`/api/listings/${id}`);
      setListings(listings.filter((l) => l.id !== id));
    } catch {
      console.error("Failed to delete");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">


      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">My Listings</h2>
            <p className="text-gray-500">Manage your marketplace listings</p>
          </div>
          <button
            onClick={() => navigate("/listings/create")}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition text-sm font-medium"
          >
            + New Listing
          </button>
        </div>

        {loading ? (
          <p className="text-center text-gray-400 py-12">Loading...</p>
        ) : listings.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-12 text-center">
            <p className="text-4xl mb-4">📦</p>
            <p className="text-gray-500 mb-4">You have no listings yet</p>
            <button
              onClick={() => navigate("/listings/create")}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
            >
              Create your first listing
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {listings.map((listing) => (
              <div
                key={listing.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex justify-between items-center"
              >
                <div className="flex gap-4 items-center">
                  <div className="w-16 h-16 bg-green-50 rounded-lg flex items-center justify-center text-2xl">
                    🛍️
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{listing.title}</h3>
                    <p className="text-sm text-gray-500">{listing.category} · {listing.condition}</p>
                    <p className="text-green-600 font-bold mt-1">₹{listing.price}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/listings/${listing.id}`)}
                    className="text-sm px-3 py-1.5 border border-gray-300 rounded-lg hover:border-green-400 transition"
                  >
                    View
                  </button>
                  <button
                    onClick={() => handleDelete(listing.id)}
                    className="text-sm px-3 py-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
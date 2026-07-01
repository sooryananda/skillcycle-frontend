import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function ListingDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchListing();
  }, [id]);

  const fetchListing = async () => {
    try {
      const res = await API.get(`/api/listings/${id}`);
      setListing(res.data.listing);
    } catch (err) {
      console.error("Failed to fetch listing");
    } finally {
      setLoading(false);
    }
  };

  const isOwner = user?.id === listing?.user_id;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-400">Listing not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow overflow-hidden">
          {listing.image_url ? (
            <img
              src={listing.image_url}
              alt={listing.title}
              className="w-full h-64 object-cover"
            />
          ) : (
            <div className="w-full h-64 bg-green-50 flex items-center justify-center text-6xl">
              🛍️
            </div>
          )}

          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">{listing.title}</h2>
                <p className="text-gray-500 text-sm mt-1">
                  {listing.category} · {listing.condition}
                </p>
              </div>
              <span className="text-2xl font-bold text-green-600">₹{listing.price}</span>
            </div>

            <p className="text-gray-600 mb-6">{listing.description}</p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-400 mb-1">Location</p>
                <p className="text-sm font-medium text-gray-700">{listing.location || "Not specified"}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-400 mb-1">Market Date</p>
                <p className="text-sm font-medium text-gray-700">
                  {listing.market_date
                    ? new Date(listing.market_date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })
                    : "Not specified"}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-400 mb-1">Seller</p>
                <p className="text-sm font-medium text-gray-700">{listing.user?.name}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-400 mb-1">Status</p>
                <p className={`text-sm font-medium ${listing.is_available ? "text-green-600" : "text-red-500"}`}>
                  {listing.is_available ? "Available" : "Sold"}
                </p>
              </div>
            </div>

            {isOwner ? (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-yellow-800 text-center">
                This is your listing
              </div>
            ) : (
              <button
                onClick={() => navigate("/marketplace")}
                className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition"
              >
                Contact Seller (coming soon)
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
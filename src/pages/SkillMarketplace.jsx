import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const mockSkillListings = [
  {
    id: 1,
    title: "Handmade Terracotta Jewellery",
    description: "Beautiful handcrafted terracotta earrings, necklaces and bangles. Custom orders welcome.",
    skill_type: "Pottery",
    price: 250,
    is_custom_order: true,
    image_url: "",
    location: "Bangalore",
    market_date: "2026-07-06",
    user: { name: "Anitha R" },
  },
  {
    id: 2,
    title: "Hand Painted Tote Bags",
    description: "Eco-friendly canvas tote bags with unique hand painted designs. No two bags are alike.",
    skill_type: "Painting",
    price: 350,
    is_custom_order: true,
    image_url: "",
    location: "Bangalore",
    market_date: "2026-07-06",
    user: { name: "Priya K" },
  },
  {
    id: 3,
    title: "Homemade Pickles & Jams",
    description: "Traditional homemade mango pickle, lemon pickle and seasonal fruit jams. Made fresh weekly.",
    skill_type: "Cooking",
    price: 150,
    is_custom_order: false,
    image_url: "",
    location: "Bangalore",
    market_date: "2026-07-06",
    user: { name: "Lakshmi D" },
  },
  {
    id: 4,
    title: "Crochet Bags & Accessories",
    description: "Handmade crochet bags, pouches, keychains and more. Custom sizes and colors available.",
    skill_type: "Crochet",
    price: 400,
    is_custom_order: true,
    image_url: "",
    location: "Bangalore",
    market_date: "2026-07-06",
    user: { name: "Divya M" },
  },
];

const skillFilters = ["All", "Pottery", "Painting", "Cooking", "Crochet", "Tailoring", "Other"];

export default function SkillMarketplace() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedSkill, setSelectedSkill] = useState("All");
  const [customOnly, setCustomOnly] = useState(false);

  const filtered = mockSkillListings
    .filter((l) => selectedSkill === "All" || l.skill_type === selectedSkill)
    .filter((l) => !customOnly || l.is_custom_order);

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="max-w-5xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Skills & Handmade Products
        </h2>
        <p className="text-gray-500 mb-6">
          Discover handmade products and skilled creators at this Sunday's market
        </p>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-4">
          {skillFilters.map((skill) => (
            <button
              key={skill}
              onClick={() => setSelectedSkill(skill)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                selectedSkill === skill
                  ? "bg-green-600 text-white"
                  : "bg-white border border-gray-300 text-gray-600 hover:border-green-400"
              }`}
            >
              {skill}
            </button>
          ))}
        </div>

        {/* Custom order toggle */}
        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => setCustomOnly(!customOnly)}
            className={`w-10 h-5 rounded-full transition-colors ${
              customOnly ? "bg-green-600" : "bg-gray-300"
            }`}
          >
            <div className={`w-4 h-4 bg-white rounded-full shadow transition-transform mx-0.5 ${
              customOnly ? "translate-x-5" : "translate-x-0"
            }`} />
          </button>
          <span className="text-sm text-gray-600">Custom orders only</span>
        </div>

        {/* Listings */}
        {filtered.length === 0 ? (
          <p className="text-center text-gray-400 py-12">
            No skill listings found.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((listing) => (
              <div
                key={listing.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition cursor-pointer"
                onClick={() =>
                  listing.is_custom_order
                    ? navigate("/orders/new", {
                        state: {
                          seller_name: listing.user.name,
                          skill_listing_id: listing.id,
                          skill_title: listing.title,
                        },
                      })
                    : null
                }
              >
                <div className="w-full h-36 bg-purple-50 rounded-lg flex items-center justify-center text-4xl mb-3">
                  🎨
                </div>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-semibold text-gray-800">{listing.title}</h3>
                  {listing.is_custom_order && (
                    <span className="text-xs bg-purple-100 text-purple-600 px-2 py-0.5 rounded-full ml-1 shrink-0">
                      Custom
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                  {listing.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-green-600 font-bold">₹{listing.price}</span>
                  <span className="text-xs bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full">
                    {listing.skill_type}
                  </span>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between">
                  <span className="text-xs text-gray-400">by {listing.user.name}</span>
                  <span className="text-xs text-gray-400">{listing.location}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="text-center text-xs text-gray-300 mt-8">
          Showing sample data — live listings coming soon
        </p>
      </div>
    </div>
  );
}
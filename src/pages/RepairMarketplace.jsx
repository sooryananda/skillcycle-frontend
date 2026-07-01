import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const mockRepairListings = [
  {
    id: 1,
    title: "Electronics Repair",
    description: "I fix phones, laptops, fans, mixers and all home appliances. 10 years experience.",
    skills: "Electronics, Home Appliances",
    price_range_min: 100,
    price_range_max: 800,
    location: "Bangalore",
    market_date: "2026-07-06",
    user: { name: "Ravi Kumar" },
  },
  {
    id: 2,
    title: "Furniture Repair & Polish",
    description: "Wooden furniture repair, polishing and restoration. Chairs, tables, shelves.",
    skills: "Furniture, Woodwork",
    price_range_min: 200,
    price_range_max: 1500,
    location: "Bangalore",
    market_date: "2026-07-06",
    user: { name: "Suresh M" },
  },
  {
    id: 3,
    title: "Clothing & Tailoring Repairs",
    description: "Stitching, alterations, zipper fixes, button replacements and more.",
    skills: "Tailoring, Clothing",
    price_range_min: 50,
    price_range_max: 300,
    location: "Bangalore",
    market_date: "2026-07-06",
    user: { name: "Meena S" },
  },
];

const skillFilters = ["All", "Electronics", "Furniture", "Tailoring", "Plumbing", "Other"];

export default function RepairMarketplace() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedSkill, setSelectedSkill] = useState("All");

  const filtered = selectedSkill === "All"
    ? mockRepairListings
    : mockRepairListings.filter((l) =>
        l.skills.toLowerCase().includes(selectedSkill.toLowerCase())
      );

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="max-w-5xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Repair Services</h2>
        <p className="text-gray-500 mb-6">
          Find skilled repair persons available at this Sunday's market
        </p>

        {/* Skill Filter */}
        <div className="flex gap-2 flex-wrap mb-6">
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

        {/* Listings */}
        {filtered.length === 0 ? (
          <p className="text-center text-gray-400 py-12">
            No repair services found for this category.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((listing) => (
              <div
                key={listing.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-2xl mb-3">
                  🔧
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">{listing.title}</h3>
                <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                  {listing.description}
                </p>

                <div className="flex flex-wrap gap-1 mb-3">
                  {listing.skills.split(",").map((skill) => (
                    <span
                      key={skill}
                      className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full"
                    >
                      {skill.trim()}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center text-sm">
                  <span className="text-green-600 font-bold">
                    ₹{listing.price_range_min} – ₹{listing.price_range_max}
                  </span>
                  <span className="text-gray-400 text-xs">{listing.location}</span>
                </div>

                <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-xs text-gray-400">by {listing.user.name}</span>
                  <span className="text-xs text-gray-400">
                    {new Date(listing.market_date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Note about mock data */}
        <p className="text-center text-xs text-gray-300 mt-8">
          Showing sample data — live listings coming soon
        </p>
      </div>
    </div>
  );
}
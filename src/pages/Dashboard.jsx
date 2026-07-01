import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const roleConfig = {
    browser: {
      emoji: "👀",
      label: "Browser",
      description: "Explore what's coming to this Sunday's market",
      actions: [
        { label: "Browse Marketplace", path: "/marketplace", primary: true },
        { label: "Browse Repair Services", path: "/repair", primary: false },
        { label: "Browse Skills & Handmade", path: "/skills", primary: false },
        { label: "View Market Slots", path: "/slots", primary: false },
        { label: "My Orders", path: "/my-orders", primary: false },
      ],
    },
  seller: {
      emoji: "🛍️",
      label: "Seller / Creator",
      description: "Manage your listings and prepare for Sunday",
      actions: [
        { label: "Create Market Listing", path: "/listings/create", primary: true },
        { label: "List My Skill / Handmade", path: "/skills/create", primary: false },
        { label: "Book a Market Slot", path: "/slots/book", primary: false },
        { label: "Browse Marketplace", path: "/marketplace", primary: false },
        { label: "My Listings", path: "/my-listings", primary: false },
      ],
    },
  repair_person: {
    emoji: "🔧",
    label: "Repair Person",
    description: "See what needs fixing and offer your services",
    actions: [
      { label: "List My Repair Service", path: "/repair/create", primary: true },
      { label: "Book a Market Slot", path: "/slots/book", primary: false },
      { label: "Browse Repair Marketplace", path: "/repair", primary: false },
      { label: "My Listings", path: "/my-listings", primary: false },
    ],
  },
};

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const config = roleConfig[user?.role] || roleConfig["browser"];


  return (
    <div className="min-h-screen bg-gray-50">
      

      <div className="max-w-4xl mx-auto mt-12 px-4">
        {/* Role Card */}
        <div className="bg-white rounded-2xl shadow p-8 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl">{config.emoji}</span>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                Welcome back, {user?.name}!
              </h2>
              <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium">
                {config.label}
              </span>
            </div>
          </div>
          <p className="text-gray-500">{config.description}</p>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {config.actions.map((action) => (
            <button
              key={action.path}
              onClick={() => navigate(action.path)}
              className={`p-4 rounded-xl font-semibold text-left transition ${
                action.primary
                  ? "bg-green-600 text-white hover:bg-green-700"
                  : "bg-white border border-gray-200 text-gray-700 hover:border-green-400"
              }`}
            >
              {action.label} {action.primary ? "→" : ""}
            </button>
          ))}
        </div>

        {/* Add secondary role */}
        {!user?.secondary_role && user?.role !== "browser" && (
          <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-800">
            Want to add another role to your profile?{" "}
            <button className="underline font-medium">Add role</button> (coming soon)
          </div>
        )}
      </div>
    </div>
  );
}
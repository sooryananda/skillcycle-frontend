import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const roleConfig = {
  browser: {
    emoji: "👀",
    label: "Browser",
    description: "Explore what's coming to this Sunday's market",
    actions: [
      { label: "Browse Marketplace", path: "/marketplace", primary: true },
    ],
  },
  seller: {
    emoji: "🛍️",
    label: "Seller / Creator",
    description: "Manage your listings and prepare for Sunday",
    actions: [
      { label: "Create New Listing", path: "/listings/create", primary: true },
      { label: "View Marketplace", path: "/marketplace", primary: false },
      { label: "My Listings", path: "/my-listings", primary: false },
    ],
  },
  repair_person: {
    emoji: "🔧",
    label: "Repair Person",
    description: "See what needs fixing and offer your services",
    actions: [
      { label: "Browse Repair Requests", path: "/marketplace", primary: true },
      { label: "My Listings", path: "/my-listings", primary: false },
    ],
  },
};

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const config = roleConfig[user?.role] || roleConfig["browser"];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-green-700">SkillCycle</h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-600 text-sm">Hello, {user?.name}</span>
          <button
            onClick={handleLogout}
            className="text-sm bg-red-100 text-red-600 px-4 py-1.5 rounded-lg hover:bg-red-200 transition"
          >
            Logout
          </button>
        </div>
      </nav>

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
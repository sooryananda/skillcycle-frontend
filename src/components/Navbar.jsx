import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

const navLinks = {
  browser: [
    { label: "Marketplace", path: "/marketplace" },
    { label: "Repair Services", path: "/repair" },
    { label: "Skills & Handmade", path: "/skills" },
    { label: "Market Slots", path: "/slots" },
    { label: "My Orders", path: "/my-orders" },
  ],
  seller: [
    { label: "Marketplace", path: "/marketplace" },
    { label: "Skills & Handmade", path: "/skills" },
    { label: "Market Slots", path: "/slots" },
    { label: "My Listings", path: "/my-listings" },
    { label: "My Orders", path: "/my-orders" },
  ],
  repair_person: [
    { label: "Repair Services", path: "/repair" },
    { label: "Market Slots", path: "/slots" },
    { label: "My Listings", path: "/my-listings" },
  ],
};

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = navLinks[user?.role] || navLinks["browser"];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <button
          onClick={() => navigate("/dashboard")}
          className="text-xl font-bold text-green-700"
        >
          SkillCycle
        </button>

        {/* Desktop links */}
        {user && (
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <button
                key={link.path}
                onClick={() => navigate(link.path)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                  location.pathname === link.path
                    ? "bg-green-50 text-green-700"
                    : "text-gray-600 hover:text-green-600 hover:bg-gray-50"
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        )}

        {/* Right side */}
        {user ? (
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/profile")}
              className="hidden md:flex items-center gap-2 text-sm text-gray-600 hover:text-green-600"
            >
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-bold text-sm">
                {user.name?.charAt(0).toUpperCase()}
              </div>
            </button>
            <button
              onClick={handleLogout}
              className="text-sm bg-red-50 text-red-500 px-3 py-1.5 rounded-lg hover:bg-red-100 transition"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={() => navigate("/login")}
              className="text-sm text-gray-600 hover:text-green-600 px-3 py-1.5"
            >
              Login
            </button>
            <button
              onClick={() => navigate("/register")}
              className="text-sm bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700"
            >
              Register
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
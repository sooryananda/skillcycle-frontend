import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import {
  Leaf,
  Plus,
  ShoppingCart,
  Home,
  Grid,
  MessageSquare,
  User,
  LogOut,
  Menu,
  X
} from "lucide-react";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, activeRole, switchActiveRole } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Marketplace", path: "/marketplace" },
    { label: "Services", path: "/repair" },
    { label: "Discover", path: "/discover" },
    { label: "Skill Assessment", path: "/skill-assessment" },
    { label: "Dashboard", path: "/dashboard" }
  ];

  // Mobile bottom navigation tabs
  const mobileTabs = [
    { label: "Home", icon: Home, path: "/" },
    { label: "Categories", icon: Grid, path: "/marketplace" },
    { label: "Post", icon: Plus, path: "/listings/create" },
    { label: "Messages", icon: MessageSquare, path: "/dashboard" },
    { label: "Profile", icon: User, path: "/profile" }
  ];

  const rolesOwned = user ? [user.role, ...(user.secondary_role ? [user.secondary_role] : [])] : [];

  return (
    <>
      {/* Top Navbar */}
      <nav className="bg-white border-b border-gray-150 sticky top-0 z-40 select-none">
        <div className="max-w-6xl mx-auto px-6 h-16 flex justify-between items-center">
          {/* Logo Mark */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-green-700 font-black tracking-tight text-xl cursor-pointer"
          >
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center text-white">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <span>SkillCycle</span>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition duration-150 cursor-pointer ${isActive
                    ? "bg-green-50 text-green-700 font-extrabold"
                    : "text-slate-500 hover:text-green-650 hover:bg-slate-50"
                    }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Right Action panel */}
          <div className="flex items-center gap-3">
            {/* Cart Icon (Desktop) */}
            <button
              onClick={() => navigate("/marketplace")}
              className="w-9 h-9 rounded-xl hover:bg-slate-50 flex items-center justify-center text-slate-500 border border-transparent hover:border-slate-200 transition cursor-pointer"
            >
              <ShoppingCart className="w-4.5 h-4.5" />
            </button>

            {user ? (
              <>
                {/* Active Mode pill/switcher (Desktop) */}
                {rolesOwned.length > 1 ? (
                  <div className="hidden md:flex items-center bg-slate-50 border border-slate-200 rounded-xl px-2 py-1 gap-1">
                    <span className="text-[10px] uppercase font-bold text-gray-400 px-1">Mode:</span>
                    <select
                      value={activeRole || ""}
                      onChange={(e) => switchActiveRole(e.target.value)}
                      className="bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold py-1 px-2 rounded-lg border-0 focus:ring-1 focus:ring-green-400 cursor-pointer"
                    >
                      {rolesOwned.map((r) => (
                        <option key={r} value={r}>
                          {r === "browser" ? "👀 Browser" : r === "seller" ? "🛍️ Seller" : "🔧 Skill Creator"}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-semibold text-slate-600">
                    <span>{activeRole === "browser" ? "👀 Browser" : activeRole === "seller" ? "🛍️ Seller" : "🔧 Skill Creator"}</span>
                  </div>
                )}

                {/* Post Pill Button (Desktop) */}
                <button
                  onClick={() => navigate("/listings/create")}
                  className="hidden md:flex items-center gap-1.5 px-4 py-2 bg-green-600 hover:bg-green-705 text-white font-bold rounded-xl text-xs shadow-xs hover:shadow-sm transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Post an Item / Service
                </button>

                {/* Profile Bubble (Desktop) */}
                <button
                  onClick={() => navigate("/profile")}
                  className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-green-105 border border-green-200 text-green-700 text-xs font-bold cursor-pointer uppercase hover:scale-105 transition"
                >
                  {user.name?.charAt(0)}
                </button>

                {/* Logout Button (Desktop) */}
                <button
                  onClick={handleLogout}
                  className="hidden md:flex items-center gap-1.5 text-xs text-red-500 font-bold bg-red-50/50 hover:bg-red-50 hover:text-red-655 px-3 py-1.5 rounded-xl transition cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Logout
                </button>
              </>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={() => navigate("/login")}
                  className="text-xs font-bold text-slate-500 hover:text-slate-800 px-3 py-1.5 cursor-pointer"
                >
                  Login
                </button>
                <button
                  onClick={() => navigate("/register")}
                  className="text-xs font-bold bg-green-600 text-white px-4 py-1.5 rounded-xl hover:bg-green-700 hover:shadow-xs transition cursor-pointer"
                >
                  Register
                </button>
              </div>
            )}

            {/* Mobile Hamburger menu (only if logout needed on mobile) */}
            {user && (
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden w-8 h-8 flex items-center justify-center text-slate-500 hover:bg-slate-100 rounded-lg cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            )}
          </div>
        </div>

        {/* Mobile menu dropdown header (Logout trigger) */}
        {user && mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-150 p-4 space-y-3 animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-bold text-xs uppercase">
                {user.name?.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-xs text-slate-800">{user.name}</p>
                <p className="text-[10px] text-gray-400 font-semibold">{user.email}</p>
              </div>
            </div>

            {/* Mobile Active Mode Switcher */}
            <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl space-y-2">
              <p className="text-[10px] font-bold text-gray-450 uppercase">Current Account Mode</p>
              {rolesOwned.length > 1 ? (
                <div className="grid grid-cols-2 gap-2">
                  {rolesOwned.map((r) => (
                    <button
                      key={r}
                      onClick={() => switchActiveRole(r)}
                      className={`py-2 px-3 rounded-lg text-xs font-bold transition text-center ${activeRole === r
                        ? "bg-green-600 text-white shadow-sm"
                        : "bg-white border border-slate-200 text-slate-600"
                        }`}
                    >
                      {r === "browser" ? "Browser" : r === "seller" ? "Seller" : "Skill Creator"}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-xs font-bold text-slate-700">
                  {activeRole === "browser" ? "👀 Browser Mode" : activeRole === "seller" ? "🛍️ Seller Mode" : "🔧 Skill Creator Mode"}
                </p>
              )}
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigate("/skill-assessment");
              }}
              className="w-full flex items-center justify-center gap-2 py-2 bg-green-50 text-green-700 font-bold rounded-xl text-xs hover:bg-green-100 transition cursor-pointer"
            >
              Skill Assessment
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleLogout();
              }}
              className="w-full flex items-center justify-center gap-2 py-2 bg-red-50 text-red-500 font-bold rounded-xl text-xs hover:bg-red-100 transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        )}
      </nav>

      {/* Mobile Pinned Bottom Navigation Bar */}
      {user && (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-150 z-40 py-2 flex justify-around items-center px-4 shadow-[0_-3px_15px_rgba(0,0,0,0.06)] select-none">
          {mobileTabs.map((tab) => {
            const isActive = location.pathname === tab.path ||
              (tab.label === "Home" && location.pathname === "/dashboard") ||
              (tab.label === "Categories" && location.pathname.startsWith("/listings"));

            return (
              <button
                key={tab.label}
                onClick={() => navigate(tab.path)}
                className={`flex flex-col items-center gap-1 text-center cursor-pointer ${isActive ? "text-green-600" : "text-gray-400 hover:text-slate-658"
                  }`}
              >
                <div className={`p-1 rounded-full transition ${isActive ? "bg-green-50" : ""}`}>
                  <tab.icon className="w-4.5 h-4.5" />
                </div>
                <span className="text-[9px] font-bold tracking-tight">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </>
  );
}
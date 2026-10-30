import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { Leaf, User, LogOut, Menu, X } from "lucide-react";

export default function Navbar({ onMenuToggle, menuOpen }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Pages where navbar shows login/register instead of profile/logout
  const publicPages = ["/", "/login", "/register"];
  const location = useLocation();
  const isPublic = publicPages.includes(location.pathname);

  return (
    <nav className="bg-white border-gray-150 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50 h-14 flex items-center px-4 justify-between shadow-sm">
      
      {/* Left — hamburger (mobile, only when logged in) + Logo */}
      <div className="flex items-center gap-3">
        {user && !isPublic && (
          <button
            onClick={onMenuToggle}
            className="md:hidden w-8 h-8 flex items-center justify-center text-slate-400 hover:bg-white/5 hover:text-green-100 rounded-lg transition-transform duration-200 hover:scale-105"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        )}
        <button
          onClick={() => navigate(user ? "/dashboard" : "/")}
          className="flex items-center gap-2 transition-transform duration-200 hover:scale-[1.02]"
        >
          <div className="w-7 h-7 bg-linear-to-br from-green-400 to-green-700 rounded-lg flex items-center justify-center shadow-[0_0_18px_rgba(181,255,208,0.16)]">
            <Leaf className="w-4 h-4 text-[#f7fffa]" />
          </div>
          <span className="text-green-800 font-black text-lg tracking-tight">
            SkillCycle
          </span>
        </button>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {isPublic || !user ? (
          // Public nav — login and register
          <>
            <button
              onClick={() => navigate("/login")}
              className="text-sm font-semibold text-green-900 hover:text-green-600 px-3 py-1.5 transition-colors"
            >
              Login
            </button>
            <button
              onClick={() => navigate("/register")}
              className="text-sm font-bold bg-linear-to-r from-green-400 to-green-600 text-[#f7fffa] px-4 py-1.5 rounded-xl hover:brightness-110 transition-transform duration-200 hover:scale-[1.02]"
            >
              Register
            </button>
          </>
        ) : (
          // Logged in nav — profile + logout only
          <>
            <button
              onClick={() => navigate("/profile")}
              className="flex items-center gap-2 text-sm text-slate-300 hover:text-green-100 px-2 py-1.5 rounded-lg hover:bg-white/5 transition-colors duration-200"
            >
              <div className="w-7 h-7 bg-green-100 rounded-full flex items-center justify-center text-green-900 font-bold text-xs uppercase shadow-[0_0_14px_rgba(181,255,208,0.12)]">
                {user.name?.charAt(0)}
              </div>
              <span className="hidden sm:block font-medium">{user.name}</span>
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-sm font-semibold text-rose-300 hover:bg-rose-500/10 px-3 py-1.5 rounded-xl transition-colors duration-200"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:block">Logout</span>
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
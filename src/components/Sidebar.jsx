import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  LayoutDashboard,
  ShoppingBag,
  Wrench,
  Sparkles,
  Compass,
  HelpCircle,
  PlusCircle,
  ClipboardList,
  Hammer,
  List,
  BarChart2,
} from "lucide-react";

import { Search } from "lucide-react";

const browserLinks = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { label: "Semantic Search", icon: Search, path: "/search" },
  { label: "Market Intelligence", icon: BarChart2, path: "/demand" },
  { label: "Marketplace", icon: ShoppingBag, path: "/marketplace" },
  { label: "Available Repair", icon: Wrench, path: "/repair" },
  { label: "Skilled People", icon: Sparkles, path: "/skills" },
  { label: "Discover", icon: Compass, path: "/discover" },
  { label: "Help & Support", icon: HelpCircle, path: "/help" },
];

const sellerLinks = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { label: "Market Intelligence", icon: BarChart2, path: "/demand" },
  { label: "Add a Listing", icon: PlusCircle, path: "/listings/create" },
  { label: "My Listings", icon: ClipboardList, path: "/my-listings" },
  { label: "Help & Support", icon: HelpCircle, path: "/help" },
];

const repairLinks = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { label: "Market Intelligence", icon: BarChart2, path: "/demand" },
  { label: "Add Repair Skill", icon: Hammer, path: "/repair/create" },
  { label: "My Repair Listings", icon: List, path: "/my-repair-listings" },
  { label: "Help & Support", icon: HelpCircle, path: "/help" },
];

function getLinks(role) {
  if (role === "seller") return sellerLinks;
  if (role === "repair_person") return repairLinks;
  return browserLinks;
}

export default function Sidebar({ mobileOpen, onClose }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const links = getLinks(user?.role);

  const handleNav = (path) => {
    navigate(path);
    if (onClose) onClose();
  };

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/45 backdrop-blur-sm z-30"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`
          fixed top-14 left-0 h-[calc(100vh-56px)] w-56 bg-green-950 backdrop-blur-xl border-r border-white/10
          z-40 flex flex-col transition-transform duration-200 shadow-[inset_-1px_0_0_rgba(181,255,208,0.04)]
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:static md:h-auto md:z-auto
        `}
      >
        {/* Role badge */}
        <div className="px-4 py-4 border-b border-white/10">
          <div className="bg-linear-to-br from-green-950/70 to-slate-950/90 border border-green-400/10 rounded-xl px-3 py-2 text-center shadow-[0_0_18px_rgba(181,255,208,0.05)]">
            <p className="text-[10px] text-green-200 font-bold uppercase tracking-wider">
              Signed in as
            </p>
            <p className="text-sm font-extrabold text-green-50 mt-0.5">
              {user?.role === "repair_person"
                ? "Repair Person"
                : user?.role === "seller"
                ? "Seller"
                : "Browser"}
            </p>
          </div>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <button
                key={link.path}
                onClick={() => handleNav(link.path)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition text-left ${
                  isActive
                    ? "bg-linear-to-r from-green-500 to-green-700 text-white shadow-sm"
                    : "text-slate-300 hover:bg-white/5 hover:text-green-100"
                }`}
              >
                <link.icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? "text-white" : "text-slate-500"
                  }`}
                />
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Bottom — Sunday market info */}
        <div className="px-4 py-4 border-t border-white/10">
          <div className="bg-linear-to-br from-green-500 to-green-800 rounded-xl p-3 text-white text-center shadow-[0_0_18px_rgba(181,255,208,0.07)]">
            <p className="text-[10px] font-bold uppercase tracking-wider opacity-80">
              Next Market
            </p>
            <p className="text-sm font-extrabold mt-0.5">Sunday Market</p>
            <p className="text-[10px] opacity-70 mt-0.5">
              Koramangala, Bangalore
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
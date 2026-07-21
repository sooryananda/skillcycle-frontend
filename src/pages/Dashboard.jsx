import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import API from "../api/axios";
import {
  LayoutDashboard,
  ShoppingBag,
  Wrench,
  FolderHeart,
  Calendar,
  MessageSquare,
  Star,
  Compass,
  Heart,
  Wallet,
  Bell,
  Settings,
  HelpCircle,
  LogOut,
  UserCheck
} from "lucide-react";

export default function Dashboard() {
  const { user, logout, activeRole, switchActiveRole } = useAuth();
  const navigate = useNavigate();
  const rolesOwned = user ? [user.role, ...(user.secondary_role ? [user.secondary_role] : [])] : [];

  const sidebarLinks = [
    { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard", active: true },
    { label: "Marketplace", icon: ShoppingBag, path: "/marketplace" },
    { label: "Services", icon: Wrench, path: "/repair" },
    { label: "My Listings", icon: FolderHeart, path: "/my-listings" },
    { label: "Bookings", icon: Calendar, path: "/slots" },
    { label: "Messages", icon: MessageSquare, path: "/dashboard" },
    { label: "Reviews", icon: Star, path: "/dashboard" },
    { label: "Assessments", icon: Compass, path: "/discover" },
    { label: "Saved", icon: Heart, path: "/dashboard" },
    { label: "Wallet", icon: Wallet, path: "/dashboard" },
    { label: "Notifications", icon: Bell, path: "/dashboard" },
    { label: "Settings", icon: Settings, path: "/profile" },
    { label: "Help & Support", icon: HelpCircle, path: "/dashboard" },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleSidebarClick = (link) => {
    if (link.path) navigate(link.path);
  };

  const [recentActivities, setRecentActivities] = useState([]);
  const [recommendedItems, setRecommendedItems] = useState([]);
  const [overview, setOverview] = useState({
    total_listings: 0,
    my_listings: 0,
    my_orders: 0,
    active_slots: 0,
  });

  useEffect(() => {
    const loadActivity = async () => {
      try {
        let overview = { total_listings: 0, my_listings: 0, my_orders: 0, active_slots: 0 };
        let activities = [];

        if (user) {
          try {
            const overviewRes = await API.get('/api/dashboard/overview');
            overview = overviewRes.data.overview || overview;
            activities = overviewRes.data.recent_activities || [];
          } catch (err) {
            console.error('Failed to load dashboard data', err);
          }
        }

        const mappedActivities = activities.map((activity) => {
          const meta = activity.metadata || {};
          let title = activity.action.replace(/_/g, ' ');
          if (activity.action === 'listing_created') {
            title = `Created listing ${meta.title || ''}`;
          } else if (activity.action === 'order_created') {
            title = `Placed order for ₹${meta.price || '0'}`;
          } else if (activity.action === 'slot_booked') {
            title = `Booked market slot (${meta.role || 'seller'})`;
          }
          return {
            id: activity.id,
            title,
            price: meta.price ? `₹${meta.price}` : '',
            status: activity.action === 'order_created' ? 'Completed' : 'Active',
            date: activity.created_at ? new Date(activity.created_at).toLocaleDateString() : 'Recent',
            type: 'item',
          };
        });

        setRecentActivities(mappedActivities);
        setRecommendedItems([]);
        setOverview(overview);
      } catch (e) {
        console.error('Dashboard load error', e);
        setRecentActivities([]);
        setRecommendedItems([]);
        setOverview({ total_listings: 0, my_listings: 0, my_orders: 0, active_slots: 0 });
      }
    };

    loadActivity();
  }, [user]);

  return (
    <div className="min-h-screen bg-slate-50 flex antialiased text-[#1c2e24]">
      {/* Off-canvas sidebar for desktop */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-slate-200 flex-col justify-between shrink-0 p-5 sticky top-[62px] h-[calc(100vh-62px)] select-none">
        <div className="space-y-6">
          <div className="space-y-1">
            {sidebarLinks.map((link, index) => (
              <button
                key={index}
                onClick={() => handleSidebarClick(link)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition duration-150 cursor-pointer ${link.active
                  ? "bg-green-50 text-green-700"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                  }`}
              >
                <div className="flex items-center gap-2.5">
                  <link.icon className={`w-4 h-4 ${link.active ? "text-green-600" : "text-slate-450"}`} />
                  <span>{link.label}</span>
                </div>
                {link.badge && (
                  <span className="bg-red-105 text-red-650 px-1.5 py-0.5 rounded-md font-bold text-[9px] uppercase tracking-wide">
                    {link.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 text-xs font-bold text-red-500 hover:bg-red-50 rounded-xl transition duration-150 cursor-pointer"
        >
          <LogOut className="w-4 h-4 text-red-400" />
          <span>Logout</span>
        </button>
      </aside>

      {/* Main content grid */}
      <main className="flex-1 p-6 md:p-8 lg:p-10 max-w-5xl mx-auto space-y-8 overflow-y-auto">
        {/* Profile completion header banner */}
        <div className="bg-white border border-slate-250/70 p-6 rounded-2xl shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-2xl text-green-700 shrink-0">
              👋
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-850">
                Good Morning, {user?.name || "Rohit"} ☀️
              </h2>
              <p className="text-gray-400 text-xs mt-0.5 font-medium">Let's make today productive and sustainable!</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {rolesOwned.length > 1 && (
              <div className="flex bg-slate-100 border border-slate-205 p-1 rounded-xl mr-2 select-none">
                {rolesOwned.map((r) => (
                  <button
                    key={r}
                    onClick={() => switchActiveRole(r)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${activeRole === r
                      ? "bg-white text-green-700 shadow-xs"
                      : "text-slate-500 hover:text-slate-800"
                      }`}
                  >
                    {r === "browser" ? "Browser" : r === "seller" ? "Seller" : "Skill & Service Creator"}
                  </button>
                ))}
              </div>
            )}
            <div className="flex items-center gap-2.5 bg-green-50/50 border border-green-100 rounded-full px-3 py-1 text-xs text-green-700 font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-green-600 animate-ping"></span>
              Mode: {activeRole === 'browser' ? 'Browser' : activeRole === 'seller' ? 'Seller' : 'Skill & Service Creator'}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "My Listings", count: String(overview.my_listings || 0), sub: "Active Listings", color: "text-orange-600", bg: "bg-orange-50/50", border: "border-orange-100", viewLink: "/my-listings" },
            { label: "My Bookings", count: String(overview.active_slots || 0), sub: "Upcoming Bookings", color: "text-blue-600", bg: "bg-blue-50/50", border: "border-blue-100", viewLink: "/slots" },
            { label: "Wallet Balance", count: `₹${(overview.wallet_balance || 0).toLocaleString()}`, sub: "Available Balance", color: "text-green-600", bg: "bg-green-50/50", border: "border-green-100", withdraw: true },
            { label: "Trust Score", count: overview.trust_score && overview.trust_score !== "0.0" ? `${overview.trust_score}/5` : "N/A", sub: overview.trust_score_sub || "No ratings yet", color: "text-purple-600", bg: "bg-purple-50/50", border: "border-purple-100", detailsLink: "/profile" },
          ].map((stat, i) => (
            <div
              key={i}
              className={`p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex flex-col justify-between h-[130px]`}
            >
              <div>
                <p className="text-gray-450 text-[10px] font-bold uppercase tracking-wider">{stat.label}</p>
                <p className={`text-2xl font-black ${stat.color} mt-1`}>{stat.count}</p>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-[10px] text-gray-400 font-bold uppercase">{stat.sub}</span>
                {stat.withdraw ? (
                  <button className="text-[10px] font-bold text-green-700 bg-green-100 hover:bg-green-150 px-2.5 py-0.5 rounded-full transition cursor-pointer">
                    Withdraw
                  </button>
                ) : (
                  <button
                    onClick={() => { if (stat.viewLink) navigate(stat.viewLink); if (stat.detailsLink) navigate(stat.detailsLink); }}
                    className="text-[10px] font-bold text-gray-400 hover:text-green-600 hover:underline transition flex items-center cursor-pointer"
                  >
                    View All
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Dual Panel Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left panel - Recent Activity */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <h3 className="font-extrabold text-slate-800 text-sm">Recent Activity</h3>
              <button onClick={() => navigate("/my-listings")} className="text-xs font-bold text-green-650 hover:underline">
                View All
              </button>
            </div>

            <div className="divide-y divide-gray-50 space-y-3">
              {recentActivities.length === 0 ? (
                <div className="text-center text-gray-400 py-6 text-xs font-medium">
                  No recent activity recorded yet.
                </div>
              ) : (
                recentActivities.map((act) => (
                  <div key={act.id} className="flex items-center justify-between pt-3 first:pt-0">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center text-lg shrink-0">
                        {act.type === "item" ? "🛍️" : act.type === "service" ? "💼" : "🔧"}
                      </div>
                      <div>
                        <p className="font-bold text-[#1c2e24] text-xs">{act.title}</p>
                        <p className="text-[10px] text-gray-400 font-semibold">{act.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-extrabold text-xs text-slate-800">{act.price}</p>
                      <span className={`inline-block text-[9px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full mt-0.5 ${act.status === "Active"
                        ? "bg-orange-50 text-orange-600 border border-orange-100"
                        : act.status === "Completed"
                          ? "bg-green-50 text-green-600 border border-green-100"
                          : "bg-blue-50 text-blue-600 border border-blue-100"
                        }`}>
                        {act.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right panel - Recommended for you */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <h3 className="font-extrabold text-slate-800 text-sm">Recommended for You</h3>
              <button onClick={() => navigate("/marketplace")} className="text-xs font-bold text-green-650 hover:underline">
                View All
              </button>
            </div>

            <div className="w-full">
              {recommendedItems.length === 0 ? (
                <div className="flex items-center justify-center min-h-[135px] border border-dashed border-gray-250 rounded-xl p-4 bg-slate-50/50 text-center text-gray-400 text-xs font-semibold">
                  We'll customize recommendations based on your activity.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {recommendedItems.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => navigate("/marketplace")}
                      className="border border-slate-150/60 rounded-xl p-3 bg-slate-50/50 hover:border-green-300 transition cursor-pointer flex flex-col justify-between h-[135px]"
                    >
                      <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-xs text-base shrink-0 mb-2">
                        {item.image}
                      </div>
                      <div className="space-y-0.5">
                        <p className="font-bold text-slate-800 text-[11px] truncate">{item.title}</p>
                        <p className="font-extrabold text-green-600 text-[11px]">{item.price}</p>
                      </div>
                      <div className="flex justify-between items-center pt-2 text-[9px] text-gray-400 font-semibold uppercase tracking-wider">
                        <span>📍 {item.location}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Complete Profile Progress banner */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex-grow space-y-2">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-green-600" />
                <span className="font-extrabold text-xs text-slate-800">Complete Your Profile</span>
              </div>
              <span className="text-xs font-black text-green-700 bg-green-50 px-2 py-0.5 rounded">75% Complete</span>
            </div>
            <p className="text-slate-400 text-xs leading-normal">
              Uploading a valid phone number, ID badges, and service capabilities increases search visibility, listing prominence, and trust ratings.
            </p>
            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
              <div className="h-full bg-green-600 rounded-full" style={{ width: "75%" }}></div>
            </div>
          </div>
          <button
            onClick={() => navigate("/profile")}
            className="w-full md:w-auto px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl text-center text-xs transition whitespace-nowrap cursor-pointer shadow-md shadow-green-150"
          >
            Complete Now
          </button>
        </div>
      </main>
    </div>
  );
}
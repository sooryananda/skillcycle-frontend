import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";
import {
  ShoppingBag,
  Wrench,
  Sparkles,
  Calendar,
  MapPin,
  PlusCircle,
  ClipboardList,
  ArrowRight,
  Package,
  Hammer,
  Users,
  TrendingUp,
  BarChart2,
} from "lucide-react";

// ─────────────────────────────────────────
// SHARED COMPONENTS
// ─────────────────────────────────────────

function StatCard({ icon, label, value, sub, color }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm flex flex-col justify-between h-32">
      <div className="flex justify-between items-start">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${color}`}>
          {icon}
        </div>
      </div>
      <div>
        <p className="text-2xl font-black text-gray-800">{value}</p>
        <p className="text-xs font-semibold text-gray-500 mt-0.5">{label}</p>
        {sub && <p className="text-[10px] text-gray-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

function SundayMarketCard({ totalListings, repairCount, skillCount }) {
  const getNextSunday = () => {
    const now = new Date();
    const day = now.getDay();
    const daysUntilSunday = day === 0 ? 7 : 7 - day;
    const next = new Date(now);
    next.setDate(now.getDate() + daysUntilSunday);
    return next.toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="bg-green-700 text-white rounded-2xl p-5 shadow-sm">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">
            Next Market
          </p>
          <p className="text-lg font-black mt-0.5">{getNextSunday()}</p>
          <div className="flex items-center gap-1.5 mt-1 text-green-200 text-xs">
            <MapPin className="w-3.5 h-3.5" />
            Koramangala, Bangalore
          </div>
        </div>
        <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center">
          <Calendar className="w-5 h-5 text-white" />
        </div>
      </div>

      {/* Live counts */}
      <div className="grid grid-cols-3 gap-2 mt-4">
        <div className="bg-white/10 rounded-xl p-2 text-center">
          <p className="text-lg font-black">{totalListings ?? "—"}</p>
          <p className="text-[10px] opacity-70">Items</p>
        </div>
        <div className="bg-white/10 rounded-xl p-2 text-center">
          <p className="text-lg font-black">{repairCount ?? "—"}</p>
          <p className="text-[10px] opacity-70">Repair</p>
        </div>
        <div className="bg-white/10 rounded-xl p-2 text-center">
          <p className="text-lg font-black">{skillCount ?? "—"}</p>
          <p className="text-[10px] opacity-70">Skills</p>
        </div>
      </div>
    </div>
  );
}

function QuickAction({ icon, label, desc, onClick, primary }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 rounded-2xl border transition flex items-center gap-4 ${
        primary
          ? "bg-green-700 border-green-700 text-white hover:bg-green-800"
          : "bg-white border-gray-200 text-gray-700 hover:border-green-400 hover:bg-green-50"
      }`}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
        primary ? "bg-white/20" : "bg-green-50"
      }`}>
        {icon}
      </div>
      <div className="flex-1">
        <p className={`font-bold text-sm ${primary ? "text-white" : "text-gray-800"}`}>
          {label}
        </p>
        <p className={`text-xs mt-0.5 ${primary ? "text-green-200" : "text-gray-500"}`}>
          {desc}
        </p>
      </div>
      <ArrowRight className={`w-4 h-4 shrink-0 ${primary ? "text-white" : "text-gray-400"}`} />
    </button>
  );
}

// ─────────────────────────────────────────
// BROWSER DASHBOARD
// ─────────────────────────────────────────

function BrowserDashboard({ user }) {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalListings: null,
    repairCount: null,
    skillCount: null,
  });
  const [recentListings, setRecentListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [itemsRes, repairRes, skillsRes] = await Promise.all([
          API.get("/api/listings").catch(() => ({ data: { listings: [] } })),
          API.get("/api/repair").catch(() => ({ data: { listings: [] } })),
          API.get("/api/skills").catch(() => ({ data: { listings: [] } })),
        ]);
        const items = itemsRes.data.listings || [];
        const repairs = repairRes.data.listings || [];
        const skills = skillsRes.data.listings || [];
        setStats({
          totalListings: items.length,
          repairCount: repairs.length,
          skillCount: skills.length,
        });
        setRecentListings(items.slice(0, 3));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-800">
          Good to see you, {user?.name?.split(" ")[0]}! 👋
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Here's what's happening at this Sunday's market in Koramangala.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <StatCard
          icon={<ShoppingBag className="w-4 h-4 text-orange-600" />}
          label="Items Listed This Sunday"
          value={loading ? "—" : stats.totalListings}
          sub="Available to browse"
          color="bg-orange-50"
        />
        <StatCard
          icon={<Wrench className="w-4 h-4 text-blue-600" />}
          label="Repair Persons Available"
          value={loading ? "—" : stats.repairCount}
          sub="Coming this Sunday"
          color="bg-blue-50"
        />
        <StatCard
          icon={<Sparkles className="w-4 h-4 text-purple-600" />}
          label="Skilled Creators"
          value={loading ? "—" : stats.skillCount}
          sub="Handmade & custom orders"
          color="bg-purple-50"
        />
      </div>

      {/* Two column */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SundayMarketCard
          totalListings={stats.totalListings}
          repairCount={stats.repairCount}
          skillCount={stats.skillCount}
        />
        <div className="space-y-3">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">
            Explore
          </p>
          <QuickAction
            icon={<ShoppingBag className="w-5 h-5 text-green-700" />}
            label="Browse Marketplace"
            desc="See all items listed for this Sunday"
            onClick={() => navigate("/marketplace")}
            primary
          />
          <QuickAction
            icon={<Wrench className="w-5 h-5 text-blue-600" />}
            label="Find Repair Services"
            desc={`${stats.repairCount ?? 0} repair persons available this Sunday`}
            onClick={() => navigate("/repair")}
          />
          <QuickAction
            icon={<Sparkles className="w-5 h-5 text-purple-600" />}
            label="See Skilled Creators"
            desc={`${stats.skillCount ?? 0} skill listings available`}
            onClick={() => navigate("/skills")}
          />
        </div>
      </div>

      {/* Recent listings */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <p className="text-sm font-extrabold text-gray-800">
            Recently Listed Items
          </p>
          <button
            onClick={() => navigate("/marketplace")}
            className="text-xs font-bold text-green-700 hover:underline"
          >
            View all →
          </button>
        </div>
        {loading ? (
          <p className="text-sm text-gray-400 text-center py-8">Loading...</p>
        ) : recentListings.length === 0 ? (
          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8 text-center">
            <p className="text-gray-400 text-sm">
              No listings yet. Be the first to list something!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {recentListings.map((listing) => (
              <div
                key={listing.id}
                onClick={() => navigate(`/listings/${listing.id}`)}
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-md transition cursor-pointer"
              >
                <div className="h-32 bg-green-50 flex items-center justify-center text-4xl">
                  {listing.image_url ? (
                    <img
                      src={listing.image_url}
                      alt={listing.title}
                      className="w-full h-full object-cover"
                    />
                  ) : "🛍️"}
                </div>
                <div className="p-3">
                  <p className="font-bold text-gray-800 text-sm truncate">
                    {listing.title}
                  </p>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-green-700 font-extrabold text-sm">
                      ₹{listing.price}
                    </span>
                    {listing.slot_number && (
                      <span className="text-[10px] font-bold bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">
                        Slot {listing.slot_number}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>


      {/* Market Intelligence teaser */}
      <div
        onClick={() => navigate("/demand")}
        className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm cursor-pointer hover:shadow-md hover:border-green-300 transition group"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
              <BarChart2 className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="font-extrabold text-gray-800 text-sm">Market Intelligence</p>
              <p className="text-xs text-gray-400 mt-0.5">
                AI-powered demand analysis for this Sunday
              </p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-green-600 transition" />
        </div>
      </div>

      {/* Discover nudge */}
      <div className="bg-purple-50 border border-purple-200 rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="space-y-1">
          <p className="font-extrabold text-purple-800 text-sm">
            Don't know what skill you could monetize?
          </p>
          <p className="text-purple-600 text-xs">
            Take the SkillCycle personality assessment and discover what you can offer at the market.
          </p>
        </div>
        <button
          onClick={() => navigate("/discover")}
          className="shrink-0 bg-purple-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl hover:bg-purple-800 transition"
        >
          Start Assessment →
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
// SELLER DASHBOARD
// ─────────────────────────────────────────

function SellerDashboard({ user }) {
  const navigate = useNavigate();
  const [myListings, setMyListings] = useState([]);
  const [mySkills, setMySkills] = useState([]);
  const [marketStats, setMarketStats] = useState({
    totalListings: null,
    repairCount: null,
    skillCount: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [itemsRes, skillsRes, allItemsRes, repairRes, allSkillsRes] =
          await Promise.all([
            API.get("/api/listings/my/listings").catch(() => ({ data: { listings: [] } })),
            API.get("/api/skills/my").catch(() => ({ data: { listings: [] } })),
            API.get("/api/listings").catch(() => ({ data: { listings: [] } })),
            API.get("/api/repair").catch(() => ({ data: { listings: [] } })),
            API.get("/api/skills").catch(() => ({ data: { listings: [] } })),
          ]);
        setMyListings(itemsRes.data.listings || []);
        setMySkills(skillsRes.data.listings || []);
        setMarketStats({
          totalListings: (allItemsRes.data.listings || []).length,
          repairCount: (repairRes.data.listings || []).length,
          skillCount: (allSkillsRes.data.listings || []).length,
        });
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const allMyListings = [...myListings, ...mySkills];
  const activeCount = myListings.filter((l) => l.is_available).length;

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-800">
          Welcome back, {user?.name?.split(" ")[0]}! 🛍️
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Manage your listings and get ready for Sunday's market.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <StatCard
          icon={<Package className="w-4 h-4 text-green-700" />}
          label="My Active Item Listings"
          value={loading ? "—" : activeCount}
          sub="Available for buyers"
          color="bg-green-50"
        />
        <StatCard
          icon={<Sparkles className="w-4 h-4 text-purple-600" />}
          label="My Skill Listings"
          value={loading ? "—" : mySkills.length}
          sub="Creative and handmade"
          color="bg-purple-50"
        />
        <StatCard
          icon={<TrendingUp className="w-4 h-4 text-orange-600" />}
          label="Total Sellers This Sunday"
          value={loading ? "—" : marketStats.totalListings}
          sub="Community listings"
          color="bg-orange-50"
        />
      </div>

      {/* Quick actions */}
      <div className="space-y-3">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">
          Quick Actions
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <QuickAction
            icon={<PlusCircle className="w-5 h-5 text-green-700" />}
            label="List an Item"
            desc="Add a pre-loved item for Sunday's market"
            onClick={() => navigate("/listings/create")}
            primary
          />
          <QuickAction
            icon={<Sparkles className="w-5 h-5 text-purple-600" />}
            label="List a Skill / Handmade"
            desc="Showcase your creative work or take custom orders"
            onClick={() => navigate("/skills/create")}
          />
          <QuickAction
            icon={<ClipboardList className="w-5 h-5 text-orange-600" />}
            label="My Listings"
            desc={`${allMyListings.length} total listing${allMyListings.length !== 1 ? "s" : ""}`}
            onClick={() => navigate("/my-listings")}
          />
          <QuickAction
            icon={<Users className="w-5 h-5 text-blue-600" />}
            label="Browse Marketplace"
            desc={`${marketStats.totalListings ?? 0} items listed this Sunday`}
            onClick={() => navigate("/marketplace")}
          />
        </div>
      </div>

      {/* Sunday market card + my recent listings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SundayMarketCard
          totalListings={marketStats.totalListings}
          repairCount={marketStats.repairCount}
          skillCount={marketStats.skillCount}
        />

        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <p className="text-sm font-extrabold text-gray-800">
              My Recent Listings
            </p>
            <button
              onClick={() => navigate("/my-listings")}
              className="text-xs font-bold text-green-700 hover:underline"
            >
              View all →
            </button>
          </div>
          {loading ? (
            <p className="text-sm text-gray-400 text-center py-4">Loading...</p>
          ) : allMyListings.length === 0 ? (
            <div className="text-center py-6">
              <p className="text-gray-400 text-sm mb-3">
                You haven't listed anything yet.
              </p>
              <button
                onClick={() => navigate("/listings/create")}
                className="text-xs font-bold text-green-700 hover:underline"
              >
                Create your first listing →
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {allMyListings.slice(0, 4).map((listing, i) => (
                <div
                  key={`${listing.id}-${i}`}
                  className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 cursor-pointer transition"
                  onClick={() =>
                    listing.skill_type
                      ? null
                      : navigate(`/listings/${listing.id}`)
                  }
                >
                  <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center text-lg shrink-0">
                    {listing.skill_type ? "🎨" : "🛍️"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-800 text-sm truncate">
                      {listing.title}
                    </p>
                    <p className="text-xs text-gray-400">
                      {listing.skill_type || listing.category}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-green-700 font-extrabold text-sm">
                      ₹{listing.price}
                    </span>
                    {listing.slot_number && (
                      <p className="text-[10px] text-gray-400">
                        Slot {listing.slot_number}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tips */}
      <div className="bg-green-50 border border-green-200 rounded-2xl p-5">
        <p className="font-extrabold text-green-800 text-sm mb-2">💡 Seller Tips</p>
        <ul className="space-y-1.5 text-xs text-green-700">
          <li>• Add a clear photo and accurate condition to get more buyers interested</li>
          <li>• Set a fair price — items priced well sell faster at the Sunday market</li>
          <li>• List handmade or custom-order items to attract creative buyers</li>
          <li>• Your slot number is assigned automatically when you list an item</li>
        </ul>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
// REPAIR PERSON DASHBOARD
// ─────────────────────────────────────────

function RepairDashboard({ user }) {
  const navigate = useNavigate();
  const [myListings, setMyListings] = useState([]);
  const [marketStats, setMarketStats] = useState({
    totalListings: null,
    repairCount: null,
    skillCount: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [myRepairRes, allItemsRes, allRepairRes, allSkillsRes] =
          await Promise.all([
            API.get("/api/repair/my").catch(() => ({ data: { listings: [] } })),
            API.get("/api/listings").catch(() => ({ data: { listings: [] } })),
            API.get("/api/repair").catch(() => ({ data: { listings: [] } })),
            API.get("/api/skills").catch(() => ({ data: { listings: [] } })),
          ]);
        setMyListings(myRepairRes.data.listings || []);
        setMarketStats({
          totalListings: (allItemsRes.data.listings || []).length,
          repairCount: (allRepairRes.data.listings || []).length,
          skillCount: (allSkillsRes.data.listings || []).length,
        });
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-800">
          Welcome back, {user?.name?.split(" ")[0]}! 🔧
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Manage your repair services and get ready for Sunday's market.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <StatCard
          icon={<Wrench className="w-4 h-4 text-blue-600" />}
          label="My Repair Listings"
          value={loading ? "—" : myListings.length}
          sub="Services you offer this Sunday"
          color="bg-blue-50"
        />
        <StatCard
          icon={<Users className="w-4 h-4 text-green-700" />}
          label="Other Repair Persons"
          value={loading ? "—" : Math.max(0, (marketStats.repairCount ?? 0) - myListings.length)}
          sub="Also available this Sunday"
          color="bg-green-50"
        />
        <StatCard
          icon={<ShoppingBag className="w-4 h-4 text-orange-600" />}
          label="Items Listed This Sunday"
          value={loading ? "—" : marketStats.totalListings}
          sub="Potential repair customers"
          color="bg-orange-50"
        />
      </div>

      {/* Quick actions */}
      <div className="space-y-3">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">
          Quick Actions
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <QuickAction
            icon={<Hammer className="w-5 h-5 text-blue-600" />}
            label="Add a Repair Skill"
            desc="Register what you can fix for this Sunday"
            onClick={() => navigate("/repair/create")}
            primary
          />
          <QuickAction
            icon={<ClipboardList className="w-5 h-5 text-green-700" />}
            label="My Repair Listings"
            desc={`${myListings.length} service${myListings.length !== 1 ? "s" : ""} registered`}
            onClick={() => navigate("/my-repair-listings")}
          />
          <QuickAction
            icon={<ShoppingBag className="w-5 h-5 text-gray-500" />}
            label="Browse the Marketplace"
            desc={`${marketStats.totalListings ?? 0} items that might need repair`}
            onClick={() => navigate("/marketplace")}
          />
          <QuickAction
            icon={<Users className="w-5 h-5 text-purple-500" />}
            label="See Other Repair Persons"
            desc="Discover what skills others are offering"
            onClick={() => navigate("/repair")}
          />
        </div>
      </div>

      {/* Sunday market card + my services */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SundayMarketCard
          totalListings={marketStats.totalListings}
          repairCount={marketStats.repairCount}
          skillCount={marketStats.skillCount}
        />

        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <p className="text-sm font-extrabold text-gray-800">
              My Repair Services
            </p>
            <button
              onClick={() => navigate("/my-repair-listings")}
              className="text-xs font-bold text-green-700 hover:underline"
            >
              View all →
            </button>
          </div>
          {loading ? (
            <p className="text-sm text-gray-400 text-center py-4">Loading...</p>
          ) : myListings.length === 0 ? (
            <div className="text-center py-6">
              <p className="text-gray-400 text-sm mb-3">
                You haven't registered any repair skills yet.
              </p>
              <button
                onClick={() => navigate("/repair/create")}
                className="text-xs font-bold text-green-700 hover:underline"
              >
                Add your first repair skill →
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {myListings.slice(0, 4).map((listing) => (
                <div
                  key={listing.id}
                  className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition"
                >
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-lg shrink-0">
                    🔧
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-800 text-sm truncate">
                      {listing.title}
                    </p>
                    <p className="text-xs text-gray-400 truncate">{listing.skills}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-blue-600 font-extrabold text-sm">
                      ₹{listing.price_range_min}–{listing.price_range_max}
                    </span>
                    {listing.slot_number && (
                      <p className="text-[10px] text-gray-400">
                        Slot {listing.slot_number}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Demand Pulse */}
      <DemandPulse compact /> 

      {/* Tips */}
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5">
        <p className="font-extrabold text-blue-800 text-sm mb-2">💡 Repair Person Tips</p>
        <ul className="space-y-1.5 text-xs text-blue-700">
          <li>• List specific skills like "Phone screen repair" instead of just "Electronics"</li>
          <li>• Add your price range so buyers know what to expect before approaching you</li>
          <li>• Your slot number is assigned automatically when you register a skill</li>
          <li>• Bring your tools and set up your stall early on Sunday morning</li>
        </ul>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
// MAIN DASHBOARD
// ─────────────────────────────────────────

export default function Dashboard() {
  const { user } = useAuth();
  if (!user) return null;
  if (user.role === "seller") return <SellerDashboard user={user} />;
  if (user.role === "repair_person") return <RepairDashboard user={user} />;
  return <BrowserDashboard user={user} />;
}
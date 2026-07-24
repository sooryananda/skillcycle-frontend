import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";
import {
  TrendingUp, RefreshCw, MapPin, Calendar,
  ShoppingBag, Wrench, Sparkles, Heart,
  AlertCircle, Zap, BarChart2, ArrowRight,
  ChevronDown, ChevronUp,
} from "lucide-react";

// ── Helpers ──────────────────────────────────────────────

function getNextSunday() {
  const now = new Date();
  const day = now.getDay();
  const daysUntil = day === 0 ? 7 : 7 - day;
  const next = new Date(now);
  next.setDate(now.getDate() + daysUntil);
  return next.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getScoreColor(score) {
  if (score >= 75) return { bar: "bg-red-500", text: "text-red-600", bg: "bg-red-50", border: "border-red-200" };
  if (score >= 50) return { bar: "bg-orange-400", text: "text-orange-600", bg: "bg-orange-50", border: "border-orange-200" };
  if (score >= 25) return { bar: "bg-yellow-400", text: "text-yellow-600", bg: "bg-yellow-50", border: "border-yellow-200" };
  return { bar: "bg-blue-400", text: "text-blue-600", bg: "bg-blue-50", border: "border-blue-200" };
}

function getLabelColor(label) {
  if (label.includes("High Demand")) return "bg-red-100 text-red-700";
  if (label.includes("Opportunity")) return "bg-purple-100 text-purple-700";
  if (label.includes("Trending")) return "bg-blue-100 text-blue-700";
  if (label.includes("Growing")) return "bg-orange-100 text-orange-700";
  if (label.includes("Moderate")) return "bg-yellow-100 text-yellow-700";
  return "bg-gray-100 text-gray-600";
}

function getRoleInsight(role, category, label) {
  if (role === "seller") {
    if (label.includes("Opportunity")) return `Bring ${category} items — demand exceeds supply right now.`;
    if (label.includes("High Demand") || label.includes("Trending")) return `Strong market for ${category} — competitive but worth listing.`;
    return `Consider listing ${category} if you have something available.`;
  }
  if (role === "repair_person") {
    if (label.includes("High Demand") || label.includes("Trending")) return `Prepare for ${category} repairs — buyers are bringing these items.`;
    if (label.includes("Opportunity")) return `Niche demand for ${category} repair — you could stand out.`;
    return `Moderate activity in ${category} — worth being prepared.`;
  }
  // browser
  if (label.includes("High Demand") || label.includes("Trending")) return `${category} will be popular — arrive early for best selection.`;
  if (label.includes("Opportunity")) return `Few ${category} listings — limited availability this Sunday.`;
  return `Steady supply of ${category} items expected.`;
}

// ── Sub Components ────────────────────────────────────────

function HeroCard({ summary, lastUpdated, onRefresh, loading }) {
  return (
    <div className="bg-green-700 text-white rounded-2xl p-6 shadow-md">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-green-300 text-xs font-bold uppercase tracking-wider">
            <BarChart2 className="w-4 h-4" />
            Market Intelligence
          </div>
          <h1 className="text-2xl font-black">This Sunday's Market</h1>
          <div className="flex items-center gap-1.5 text-green-200 text-sm">
            <Calendar className="w-4 h-4" />
            {getNextSunday()}
          </div>
          <div className="flex items-center gap-1.5 text-green-200 text-sm">
            <MapPin className="w-4 h-4" />
            Koramangala, Bangalore
          </div>
        </div>
        <button
          onClick={onRefresh}
          disabled={loading}
          className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center transition"
        >
          <RefreshCw className={`w-4 h-4 text-white ${loading ? "animate-spin" : ""}`} />
        </button>
      </div>

      {summary && (
        <>
          {/* Summary stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
            {[
              { label: "Categories", value: summary.total_categories ?? "—" },
              { label: "Total Listings", value: summary.total_listings ?? "—" },
              { label: "Buyer Interests", value: summary.total_interests ?? "—" },
              { label: "Opportunity Gaps", value: summary.opportunity_gap_count ?? "—" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/10 rounded-xl p-3 text-center">
                <p className="text-xl font-black">{stat.value}</p>
                <p className="text-[10px] text-green-200 font-semibold uppercase tracking-wide mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Summary sentence */}
          {summary.sentence && (
            <div className="mt-4 bg-white/10 rounded-xl px-4 py-3 text-sm text-green-100 italic">
              💡 {summary.sentence}
            </div>
          )}
        </>
      )}

      {lastUpdated && (
        <p className="text-[10px] text-green-400 mt-3">
          Last updated: {lastUpdated.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
        </p>
      )}
    </div>
  );
}

function DemandHeatmap({ data }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
      <h2 className="text-sm font-extrabold text-gray-800 mb-1">Demand Heatmap</h2>
      <p className="text-xs text-gray-400 mb-4">
        Color intensity shows demand strength across all categories
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {data.map((item) => {
          const colors = getScoreColor(item.demand_score);
          return (
            <div
              key={item.category}
              className={`rounded-xl p-3 border ${colors.bg} ${colors.border} text-center`}
            >
              <p className={`text-xl font-black ${colors.text}`}>{item.demand_score}%</p>
              <p className="text-xs font-bold text-gray-700 mt-0.5 truncate">{item.category}</p>
              <p className={`text-[10px] font-semibold mt-1 ${colors.text}`}>
                {item.label.replace(/[^\w\s]/gi, "").trim()}
              </p>
            </div>
          );
        })}
      </div>
      <div className="flex items-center gap-4 mt-4 pt-3 border-t border-gray-100">
        <p className="text-[10px] text-gray-400 font-semibold">Score scale:</p>
        {[
          { color: "bg-red-500", label: "High (75–100%)" },
          { color: "bg-orange-400", label: "Growing (50–74%)" },
          { color: "bg-yellow-400", label: "Moderate (25–49%)" },
          { color: "bg-blue-400", label: "Low (0–24%)" },
        ].map((s) => (
          <div key={s.label} className="flex items-center gap-1">
            <div className={`w-2.5 h-2.5 rounded-full ${s.color}`} />
            <span className="text-[10px] text-gray-500">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CategoryCard({ item, role, index }) {
  const [expanded, setExpanded] = useState(false);
  const colors = getScoreColor(item.demand_score);
  const labelColor = getLabelColor(item.label);
  const insight = getRoleInsight(role, item.category, item.label);

  return (
    <div className={`bg-white border rounded-2xl shadow-sm overflow-hidden transition-all ${colors.border}`}>
      {/* Top row */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg font-black ${colors.bg} ${colors.text}`}>
              {index + 1}
            </div>
            <div>
              <h3 className="font-extrabold text-gray-800">{item.category}</h3>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${labelColor}`}>
                {item.label}
              </span>
            </div>
          </div>
          <div className="text-right">
            <p className={`text-2xl font-black ${colors.text}`}>{item.demand_score}%</p>
            <p className="text-[10px] text-gray-400 font-semibold">demand score</p>
          </div>
        </div>

        {/* Score bar */}
        <div className="w-full bg-gray-100 rounded-full h-2 mb-3 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${colors.bar}`}
            style={{ width: `${item.demand_score}%` }}
          />
        </div>

        {/* Role insight */}
        <div className={`text-xs font-semibold px-3 py-2 rounded-xl ${colors.bg} ${colors.text}`}>
          {insight}
        </div>
      </div>

      {/* Expand button */}
      <button
        onClick={() => setExpanded((e) => !e)}
        className="w-full flex items-center justify-between px-4 py-2.5 border-t border-gray-100 text-xs font-bold text-gray-400 hover:bg-gray-50 transition"
      >
        View Details
        {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      {/* Expanded details */}
      {expanded && (
        <div className="px-4 pb-4 space-y-3 border-t border-gray-100 bg-gray-50">
          {/* Listing breakdown */}
          <div className="grid grid-cols-3 gap-2 pt-3">
            <div className="bg-white rounded-xl p-2.5 text-center border border-gray-100">
              <div className="flex items-center justify-center gap-1 mb-1">
                <ShoppingBag className="w-3.5 h-3.5 text-orange-500" />
              </div>
              <p className="text-lg font-black text-orange-600">{item.item_listings}</p>
              <p className="text-[10px] text-gray-400 font-semibold">Items</p>
            </div>
            <div className="bg-white rounded-xl p-2.5 text-center border border-gray-100">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Sparkles className="w-3.5 h-3.5 text-purple-500" />
              </div>
              <p className="text-lg font-black text-purple-600">{item.skill_listings}</p>
              <p className="text-[10px] text-gray-400 font-semibold">Skills</p>
            </div>
            <div className="bg-white rounded-xl p-2.5 text-center border border-gray-100">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Wrench className="w-3.5 h-3.5 text-blue-500" />
              </div>
              <p className="text-lg font-black text-blue-600">{item.repair_listings}</p>
              <p className="text-[10px] text-gray-400 font-semibold">Repairs</p>
            </div>
          </div>

          {/* Interest and velocity */}
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-white rounded-xl p-3 border border-gray-100 flex items-center gap-2">
              <Heart className="w-4 h-4 text-red-400" />
              <div>
                <p className="text-sm font-black text-gray-800">{item.interests}</p>
                <p className="text-[10px] text-gray-400">Buyer Interests</p>
              </div>
            </div>
            <div className="bg-white rounded-xl p-3 border border-gray-100 flex items-center gap-2">
              <Zap className="w-4 h-4 text-blue-400" />
              <div>
                <p className="text-sm font-black text-gray-800">
                  {Math.round((item.velocity || 0) * 100)}%
                </p>
                <p className="text-[10px] text-gray-400">24hr Velocity</p>
              </div>
            </div>
          </div>

          {/* Seller recommendation */}
          {item.seller_recommendation && (
            <div className="bg-white rounded-xl px-3 py-2.5 border border-gray-100 text-xs font-semibold text-gray-700">
              {item.seller_recommendation}
            </div>
          )}

          {/* Insight text */}
          <div className="text-[11px] text-gray-500 leading-relaxed">
            {item.insight}
          </div>
        </div>
      )}
    </div>
  );
}

function OpportunityGapSection({ gaps, role, onNavigate }) {
  if (!gaps || gaps.length === 0) return null;

  return (
    <div className="bg-purple-50 border border-purple-200 rounded-2xl p-5 space-y-4">
      <div className="flex items-center gap-2">
        <AlertCircle className="w-5 h-5 text-purple-600" />
        <div>
          <h2 className="text-sm font-extrabold text-purple-800">
            Opportunity Gaps — Act Now
          </h2>
          <p className="text-xs text-purple-600">
            These categories have high buyer interest but very few listings
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {gaps.map((item) => (
          <div
            key={item.category}
            className="bg-white border border-purple-100 rounded-xl p-4 flex items-center justify-between gap-4"
          >
            <div className="flex-1">
              <p className="font-extrabold text-gray-800 text-sm">{item.category}</p>
              <p className="text-xs text-purple-600 mt-0.5">
                ❤️ {item.interests} buyer interest{item.interests !== 1 ? "s" : ""} ·
                📦 {item.listing_count} listing{item.listing_count !== 1 ? "s" : ""}
              </p>
              <p className="text-[11px] text-gray-500 mt-1">{item.insight}</p>
            </div>
            {(role === "seller" || role === "repair_person") && (
              <button
                onClick={() => onNavigate(role === "repair_person" ? "/repair/create" : "/listings/create")}
                className="shrink-0 bg-purple-700 text-white text-xs font-bold px-3 py-2 rounded-xl hover:bg-purple-800 transition flex items-center gap-1"
              >
                List Now
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function TrendingSection({ trending }) {
  if (!trending || trending.length === 0) return null;

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 space-y-3">
      <div className="flex items-center gap-2">
        <Zap className="w-5 h-5 text-blue-600" />
        <div>
          <h2 className="text-sm font-extrabold text-blue-800">Trending Right Now</h2>
          <p className="text-xs text-blue-600">
            Interest accelerating in the last 24 hours
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {trending.map((item) => (
          <div
            key={item.category}
            className="bg-white border border-blue-200 rounded-xl px-3 py-2 flex items-center gap-2"
          >
            <Zap className="w-3.5 h-3.5 text-blue-500" />
            <span className="text-sm font-extrabold text-gray-800">{item.category}</span>
            <span className="text-[10px] font-bold bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded-full">
              {Math.round((item.velocity || 0) * 100)}% velocity
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────

export default function MarketIntelligence() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchDemand = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await API.get("/api/demand");
      setData(res.data.data || []);
      setSummary({
        ...res.data.summary,
        total_categories: res.data.total_categories,
      });
      setLastUpdated(new Date());
    } catch (e) {
      console.error(e);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDemand();
  }, []);

  const role = user?.role || "browser";
  const opportunityGaps = data.filter((d) => d.label.includes("Opportunity Gap"));
  const trending = data.filter((d) => d.label.includes("Trending"));

  // Role-specific page intro
  const roleIntro = {
    browser: "Discover what's trending at this Sunday's market before you go.",
    seller: "See what buyers want — bring the right items to maximize your sales.",
    repair_person: "Find out what items people are bringing that might need repair.",
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">

      {/* Hero */}
      <HeroCard
        summary={summary}
        lastUpdated={lastUpdated}
        onRefresh={fetchDemand}
        loading={loading}
      />

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="text-center space-y-3">
            <div className="w-10 h-10 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto" />
            <p className="text-sm font-semibold text-gray-500">Analyzing market data...</p>
          </div>
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
          <p className="text-4xl mb-3">📡</p>
          <p className="font-extrabold text-red-700 mb-1">Demand engine unavailable</p>
          <p className="text-xs text-red-500 mb-4">Make sure the Python AI service is running on port 5001</p>
          <button
            onClick={fetchDemand}
            className="bg-red-600 text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-red-700 transition"
          >
            Retry
          </button>
        </div>
      ) : data.length === 0 ? (
        <div className="bg-white border border-gray-100 rounded-2xl p-12 text-center shadow-sm">
          <p className="text-4xl mb-3">📊</p>
          <p className="font-extrabold text-gray-700 mb-2">No data yet</p>
          <p className="text-xs text-gray-400">
            Add listings to see demand analysis for this Sunday's market.
          </p>
        </div>
      ) : (
        <>
          {/* Role intro */}
          <div className="bg-white border border-gray-100 rounded-2xl px-5 py-4 shadow-sm flex items-center gap-3">
            <TrendingUp className="w-5 h-5 text-green-600 shrink-0" />
            <p className="text-sm font-semibold text-gray-600">
              <span className="font-extrabold text-gray-800">
                {role === "seller" ? "Seller View" : role === "repair_person" ? "Repair Person View" : "Browser View"}
                {" — "}
              </span>
              {roleIntro[role]}
            </p>
          </div>

          {/* Trending */}
          <TrendingSection trending={trending} />

          {/* Opportunity Gaps */}
          <OpportunityGapSection
            gaps={opportunityGaps}
            role={role}
            onNavigate={navigate}
          />

          {/* Heatmap */}
          <DemandHeatmap data={data} />

          {/* Category deep dive */}
          <div>
            <h2 className="text-sm font-extrabold text-gray-800 mb-1">
              Category Deep Dive
            </h2>
            <p className="text-xs text-gray-400 mb-4">
              Click "View Details" on any category for full breakdown
            </p>
            <div className="space-y-3">
              {data.map((item, i) => (
                <CategoryCard
                  key={item.category}
                  item={item}
                  role={role}
                  index={i}
                />
              ))}
            </div>
          </div>

          {/* Bottom CTA based on role */}
          {role === "seller" && (
            <div className="bg-green-700 text-white rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <p className="font-extrabold text-base">Ready to list?</p>
                <p className="text-green-200 text-xs mt-0.5">
                  Use the demand data above to decide what to bring this Sunday.
                </p>
              </div>
              <button
                onClick={() => navigate("/listings/create")}
                className="shrink-0 bg-white text-green-700 font-bold px-5 py-2.5 rounded-xl hover:bg-green-50 transition flex items-center gap-1.5 text-sm"
              >
                Create a Listing
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {role === "repair_person" && (
            <div className="bg-blue-700 text-white rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <p className="font-extrabold text-base">Prepare your repair kit</p>
                <p className="text-blue-200 text-xs mt-0.5">
                  Focus on the high-demand categories above for this Sunday.
                </p>
              </div>
              <button
                onClick={() => navigate("/repair/create")}
                className="shrink-0 bg-white text-blue-700 font-bold px-5 py-2.5 rounded-xl hover:bg-blue-50 transition flex items-center gap-1.5 text-sm"
              >
                Add Repair Skill
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {role === "browser" && (
            <div className="bg-purple-700 text-white rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <p className="font-extrabold text-base">Plan your Sunday visit</p>
                <p className="text-purple-200 text-xs mt-0.5">
                  Browse the marketplace now to shortlist what you want to see.
                </p>
              </div>
              <button
                onClick={() => navigate("/marketplace")}
                className="shrink-0 bg-white text-purple-700 font-bold px-5 py-2.5 rounded-xl hover:bg-purple-50 transition flex items-center gap-1.5 text-sm"
              >
                Browse Marketplace
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
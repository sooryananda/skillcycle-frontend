import { useEffect, useState } from "react";
import API from "../api/axios";
import { TrendingUp, RefreshCw } from "lucide-react";

function getScoreColor(score) {
  if (score >= 75) return "bg-red-500";
  if (score >= 50) return "bg-orange-400";
  if (score >= 25) return "bg-yellow-400";
  return "bg-blue-400";
}

function getCardColor(label) {
  if (label.includes("High Demand")) return "border-red-200 bg-red-50";
  if (label.includes("Opportunity")) return "border-purple-200 bg-purple-50";
  if (label.includes("Growing")) return "border-orange-200 bg-orange-50";
  if (label.includes("Moderate")) return "border-yellow-200 bg-yellow-50";
  return "border-gray-200 bg-gray-50";
}

function getTextColor(label) {
  if (label.includes("High Demand")) return "text-red-700";
  if (label.includes("Opportunity")) return "text-purple-700";
  if (label.includes("Growing")) return "text-orange-700";
  if (label.includes("Moderate")) return "text-yellow-700";
  return "text-gray-700";
}

export default function DemandPulse({ compact = false }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchDemand = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await API.get("/api/demand");
      setData(res.data.data || []);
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

  const displayData = compact ? data.slice(0, 3) : data;

  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-orange-500" />
          </div>
          <div>
            <p className="font-extrabold text-gray-800 text-sm">
              Demand Pulse Engine
            </p>
            <p className="text-[10px] text-gray-400">
              {lastUpdated
                ? `Updated ${lastUpdated.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}`
                : "Analyzing this Sunday's market..."}
            </p>
          </div>
        </div>
        <button
          onClick={fetchDemand}
          disabled={loading}
          className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-100 transition"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 text-gray-400 ${loading ? "animate-spin" : ""}`}
          />
        </button>
      </div>

      {/* Body */}
      <div className="p-5">
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-4 bg-gray-100 rounded w-1/3 mb-2" />
                <div className="h-2 bg-gray-100 rounded w-full" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-4">
            <p className="text-gray-400 text-xs">
              Demand Pulse Engine is starting up.{" "}
              <button
                onClick={fetchDemand}
                className="text-green-700 font-bold hover:underline"
              >
                Retry
              </button>
            </p>
          </div>
        ) : data.length === 0 ? (
          <p className="text-gray-400 text-xs text-center py-4">
            No listing data yet. Add more listings to see demand analysis.
          </p>
        ) : (
          <div className="space-y-3">
            {displayData.map((item, i) => (
              <div
                key={item.category}
                className={`border rounded-xl p-3 ${getCardColor(item.label)}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-gray-800">
                        #{i + 1}
                      </span>
                      <span className="font-extrabold text-gray-800 text-sm">
                        {item.category}
                      </span>
                    </div>
                    <span className={`text-[10px] font-bold ${getTextColor(item.label)}`}>
                      {item.label}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className={`text-lg font-black ${getTextColor(item.label)}`}>
                      {item.demand_score}%
                    </span>
                  </div>
                </div>

                {/* Score bar */}
                <div className="w-full bg-white/60 rounded-full h-1.5 mb-2 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${getScoreColor(item.demand_score)}`}
                    style={{ width: `${item.demand_score}%` }}
                  />
                </div>

                {/* Insight */}
                <p className={`text-[10px] leading-relaxed ${getTextColor(item.label)} opacity-80`}>
                  {item.insight}
                </p>

                {/* Mini stats */}
                {!compact && (
                  <div className="mt-2 pt-2 border-t border-white/40 space-y-1.5">
                    <div className="flex gap-3 flex-wrap">
                      {item.item_listings > 0 && (
                        <span className="text-[9px] text-gray-500 font-semibold">
                          🛍️ {item.item_listings} items
                        </span>
                      )}
                      {item.skill_listings > 0 && (
                        <span className="text-[9px] text-gray-500 font-semibold">
                          🎨 {item.skill_listings} skills
                        </span>
                      )}
                      {item.repair_listings > 0 && (
                        <span className="text-[9px] text-gray-500 font-semibold">
                          🔧 {item.repair_listings} repairs
                        </span>
                      )}
                      {item.interests > 0 && (
                        <span className="text-[9px] text-red-500 font-semibold">
                          ❤️ {item.interests} interests
                        </span>
                      )}
                      {item.velocity > 0 && (
                        <span className="text-[9px] text-blue-500 font-semibold">
                          ⚡ {Math.round(item.velocity * 100)}% recent velocity
                        </span>
                      )}
                    </div>
                    {item.seller_recommendation && (
                      <p className={`text-[10px] font-bold mt-1 ${getTextColor(item.label)}`}>
                        {item.seller_recommendation}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}

            {compact && data.length > 3 && (
              <p className="text-[10px] text-gray-400 text-center pt-1">
                +{data.length - 3} more categories analyzed
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
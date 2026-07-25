import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import {
  Search, Sparkles, ShoppingBag, Wrench,
  X, ArrowRight, Loader2, Lightbulb
} from "lucide-react";

const EXAMPLE_QUERIES = [
  "wooden furniture in good condition under 500 rupees",
  "someone who can fix my broken phone screen",
  "handmade jewellery or pottery for gifting",
  "old books or textbooks to study from",
  "clothing repair or tailoring service",
  "electronics that still work but look old",
];

const TYPE_FILTERS = [
  { value: "all", label: "All", icon: Sparkles },
  { value: "items", label: "Items", icon: ShoppingBag },
  { value: "skills", label: "Skills & Handmade", icon: Sparkles },
  { value: "repair", label: "Repair Services", icon: Wrench },
];

function getTypeColor(type) {
  if (type === "skill") return "bg-purple-100 text-purple-700";
  if (type === "repair") return "bg-blue-100 text-blue-700";
  return "bg-orange-100 text-orange-700";
}

function getTypeLabel(type) {
  if (type === "skill") return "🎨 Skill";
  if (type === "repair") return "🔧 Repair";
  return "🛍️ Item";
}

function SimilarityBar({ score }) {
  const color =
    score >= 70 ? "bg-green-500"
    : score >= 50 ? "bg-yellow-400"
    : "bg-gray-300";

  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 bg-gray-100 rounded-full h-1.5 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${score}%` }}
        />
      </div>
      <span className="text-[10px] font-bold text-gray-500 shrink-0">
        {score}% match
      </span>
    </div>
  );
}

function ResultCard({ result, onClick }) {
  const isRepair = result.listing_type === "repair";
  const isSkill = result.listing_type === "skill";

  return (
    <div
      onClick={onClick}
      className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-green-300 transition cursor-pointer"
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${getTypeColor(result.listing_type)}`}>
            {getTypeLabel(result.listing_type)}
          </span>
          {result.slot_number && (
            <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
              Slot {result.slot_number}
            </span>
          )}
        </div>
        <ArrowRight className="w-4 h-4 text-gray-300 shrink-0" />
      </div>

      <h3 className="font-bold text-gray-800 text-sm mb-1">{result.title}</h3>

      {result.description && (
        <p className="text-xs text-gray-500 line-clamp-2 mb-2">
          {result.description}
        </p>
      )}

      <div className="flex justify-between items-center mb-3">
        {isRepair ? (
          <span className="text-green-700 font-extrabold text-sm">
            ₹{result.price_range_min} – ₹{result.price_range_max}
          </span>
        ) : (
          <span className="text-green-700 font-extrabold text-sm">
            ₹{result.price}
          </span>
        )}
        <span className="text-[10px] text-gray-400">
          {result.category || result.skill_type || result.skills?.split(",")[0]}
        </span>
      </div>

      <SimilarityBar score={result.similarity} />
    </div>
  );
}

export default function SemanticSearch() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [listingType, setListingType] = useState("all");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");
  const [lastQuery, setLastQuery] = useState("");
  const inputRef = useRef(null);

  const handleSearch = async (searchQuery) => {
    const q = (searchQuery || query).trim();
    if (!q || q.length < 2) return;

    setLoading(true);
    setError("");
    setSearched(true);
    setLastQuery(q);

    try {
      const res = await API.post("/api/search", {
        query: q,
        listing_type: listingType,
        top_k: 12,
      });
      setResults(res.data.results || []);
    } catch (err) {
      setError("Semantic search is not available. Make sure the AI service is running.");
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleExampleClick = (example) => {
    setQuery(example);
    handleSearch(example);
  };

  const handleResultClick = (result) => {
    if (result.listing_type === "item") {
      navigate(`/listings/${result.id}`);
    } else if (result.listing_type === "skill") {
      navigate("/skills");
    } else {
      navigate("/repair");
    }
  };

  const handleClear = () => {
    setQuery("");
    setResults([]);
    setSearched(false);
    setLastQuery("");
    inputRef.current?.focus();
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">

      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="w-5 h-5 text-green-600" />
          <h2 className="text-2xl font-black text-gray-800">Semantic Search</h2>
        </div>
        <p className="text-gray-500 text-sm">
          Search in plain English. Describe what you're looking for — not just keywords.
        </p>
      </div>

      {/* How it works banner */}
      <div className="bg-green-50 border border-green-200 rounded-2xl p-4 flex items-start gap-3">
        <Lightbulb className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-xs font-extrabold text-green-800">
            AI-Powered Natural Language Search
          </p>
          <p className="text-xs text-green-700 mt-0.5 leading-relaxed">
            This search understands meaning, not just words. Try describing what you need
            in a sentence — price range, condition, material, purpose — anything.
            Powered by sentence-transformers and vector similarity search (pgvector).
          </p>
        </div>
      </div>

      {/* Search box */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
          <Search className="w-5 h-5 text-gray-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="e.g. wooden chair in good condition under 500 rupees..."
            className="flex-1 text-sm focus:outline-none text-gray-800 placeholder-gray-400"
            autoFocus
          />
          {query && (
            <button
              onClick={handleClear}
              className="text-gray-300 hover:text-gray-500 transition"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Type filter */}
        <div className="flex gap-1 px-4 py-2.5">
          {TYPE_FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setListingType(f.value)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                listingType === f.value
                  ? "bg-green-700 text-white"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              <f.icon className="w-3.5 h-3.5" />
              {f.label}
            </button>
          ))}
        </div>

        {/* Search button */}
        <div className="px-4 pb-4">
          <button
            onClick={() => handleSearch()}
            disabled={loading || query.trim().length < 2}
            className="w-full bg-green-700 text-white font-bold py-2.5 rounded-xl hover:bg-green-800 disabled:opacity-40 transition flex items-center justify-center gap-2 text-sm"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Searching...
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                Search
              </>
            )}
          </button>
        </div>
      </div>

      {/* Example queries — show when not searched yet */}
      {!searched && (
        <div>
          <p className="text-xs font-extrabold text-gray-400 uppercase tracking-wider mb-3">
            Try these example searches
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {EXAMPLE_QUERIES.map((example) => (
              <button
                key={example}
                onClick={() => handleExampleClick(example)}
                className="text-left text-xs text-gray-600 bg-white border border-gray-200 rounded-xl px-4 py-3 hover:border-green-400 hover:text-green-700 hover:bg-green-50 transition font-medium"
              >
                🔍 {example}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3">
          <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-red-700 text-sm">Search unavailable</p>
            <p className="text-xs text-red-500 mt-0.5">{error}</p>
          </div>
        </div>
      )}

      {/* Results */}
      {searched && !loading && !error && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <p className="text-sm font-extrabold text-gray-800">
              {results.length > 0
                ? `${results.length} results for "${lastQuery}"`
                : `No results for "${lastQuery}"`}
            </p>
            {results.length > 0 && (
              <p className="text-[10px] text-gray-400">
                Sorted by semantic similarity
              </p>
            )}
          </div>

          {results.length === 0 ? (
            <div className="bg-white border border-gray-100 rounded-2xl p-12 text-center shadow-sm">
              <p className="text-4xl mb-3">🔍</p>
              <p className="font-extrabold text-gray-700 mb-2">No matches found</p>
              <p className="text-xs text-gray-400 mb-4">
                Try different words or a broader description.
                The more listings in the system, the better the results.
              </p>
              <button
                onClick={handleClear}
                className="text-xs font-bold text-green-700 hover:underline"
              >
                Try another search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {results.map((result) => (
                <ResultCard
                  key={`${result.listing_type}-${result.id}`}
                  result={result}
                  onClick={() => handleResultClick(result)}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
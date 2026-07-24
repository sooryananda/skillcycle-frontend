import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { Leaf, Mail, Lock, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await API.post("/api/auth/login", form);
      login(res.data.user, res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.error || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row antialiased text-[#1c2e24]">
      {/* Left Column */}
      <div className="hidden lg:flex lg:w-1/2 bg-linear-to-br from-green-900 via-green-800 to-green-700 p-12 text-white flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full filter blur-3xl transform translate-x-1/3 -translate-y-1/3" />

        {/* Logo */}
        <div className="flex items-center gap-2.5 z-10 cursor-pointer" onClick={() => navigate("/")}>
          <div className="w-9 h-9 bg-white/15 rounded-xl flex items-center justify-center">
            <Leaf className="w-5 h-5 text-green-300" />
          </div>
          <span className="text-2xl font-black tracking-tight">SkillCycle</span>
        </div>

        {/* Main content */}
        <div className="space-y-8 my-auto z-10">
          <div className="space-y-3">
            <h1 className="text-3xl font-extrabold leading-tight">
              Bangalore's Community<br />Sunday Market — Online.
            </h1>
            <p className="text-green-200 text-sm leading-relaxed max-w-sm">
              Sign in to browse upcoming listings, discover local repair services, and connect with skilled creators — all before Sunday arrives.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { emoji: "🛍️", title: "Browse Sunday Listings", desc: "See what items will be available this week" },
              { emoji: "🔧", title: "Find Repair Services", desc: "Discover repair professionals near you" },
              { emoji: "🎨", title: "Discover Skilled Creators", desc: "Handmade products and custom orders" },
              { emoji: "🧠", title: "Discover Your Skills", desc: "Take a personality quiz to find what you can monetize" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center shrink-0 text-base">
                  {item.emoji}
                </div>
                <div>
                  <p className="font-bold text-sm">{item.title}</p>
                  <p className="text-green-300 text-xs">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="text-[10px] text-green-400 font-semibold uppercase tracking-widest z-10">
          © {new Date().getFullYear()} SkillCycle · Koramangala, Bangalore
        </div>
      </div>

      {/* Right Column - Sign In Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-md bg-white border border-gray-200 rounded-3xl p-8 shadow-xl shadow-slate-100/50 space-y-6">
          <div className="space-y-1.5 text-center lg:text-left">
            {/* Logo on mobile */}
            <div className="flex justify-center lg:justify-start items-center gap-2 lg:hidden mb-4">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center text-white">
                <Leaf className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-green-700">SkillCycle</span>
            </div>

            <h2 className="text-2xl font-extrabold text-slate-800">Sign In</h2>
            <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Welcome back to the circular loop</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 border border-red-155 px-4 py-2.5 rounded-xl text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition"
                  placeholder="name@email.com"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Password
                </label>
                <a href="#" className="text-xs font-bold text-green-650 hover:underline">
                  Forgot Password?
                </a>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition"
                  placeholder="Enter your security password"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition disabled:opacity-50 shadow-md shadow-green-150 flex items-center justify-center gap-2 text-sm mt-6 cursor-pointer"
            >
              {loading ? "Authenticating..." : "Sign In"}
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          <div className="pt-2 text-center">
            <p className="text-sm text-gray-500">
              New to the platform?{" "}
              <Link to="/register" className="text-green-700 font-extrabold hover:underline">
                Create an account
              </Link>
            </p>
          </div>

          <div className="pt-3 border-t border-gray-100 flex items-center justify-center gap-1.5 text-xs text-gray-400 font-semibold">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Need assistance? Contact support</span>
          </div>
        </div>
      </div>
    </div>
  );
}
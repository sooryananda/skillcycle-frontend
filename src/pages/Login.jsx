import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { Leaf, Mail, Lock, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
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
      const loggedUser = res.data.user;
      login(loggedUser, res.data.token);
      
      // Redirect based on role
      if (loggedUser && loggedUser.role === "browser") {
        navigate("/marketplace");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.response?.data?.error || err.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row antialiased text-[#1c2e24]">
      {/* Left Column - Hero Brand Box (Desktop) */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-green-700 via-emerald-600 to-teal-800 p-12 text-white flex-col justify-between relative overflow-hidden">
        {/* Soft background light */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full filter blur-3xl transform translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/5 rounded-full filter blur-3xl transform -translate-x-1/3 translate-y-1/3"></div>

        {/* Top Branding Header */}
        <div className="flex items-center gap-2.5 z-10 cursor-pointer" onClick={() => navigate("/")}>
          <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-md">
            <Leaf className="w-5 h-5 text-green-300" />
          </div>
          <span className="text-2xl font-black tracking-tight text-white">SkillCycle</span>
        </div>

        {/* Central Pitch */}
        <div className="space-y-6 max-w-md my-auto z-10">
          <h1 className="text-4xl font-extrabold leading-tight">
            Connecting Communities, <br />
            Renewing Resources.
          </h1>
          <p className="text-green-105/85 leading-relaxed text-sm">
            Sign in to access your local Sunday Market, browse nearby repair specialists, list handmade creations, and manage your sustainability tasks.
          </p>

          <div className="pt-6 space-y-3.5">
            {[
              "Join over 25,000+ neighbors trading sustainably.",
              "Get items verified with AI scan before you sell.",
              "Direct communication with trusted service providers.",
            ].map((tip, idx) => (
              <div key={idx} className="flex items-center gap-3 text-xs font-semibold">
                <div className="w-5 h-5 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md">
                  <ShieldCheck className="w-3.5 h-3.5 text-green-300" />
                </div>
                <span>{tip}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer info */}
        <div className="flex justify-between items-center text-[10px] text-green-200/50 uppercase tracking-widest font-bold z-10">
          <span>SECURE TRANSACTIONS</span>
          <span>© {new Date().getFullYear()} SKILLCYCLE</span>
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

          {location.state?.successMessage && (
            <div className="bg-green-50 text-green-755 border border-green-200 px-4 py-2.5 rounded-xl text-xs font-medium">
              {location.state.successMessage}
            </div>
          )}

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
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { Leaf, User, Mail, Lock, Phone, ArrowRight, ShieldCheck, Undo } from "lucide-react";

const roles = [
  {
    id: "browser",
    emoji: "👀",
    title: "Browser",
    desc: "Explore the Sunday market, shop unique items, and browse local services.",
  },
  {
    id: "seller",
    emoji: "🛍️",
    title: "Seller / Creator",
    desc: "List pre-loved items, handmade crafts, or creative products on the marketplace.",
  },
  {
    id: "repair_person",
    emoji: "🎨",
    title: "Skill & Service Creator",
    desc: "Paint, repair, cook, tutor, garden, and more — create a profile for the work you want to do! Take our personality test to discover your strengths and decide your path.",
  },
];

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    alt_phone: "",
    role: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRoleSelect = (roleId) => {
    setForm({ ...form, role: roleId });
    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await API.post("/api/auth/register", form);
      login(res.data.user, res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.error || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row antialiased text-[#1c2e24]">
      {/* Left branding box */}
      <div className="hidden lg:flex lg:w-1/2 bg-linear-to-br from-green-900 via-green-800 to-green-700 p-12 text-white flex-col justify-between relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full filter blur-3xl transform -translate-x-1/3 translate-y-1/3" />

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
              Your Sunday Market<br />Starts Here.
            </h1>
            <p className="text-green-200 text-sm leading-relaxed max-w-sm">
              Join Bangalore's community marketplace. Whether you're selling pre-loved items, offering repair services, or showcasing your creative skills — SkillCycle connects you with your neighbourhood.
            </p>
          </div>

          <div className="space-y-5">
            {[
              {
                emoji: "👀",
                role: "Browser",
                desc: "Explore listings, find repair services, and discover skilled creators before Sunday.",
              },
              {
                emoji: "🛍️",
                role: "Seller / Creator",
                desc: "List unused items or handmade products. Accept custom orders. Book a market stall.",
              },
              {
                emoji: "🔧",
                role: "Repair Person",
                desc: "Register your repair skills. Get discovered. Book a slot at the Sunday market.",
              },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center shrink-0 text-lg">
                  {item.emoji}
                </div>
                <div>
                  <p className="font-extrabold text-sm">{item.role}</p>
                  <p className="text-green-300 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="text-[10px] text-green-400 font-semibold uppercase tracking-widest z-10">
          Free to join · Bangalore, Karnataka
        </div>
      </div>

      {/* Right form box */}
      <div className="flex-1 flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-md bg-white border border-gray-200 rounded-3xl p-8 shadow-xl shadow-slate-100/50 space-y-6">
          <div className="space-y-1.5 text-center lg:text-left">
            <div className="flex justify-center lg:justify-start items-center gap-2 lg:hidden mb-4">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center text-white">
                <Leaf className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-green-700">SkillCycle</span>
            </div>

            <h2 className="text-2xl font-extrabold text-slate-800">
              {step === 1 ? "Create Account" : "Enter Details"}
            </h2>
            <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
              {step === 1 ? "Step 1 of 2: Select Role" : "Step 2 of 2: Finish setup"}
            </p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 border border-red-155 px-4 py-2.5 rounded-xl text-xs font-medium">
              {error}
            </div>
          )}

          {step === 1 ? (
            <div className="space-y-4">
              <p className="text-sm font-semibold text-gray-500 mb-2">How do you want to participate?</p>
              <div className="space-y-3">
                {roles.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => handleRoleSelect(role.id)}
                    className="w-full text-left border border-gray-200 hover:border-green-400 hover:bg-green-50/50 rounded-xl p-4 transition group flex items-start gap-4 cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-2xl group-hover:bg-white group-hover:border-green-200 shrink-0">
                      {role.emoji}
                    </div>
                    <div className="space-y-0.5">
                      <p className="font-bold text-gray-800 group-hover:text-green-700 text-sm transition">
                        {role.title}
                      </p>
                      <p className="text-xs text-gray-400 leading-normal">
                        {role.desc}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="pt-4 text-center">
                <p className="text-sm text-gray-500">
                  Already have an account?{" "}
                  <Link to="/login" className="text-green-700 font-extrabold hover:underline">
                    Sign in here
                  </Link>
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex justify-between items-center bg-green-50/50 border border-green-100 p-3 rounded-xl">
                <p className="text-xs text-gray-500">
                  Role: <span className="font-extrabold text-green-700">{roles.find((r) => r.id === form.role)?.title}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-bold text-gray-400 hover:text-green-600 flex items-center gap-1 cursor-pointer"
                >
                  <Undo className="w-3.5 h-3.5" />
                  Change
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                    placeholder="E.g., Rohit Sharma"
                  />
                </div>
              </div>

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
                    className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                    placeholder="rohit@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                  Password
                </label>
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
                    className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                    placeholder="Min 6 characters"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                  Phone Number
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                    <Phone className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                    placeholder="10-digit primary contact"
                  />
                </div>
              </div>

              {/* Alt phone — only for sellers */}
              {form.role === "seller" && (
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                    Alternative Phone Number
                  </label>
                  <p className="text-[11px] text-gray-400 mb-1.5">Required for buyers to reach you as a backup contact.</p>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                      <Phone className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      name="alt_phone"
                      value={form.alt_phone}
                      onChange={handleChange}
                      required
                      className="w-full border border-green-200 bg-green-50/30 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                      placeholder="Alternate 10-digit number"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition disabled:opacity-50 shadow-md shadow-green-150 flex items-center justify-center gap-2 text-sm mt-6 cursor-pointer"
              >
                {loading ? "Registering account..." : "Submit Registration"}
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
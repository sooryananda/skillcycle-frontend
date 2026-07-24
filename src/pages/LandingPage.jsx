import { useNavigate } from "react-router-dom";
import { Leaf, ShoppingBag, Wrench, Sparkles, ArrowRight, ChevronRight, DollarSign, Compass } from "lucide-react";

const categories = [
  { name: "Furniture", emoji: "🪑" },
  { name: "Electronics", emoji: "📱" },
  { name: "Clothing", emoji: "👗" },
  { name: "Books", emoji: "📚" },
  { name: "Handmade", emoji: "🎨" },
  { name: "Appliances", emoji: "🔌" },
  { name: "Toys", emoji: "🧸" },
  { name: "Plants", emoji: "🌿" },
];

const howItWorks = [
  {
    step: "01",
    title: "Register & Pick Your Role",
    desc: "Sign up as a Browser to explore, a Seller to list your items or skills, or a Repair Person to offer your services.",
  },
  {
    step: "02",
    title: "List, Discover & Connect",
    desc: "Sellers list items and skills. Repair persons register their services. Browsers discover everything before Sunday arrives.",
  },
  {
    step: "03",
    title: "Meet at the Sunday Market",
    desc: "Come to the physical market in Koramangala, Bangalore — knowing exactly what's there and who to look for.",
  },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#fbfcfa] text-gray-800">

      {/* ── HERO ── */}
      <section className="relative pt-10 pb-20 overflow-hidden bg-linear-to-b from-[#f2f8f4] to-[#fbfcfa] px-6 py-20 md:py-28">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left text */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-green-600/40 border border-green-400/30 rounded-full px-4 py-1.5 text-xs font-semibold">
              <Leaf className="w-3.5 h-3.5" />
              Bangalore's Community Marketplace
            </div>
            <h1 className="text-4xl md:text-5xl font-black leading-tight">
              Turn What You Have <br />
              <span className="bg-linear-to-r from-green-600 to-teal-700 bg-clip-text text-transparent">Into What You Need</span>
            </h1>
            <p className="text-green-900 text-base leading-relaxed max-w-md">
              SkillCycle connects Bangalore's community through a digital marketplace and a physical Sunday flea market. Sell unused items, offer repair services, showcase your skills — all in one place.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => navigate("/register")}
                className="flex items-center gap-2 bg-white text-green-800 font-bold px-6 py-3 rounded-xl hover:bg-green-50 transition shadow-md"
              >
                Create Free Account
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate("/login")}
                className="flex items-center gap-2 border border-white/40 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/10 transition"
              >
                Sign In
              </button>
            </div>
          </div>

          {/* Right — rotating diagram */}
          <div className="hidden lg:flex justify-center items-center">
            <div className="relative flex justify-center items-center h-96 w-96">

              {/* Soft glow background */}
              <div className="absolute w-72 h-72 bg-green-400 rounded-full opacity-20 filter blur-3xl animate-pulse" />

              {/* Center node */}
              <div className="relative z-10 w-40 h-40 rounded-full bg-white flex flex-col justify-center items-center text-center p-4 shadow-2xl">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mb-2">
                  <Leaf className="w-5 h-5 text-green-700" />
                </div>
                <span className="text-xs font-black text-green-800 uppercase tracking-wide">SkillCycle</span>
                <p className="text-[10px] text-gray-400 mt-1 leading-tight">Bangalore's Sunday Market</p>
              </div>

              {/* Rotating outer ring with nodes */}
              <div className="absolute inset-0 flex items-center justify-center animate-[spin_40s_linear_infinite] hover:[animation-play-state:paused]">

                {/* Dashed orbit ring */}
                <div className="w-80 h-80 border border-dashed border-green-400/50 rounded-full absolute" />

                {/* Node: Sell — top */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 flex flex-col items-center select-none animate-[spin_40s_linear_infinite_reverse] [animation-play-state:inherit]">
                  <div className="w-12 h-12 rounded-full bg-orange-100 border border-orange-200 flex items-center justify-center shadow-md">
                    <ShoppingBag className="w-5 h-5 text-orange-600" />
                  </div>
                  <span className="text-xs font-bold text-white mt-1 drop-shadow">Sell</span>
                </div>

                {/* Node: Repair — right */}
                <div className="absolute top-1/2 right-4 -translate-y-1/2 flex flex-col items-center select-none animate-[spin_40s_linear_infinite_reverse] [animation-play-state:inherit]">
                  <div className="w-12 h-12 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center shadow-md">
                    <Wrench className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="text-xs font-bold text-white mt-1 drop-shadow">Repair</span>
                </div>

                {/* Node: Earn — bottom */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center select-none animate-[spin_40s_linear_infinite_reverse] [animation-play-state:inherit]">
                  <div className="w-12 h-12 rounded-full bg-amber-100 border border-amber-200 flex items-center justify-center shadow-md">
                    <DollarSign className="w-5 h-5 text-amber-600" />
                  </div>
                  <span className="text-xs font-bold text-white mt-1 drop-shadow">Earn</span>
                </div>

                {/* Node: Discover — left */}
                <div className="absolute top-1/2 left-4 -translate-y-1/2 flex flex-col items-center select-none animate-[spin_40s_linear_infinite_reverse] [animation-play-state:inherit]">
                  <div className="w-12 h-12 rounded-full bg-purple-100 border border-purple-200 flex items-center justify-center shadow-md">
                    <Compass className="w-5 h-5 text-purple-600" />
                  </div>
                  <span className="text-xs font-bold text-white mt-1 drop-shadow">Discover</span>
                </div>

                {/* Node: Sustain — top left diagonal */}
                <div className="absolute top-16 left-16 flex flex-col items-center select-none animate-[spin_40s_linear_infinite_reverse] [animation-play-state:inherit]">
                  <div className="w-12 h-12 rounded-full bg-green-100 border border-green-300 flex items-center justify-center shadow-md">
                    <Leaf className="w-5 h-5 text-green-700" />
                  </div>
                  <span className="text-xs font-bold text-white mt-1 drop-shadow">Sustain</span>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ── WHO IS SKILLCYCLE FOR ── */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">
              Who is SkillCycle for?
            </h2>
            <p className="text-gray-500 mt-2 text-sm max-w-xl mx-auto">
              Three types of people make the SkillCycle community work.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                emoji: "👀",
                role: "Browser",
                color: "bg-blue-50 border-blue-200",
                titleColor: "text-blue-800",
                desc: "You want to explore the Sunday market without going in blind. Browse listed items, discover repair services, and find skilled creators — all before Sunday arrives.",
                cta: "Start exploring",
              },
              {
                emoji: "🛍️",
                role: "Seller / Creator",
                color: "bg-green-50 border-green-200",
                titleColor: "text-green-800",
                desc: "You have unused items at home or a creative skill to monetize. List your products, accept custom orders, and book a stall at the Sunday market.",
                cta: "Start selling",
              },
              {
                emoji: "🔧",
                role: "Repair Person",
                color: "bg-orange-50 border-orange-200",
                titleColor: "text-orange-800",
                desc: "You have repair skills — electronics, furniture, tailoring — that people need. Register your service, book a slot, and let the community find you.",
                cta: "Offer services",
              },
            ].map((card, i) => (
              <div
                key={i}
                className={`border rounded-2xl p-6 space-y-4 ${card.color}`}
              >
                <span className="text-4xl">{card.emoji}</span>
                <h3 className={`text-lg font-extrabold ${card.titleColor}`}>
                  {card.role}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{card.desc}</p>
                <button
                  onClick={() => navigate("/register")}
                  className="flex items-center gap-1 text-xs font-bold text-gray-500 hover:text-green-700 transition"
                >
                  {card.cta} <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">
              How SkillCycle Works
            </h2>
            <p className="text-gray-500 mt-2 text-sm max-w-xl mx-auto">
              Three simple steps from registration to Sunday market.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorks.map((step, i) => (
              <div key={i} className="relative text-center space-y-4">
                <div className="w-14 h-14 bg-green-700 text-white rounded-2xl flex items-center justify-center text-xl font-black mx-auto shadow-md">
                  {step.step}
                </div>
                {i < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-7 left-[calc(50%+36px)] w-[calc(100%-72px)] h-0.5 bg-green-200" />
                )}
                <h3 className="font-extrabold text-gray-800 text-base">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT YOU'LL FIND ── */}
      <section className="py-16 px-6 bg-green-800 text-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold">
              What You'll Find at SkillCycle
            </h2>
            <p className="text-green-300 mt-2 text-sm max-w-xl mx-auto">
              Every Sunday market brings a mix of items, services, and skills from your community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <ShoppingBag className="w-6 h-6" />,
                title: "Marketplace",
                desc: "Pre-loved household items, vintage finds, and handmade products listed before Sunday. Browse by category, condition, and price.",
              },
              {
                icon: <Wrench className="w-6 h-6" />,
                title: "Repair Services",
                desc: "Local repair professionals list their skills — electronics, furniture, tailoring, and more. Know who's available before you go.",
              },
              {
                icon: <Sparkles className="w-6 h-6" />,
                title: "Skilled Creators",
                desc: "Potters, painters, cooks, and crafters showcase their work. You can even place custom orders directly through the platform.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-green-700/50 border border-green-600/40 rounded-2xl p-6 space-y-3"
              >
                <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="font-extrabold text-base">{item.title}</h3>
                <p className="text-green-200 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">
              Categories at the Market
            </h2>
            <p className="text-gray-500 mt-2 text-sm">
              From furniture to plants — the Sunday market has something for everyone.
            </p>
          </div>

          <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
            {categories.map((cat, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-2 p-3 bg-gray-50 rounded-2xl border border-gray-100"
              >
                <span className="text-2xl">{cat.emoji}</span>
                <span className="text-xs font-semibold text-gray-600 text-center leading-tight">
                  {cat.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── JOIN CTA ── */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <div className="w-14 h-14 bg-green-700 rounded-2xl flex items-center justify-center mx-auto shadow-md">
            <Leaf className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">
            Ready to join your local community?
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed max-w-md mx-auto">
            SkillCycle is free to join. Register today, set up your profile, and be ready for this Sunday's market in Koramangala, Bangalore.
          </p>
          <button
            onClick={() => navigate("/register")}
            className="inline-flex items-center gap-2 bg-green-700 text-white font-bold px-8 py-3.5 rounded-xl hover:bg-green-800 transition shadow-md"
          >
            Create Your Free Account
            <ArrowRight className="w-4 h-4" />
          </button>
          <p className="text-xs text-gray-400">
            Already have an account?{" "}
            <button
              onClick={() => navigate("/login")}
              className="text-green-700 font-semibold hover:underline"
            >
              Sign in here
            </button>
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-green-900 text-white py-10 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/10">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-green-500 rounded-lg flex items-center justify-center">
                <Leaf className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-black tracking-tight">SkillCycle</span>
            </div>
            <p className="text-green-300 text-xs leading-relaxed max-w-xs">
              Connecting Bangalore's community through sustainable reuse, skill sharing, and Sunday markets.
            </p>
          </div>

          <div className="space-y-3">
            <h5 className="font-bold text-xs uppercase tracking-wider text-green-400">Platform</h5>
            <ul className="space-y-1.5 text-xs text-green-300">
              <li>Sunday Marketplace</li>
              <li>Repair Services</li>
              <li>Skilled Creators</li>
              <li>Personality Assessment</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="font-bold text-xs uppercase tracking-wider text-green-400">Contact</h5>
            <div className="space-y-1.5 text-xs text-green-300">
              <p>📍 Sunday Market, Koramangala, Bangalore</p>
              <p>✉️ support@skillcycle.com</p>
            </div>
          </div>
        </div>
        <div className="max-w-5xl mx-auto pt-6 text-center text-[10px] text-green-400 font-semibold uppercase tracking-wider">
          © {new Date().getFullYear()} SkillCycle · Built for Bangalore's Community
        </div>
      </footer>
    </div>
  );
}
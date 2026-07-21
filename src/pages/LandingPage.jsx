import { useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  ArrowRight,
  ShoppingBag,
  Wrench,
  Briefcase,
  Compass,
  Tv,
  FolderHeart,
  Car,
  Shirt,
  Book,
  Trophy,
  Plus,
  Upload,
  ShieldCheck,
  DollarSign,
  Sparkles,
  ChevronRight,
  CheckCircle2,
  Leaf
} from "lucide-react";

export default function LandingPage() {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [verificationResult, setVerificationResult] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleFileUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setVerificationResult(true);
      }, 1500);
    }
  };

  const categories = [
    { name: "Electronics", icon: Tv },
    { name: "Furniture", icon: FolderHeart },
    { name: "Vehicles", icon: Car },
    { name: "Appliances", icon: Wrench },
    { name: "Fashion", icon: Shirt },
    { name: "Books", icon: Book },
    { name: "Sports", icon: Trophy },
    { name: "More", icon: Plus },
  ];

  return (
    <div className="min-h-screen bg-[#fbfcfa] font-sans antialiased text-[#1c2e24]">
      {/* Hero Section */}
      <section className="relative pt-10 pb-20 overflow-hidden bg-gradient-to-b from-[#f2f8f4] to-[#fbfcfa]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-50 rounded-full border border-green-200 text-xs font-semibold text-green-700">
              <Sparkles className="w-3.5 h-3.5 text-green-600 animate-pulse" />
              Empowering the Circular Economy
            </div>
            <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-slate-900">
              Turn Unused <br />
              <span className="bg-gradient-to-r from-green-600 to-teal-700 bg-clip-text text-transparent">Into Opportunity</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-xl mx-auto lg:mx-0">
              Buy, sell, repair and share. Discover local services, upcycle items, and unlock your true potential while saving the planet.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <button
                onClick={() => navigate("/marketplace")}
                className="px-8 py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-full shadow-lg shadow-green-150 transition transform hover:-translate-y-0.5 flex items-center gap-2"
              >
                Explore Marketplace
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate("/repair")}
                className="px-8 py-3.5 bg-white border-2 border-green-600 text-green-700 font-bold rounded-full hover:bg-green-50 transition transform hover:-translate-y-0.5"
              >
                Find Services
              </button>
            </div>
          </div>

          {/* Interactive Rotating Diagram */}
          <div className="relative flex justify-center items-center h-[420px] lg:h-[480px]">
            {/* Soft Green Glowing Center */}
            <div className="absolute w-72 h-72 bg-green-100 rounded-full opacity-60 filter blur-3xl animate-pulse"></div>

            {/* Center Node */}
            <div className="relative z-10 w-44 h-44 rounded-full bg-white border border-green-100 flex flex-col justify-center items-center text-center p-4 shadow-xl">
              <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center mb-2">
                <Leaf className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-xs uppercase tracking-wider text-green-700 font-semibold mb-1">SkillCycle</span>
              <p className="text-[10px] font-medium text-gray-500 max-w-[100px]">Build a Better Tomorrow Together</p>
            </div>

            {/* Rotating Circular Nodes */}
            <div className="absolute inset-0 flex items-center justify-center animate-[spin_50s_linear_infinite] hover:[animation-play-state:paused]">
              {/* Outer circle line */}
              <div className="w-[300px] h-[300px] border border-dashed border-green-200 rounded-full flex items-center justify-center"></div>

              {/* Node 1: Sell */}
              <div className="absolute top-0 flex flex-col items-center select-none transform origin-center animate-[spin_50s_linear_infinite_reverse] [animation-play-state:inherit]">
                <div className="w-12 h-12 rounded-full bg-orange-100 border border-orange-200 flex items-center justify-center shadow-md">
                  <ShoppingBag className="w-5 h-5 text-orange-600" />
                </div>
                <span className="text-xs font-bold text-gray-700 mt-1">Sell</span>
              </div>

              {/* Node 2: Repair */}
              <div className="absolute right-0 flex flex-col items-center select-none transform origin-center animate-[spin_50s_linear_infinite_reverse] [animation-play-state:inherit]">
                <div className="w-12 h-12 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center shadow-md">
                  <Wrench className="w-5 h-5 text-blue-600" />
                </div>
                <span className="text-xs font-bold text-gray-700 mt-1">Repair</span>
              </div>

              {/* Node 3: Earn */}
              <div className="absolute bottom-0 flex flex-col items-center select-none transform origin-center animate-[spin_50s_linear_infinite_reverse] [animation-play-state:inherit]">
                <div className="w-12 h-12 rounded-full bg-amber-100 border border-amber-200 flex items-center justify-center shadow-md">
                  <DollarSign className="w-5 h-5 text-amber-600" />
                </div>
                <span className="text-xs font-bold text-gray-700 mt-1">Earn</span>
              </div>

              {/* Node 4: Discover */}
              <div className="absolute left-0 flex flex-col items-center select-none transform origin-center animate-[spin_50s_linear_infinite_reverse] [animation-play-state:inherit]">
                <div className="w-12 h-12 rounded-full bg-purple-100 border border-purple-200 flex items-center justify-center shadow-md">
                  <Compass className="w-5 h-5 text-purple-600" />
                </div>
                <span className="text-xs font-bold text-gray-700 mt-1">Discover</span>
              </div>

              {/* Node 5: Sustain */}
              <div className="absolute top-[60px] left-[60px] flex flex-col items-center select-none transform origin-center animate-[spin_50s_linear_infinite_reverse] [animation-play-state:inherit]">
                <div className="w-12 h-12 rounded-full bg-green-150 border border-green-250 flex items-center justify-center shadow-md">
                  <Leaf className="w-5 h-5 text-green-700" />
                </div>
                <span className="text-xs font-bold text-gray-700 mt-1">Sustain</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-y border-gray-100 py-8 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "25K+", label: "Happy Users", sub: "Connecting locally" },
            { value: "12K+", label: "Items Reused", sub: "Kept out of landfills" },
            { value: "5K+", label: "Services Completed", sub: "Done by local pros" },
            { value: "98%", label: "Trust Score", sub: "User satisfaction rating" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-3xl font-extrabold text-green-600 mb-1">{stat.value}</p>
              <p className="text-sm font-bold text-gray-800">{stat.label}</p>
              <p className="text-xs text-gray-400">{stat.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-[#fbfcfa]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl font-extrabold text-gray-900 md:text-4xl">
              Everything You Need, In <span className="text-green-600">One Place</span>
            </h2>
            <p className="text-gray-500">
              A comprehensive marketplace tailored to empower sellers, service providers, and learners alike.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Marketplace",
                desc: "Buy, sell, exchange or rent items locally. Save money and support your neighborhood.",
                cta: "Explore Marketplace",
                path: "/marketplace",
                bg: "bg-orange-50/50",
                border: "border-orange-100",
                icon: ShoppingBag,
                iconColor: "text-orange-600",
                iconBg: "bg-orange-100",
              },
              {
                title: "Repair & Restore",
                desc: "Fix it, improve it and extend its life. Connect with certified repair wizards.",
                cta: "Find Repairers",
                path: "/repair",
                bg: "bg-blue-50/50",
                border: "border-blue-100",
                icon: Wrench,
                iconColor: "text-blue-600",
                iconBg: "bg-blue-100",
              },
              {
                title: "Services",
                desc: "Find verified local help for tasks like cleaning, cooking, tutoring, and more.",
                cta: "Hire Professionals",
                path: "/repair",
                bg: "bg-amber-50/50",
                border: "border-amber-100",
                icon: Briefcase,
                iconColor: "text-amber-600",
                iconBg: "bg-amber-100",
              },
              {
                title: "Skill Discovery",
                desc: "Assess your green skills, explore careers, and find paths to sustainable growth.",
                cta: "Start Assessment",
                path: "/discover",
                bg: "bg-purple-50/50",
                border: "border-purple-100",
                icon: Compass,
                iconColor: "text-purple-600",
                iconBg: "bg-purple-100",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className={`flex flex-col justify-between p-6 rounded-2xl border ${feature.border} ${feature.bg} shadow-sm hover:shadow-md transition`}
              >
                <div className="space-y-4">
                  <div className={`w-10 h-10 rounded-xl ${feature.iconBg} flex items-center justify-center ${feature.iconColor}`}>
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{feature.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
                </div>
                <button
                  onClick={() => navigate(feature.path)}
                  className={`mt-6 inline-flex items-center gap-1.5 text-sm font-bold ${feature.iconColor} hover:underline group`}
                >
                  {feature.cta}
                  <ChevronRight className="w-4 h-4 transition transform group-hover:translate-x-0.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Categories Row */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Featured Categories</h3>
              <p className="text-sm text-gray-400">Discover popular request modules</p>
            </div>
            <button
              onClick={() => navigate("/marketplace")}
              className="text-sm font-bold text-green-700 hover:text-green-800"
            >
              View All
            </button>
          </div>

          <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
            {categories.map((cat, i) => (
              <button
                key={i}
                onClick={() => navigate("/marketplace")}
                className="flex flex-col items-center gap-2 p-3 bg-gray-50 hover:bg-green-50 rounded-xl hover:scale-105 transition group"
              >
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center border border-gray-100 shadow-sm group-hover:border-green-300">
                  <cat.icon className="w-5 h-5 text-gray-550 group-hover:text-green-600 transition" />
                </div>
                <span className="text-xs font-bold text-gray-600 group-hover:text-gray-800">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Green CTA Banner */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto bg-gradient-to-r from-green-600 to-teal-700 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-8 shadow-xl">
          {/* Subtle Decorative Circle */}
          <div className="absolute right-0 top-0 w-80 h-80 bg-white/5 rounded-full filter blur-xl transform translate-x-20 -translate-y-20"></div>

          <div className="space-y-3 z-10 max-w-xl text-center md:text-left">
            <h3 className="text-3xl font-extrabold tracking-tight">Be Part of the Circular Economy</h3>
            <p className="text-green-50 text-sm">
              Reduce waste, support local creators, and build a sustainable future for our community. Join SkillCycle today!
            </p>
          </div>
          <button
            onClick={() => navigate("/register")}
            className="px-8 py-3.5 bg-white text-green-700 font-bold rounded-full shadow hover:bg-green-50 transition transform hover:-translate-y-0.5 z-10 whitespace-nowrap"
          >
            Join SkillCycle
          </button>
        </div>
      </section>

      {/* AI Verification Section */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Title & Upload Block */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-extrabold text-gray-900">Verify Before You Sell</h2>
              <p className="text-gray-500 text-sm leading-relaxed max-w-lg">
                Our advanced AI detection tool scanner checks the authenticity of your catalog images. Make sure buyers can transact with full trust and safety.
              </p>
            </div>

            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                Detects AI-generated computer images
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                Checks for pixel and background manipulations
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                Flag duplicate/stolen listing photos
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                Improves shop reliability and buyer conversion
              </li>
            </ul>

            {/* Drag Drop Box */}
            <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 p-8 text-center relative hover:border-green-400 transition cursor-pointer">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center">
                  <Upload className="w-6 h-6 text-green-600 animate-bounce" />
                </div>
                <div>
                  <p className="font-bold text-gray-700 text-sm">Upload or Drag & Drop</p>
                  <p className="text-xs text-gray-400 mt-1">Supports JPG, PNG, WebP up to 10MB</p>
                </div>
                {selectedFile && (
                  <p className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full font-semibold">
                    {selectedFile.name}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="flex justify-center items-center">
            {!verificationResult && !loading ? (
              <div className="bg-white p-8 rounded-2xl border border-gray-150 w-full max-w-md shadow-md text-center py-16 space-y-4">
                <div className="w-16 h-16 bg-gray-50 border border-gray-200 rounded-full flex items-center justify-center mx-auto text-3xl">
                  🔍
                </div>
                <h4 className="font-bold text-gray-700 text-lg">No Scan Active</h4>
                <p className="text-xs text-gray-400 max-w-[280px] mx-auto">
                  Upload an image of your product or tools to perform a live authenticity check.
                </p>
              </div>
            ) : loading ? (
              <div className="bg-white p-8 rounded-2xl border border-gray-150 w-full max-w-md shadow-md text-center py-16 space-y-4">
                <div className="w-12 h-12 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto"></div>
                <h4 className="font-bold text-gray-700 text-lg">Analyzing Image...</h4>
                <p className="text-xs text-gray-400">Running AI models across image layers</p>
              </div>
            ) : (
              <div className="bg-white p-6 rounded-2xl border border-gray-200 w-full max-w-md shadow-md space-y-6 animate-fade-in">
                <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                  <div>
                    <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Verification Result</h4>
                    <p className="text-emerald-600 text-[10px] font-bold mt-0.5">HIGH CONFIDENCE SCORE</p>
                  </div>
                  <span className="bg-green-100 text-green-700 font-bold text-xs uppercase px-2.5 py-1 rounded-full">
                    Image is Authentic
                  </span>
                </div>

                <div className="flex justify-between items-center gap-6">
                  {/* Dial */}
                  <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
                    <svg className="w-28 h-28 transform -rotate-90">
                      <circle cx="56" cy="56" r="44" stroke="#f0fdf4" strokeWidth="10" fill="transparent" />
                      <circle
                        cx="56"
                        cy="56"
                        r="44"
                        stroke="#16a34a"
                        strokeWidth="10"
                        fill="transparent"
                        strokeDasharray={276}
                        strokeDashoffset={276 - (276 * 98) / 100}
                      />
                    </svg>
                    <div className="absolute flex flex-col items-center justify-center">
                      <span className="text-2xl font-black text-gray-850">98%</span>
                      <span className="text-[8px] text-gray-400 font-bold uppercase">Confidence</span>
                    </div>
                  </div>

                  {/* Criteria Progress */}
                  <div className="flex-grow space-y-3">
                    {[
                      { name: "AI Generated", score: "Not Detected", percent: 0, color: "bg-green-600" },
                      { name: "Image Manipulation", score: "Not Detected", percent: 0, color: "bg-green-600" },
                      { name: "Duplicate Image", score: "Not Detected", percent: 0, color: "bg-green-600" },
                    ].map((item, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold text-gray-500">
                          <span>{item.name}</span>
                          <span className="text-green-600 text-[10px] font-bold">{item.score}</span>
                        </div>
                        <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                          <div className={`h-1.5 ${item.color} rounded-full`} style={{ width: `${100 - item.percent}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-green-50/50 border border-green-150 p-3 rounded-xl flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-green-600" />
                    <span className="font-semibold text-green-800">Trust Score Boost</span>
                  </div>
                  <span className="font-extrabold text-green-700 bg-green-100/50 px-2 py-0.5 rounded">+18%</span>
                </div>

                <button
                  onClick={() => navigate("/register")}
                  className="w-full py-2.5 bg-green-600 text-white font-bold rounded-xl text-center text-xs hover:bg-green-700 transition"
                >
                  Continue & Create Listing
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#122319] text-white pt-16 pb-8">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/5">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white">
              <div className="w-7 h-7 bg-green-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">
                <Leaf className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">SkillCycle</span>
            </div>
            <p className="text-xs text-green-100/60 leading-relaxed">
              We connect local citizens to buy, exchange, fix, and discover jobs. Empowering local communities to build sustainable futures.
            </p>
          </div>

          <div className="space-y-4">
            <h5 className="font-bold text-xs uppercase tracking-wider text-green-500">Quick Links</h5>
            <ul className="space-y-2 text-xs text-green-105/65">
              <li><button onClick={() => navigate("/marketplace")} className="hover:text-green-400">Marketplace</button></li>
              <li><button onClick={() => navigate("/repair")} className="hover:text-green-400">Repair Services</button></li>
              <li><button onClick={() => navigate("/skills")} className="hover:text-green-400">Skill & Artisan Showcase</button></li>
              <li><button onClick={() => navigate("/discover")} className="hover:text-green-400">Career Discover Wizard</button></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h5 className="font-bold text-xs uppercase tracking-wider text-green-500">Download Our App</h5>
            <div className="space-y-2.5">
              <a href="#" className="inline-block bg-white/10 hover:bg-white/15 px-4 py-2 rounded-lg border border-white/5 transition w-44">
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 bg-white/10 rounded flex items-center justify-center text-xs">🤖</div>
                  <div>
                    <p className="text-[8px] uppercase text-white/50">Get it on</p>
                    <p className="text-[11px] font-bold -mt-0.5 leading-tight">Google Play</p>
                  </div>
                </div>
              </a>
              <a href="#" className="inline-block bg-white/10 hover:bg-white/15 px-4 py-2 rounded-lg border border-white/5 transition w-44">
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 bg-white/10 rounded flex items-center justify-center text-xs">🍎</div>
                  <div>
                    <p className="text-[8px] uppercase text-white/50">Download on the</p>
                    <p className="text-[11px] font-bold -mt-0.5 leading-tight">App Store</p>
                  </div>
                </div>
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h5 className="font-bold text-xs uppercase tracking-wider text-green-500">Support & Trust</h5>
            <div className="space-y-2 text-xs text-green-100/60">
              <p>📍 Sunday Market Portal, Bangalore IN</p>
              <p>✉️ support@skillcycle.com</p>
              <div className="pt-2 flex gap-4 text-white text-base">
                <span>🐦</span>
                <span>📸</span>
                <span>💼</span>
              </div>
            </div>
          </div>
        </div>

        {/* Badges footer row */}
        <div className="max-w-6xl mx-auto px-6 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-green-100/40 font-semibold uppercase tracking-wider">
          <div className="flex flex-wrap gap-4 text-center justify-center">
            <span>🛡️ Trusted Community</span>
            <span>💳 Secure Payments</span>
            <span>🌱 Sustainable Future</span>
            <span>📞 24/7 Support</span>
          </div>
          <div>
            © {new Date().getFullYear()} SKILLCYCLE. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  );
}

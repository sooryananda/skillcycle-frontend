import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle,
    Award,
    HelpCircle
} from "lucide-react";

const steps = [
    { id: 1, label: "About You" },
    { id: 2, label: "Interests" },
    { id: 3, label: "Skills" },
    { id: 4, label: "Personality" },
    { id: 5, label: "Work Style" },
    { id: 6, label: "Results" }
];

export default function Discover() {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(4); // default on Step 4: Personality to showcase the progress dial
    const [personalityAnswer, setPersonalityAnswer] = useState("Agree");

    // Multi-choice selection list for Personality
    const personalityOptions = [
        "Strongly Agree",
        "Agree",
        "Neutral",
        "Disagree",
        "Strongly Disagree"
    ];

    const handleNext = () => {
        if (currentStep < 6) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handlePrev = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const currentProgressPercent = Math.round(((currentStep - 1) / 5) * 100);

    // Suggested careers data on step 6
    const matchedCareers = [
        { title: "Electronic Upcycler", desc: "Inspects, repairs, and repackages discard electronics for the circular marketplace.", match: "97% Match" },
        { title: "Renewable Energy Operator", desc: "Manages solar and micro-wind energy slots in municipal communities.", match: "89% Match" },
        { title: "Upcycled Clothing Designer", desc: "Mends textiles and designs patch-work fashion items from donated clothing.", match: "82% Match" }
    ];

    return (
        <div className="min-h-screen bg-slate-50 antialiased text-[#1c2e24] flex flex-col md:flex-row">
            {/* Sidebar step indicators (left side) */}
            <aside className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-slate-200 p-6 space-y-6 shrink-0 md:sticky md:top-[62px] md:h-[calc(100vh-62px)] select-none">
                <div className="space-y-1">
                    <h2 className="text-xl font-extrabold text-slate-800">Skill Discovery</h2>
                    <p className="text-gray-400 text-[10px] font-semibold uppercase tracking-wider">Discover your strengths & paths</p>
                </div>

                <nav className="space-y-3.5">
                    {steps.map((step) => {
                        const isCompleted = step.id < currentStep;
                        const isActive = step.id === currentStep;

                        return (
                            <div
                                key={step.id}
                                className="flex items-center gap-3"
                            >
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition shrink-0 ${isCompleted
                                    ? "bg-green-600 text-white"
                                    : isActive
                                        ? "bg-green-100 text-green-700 border border-green-300"
                                        : "bg-slate-50 text-gray-400 border border-slate-200"
                                    }`}>
                                    {isCompleted ? "✓" : step.id}
                                </div>
                                <span className={`text-xs font-bold transition ${isActive ? "text-green-755 font-extrabold" : isCompleted ? "text-gray-600" : "text-gray-400"
                                    }`}>
                                    {step.label}
                                </span>
                            </div>
                        );
                    })}
                </nav>

                <div className="pt-6 border-t border-slate-100 text-slate-400 text-[10px] leading-normal font-medium">
                    💡 Our assessment suggests vocational, repair, and eco-friendly careers matched to your work style.
                </div>
            </aside>

            {/* Main wizard workspace */}
            <main className="flex-1 p-6 md:p-10 lg:p-12 max-w-4xl mx-auto flex flex-col lg:flex-row gap-10 items-stretch select-auto">
                {/* Left container: The active step questions */}
                <div className="flex-1 bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col justify-between space-y-6 min-h-[460px]">
                    <div>
                        <div className="flex justify-between items-center pb-3 border-b border-gray-50">
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                QUESTIONNAIRE · STEP {currentStep} OF 6
                            </span>
                            <button
                                onClick={() => navigate("/dashboard")}
                                className="text-xs font-bold text-gray-400 hover:text-green-600"
                            >
                                Exit Wizard
                            </button>
                        </div>

                        {/* Render Wizard Steps */}
                        {currentStep === 1 && (
                            <div className="space-y-4 pt-4">
                                <h3 className="font-extrabold text-slate-800 text-lg">About You</h3>
                                <p className="text-gray-400 text-xs mt-1">Let's start with your location & experience.</p>
                                <div className="space-y-3 pt-2">
                                    <input type="text" placeholder="Preferred working region (e.g. Pune)" className="w-full border border-gray-250 rounded-xl px-4 py-2 text-xs focus:ring-2 focus:ring-green-400 focus:outline-none" />
                                    <select className="w-full border border-gray-250 rounded-xl px-4 py-2 text-xs focus:ring-2 focus:ring-green-400 focus:outline-none bg-white">
                                        <option>Experience Level: Beginner (0-1 Years)</option>
                                        <option>Experience Level: Intermediate (1-3 Years)</option>
                                        <option>Experience Level: Experienced (3+ Years)</option>
                                    </select>
                                </div>
                            </div>
                        )}

                        {currentStep === 2 && (
                            <div className="space-y-4 pt-4">
                                <h3 className="font-extrabold text-slate-800 text-lg">Interests</h3>
                                <p className="text-gray-400 text-xs mt-1">Select the sectors that excite you the most.</p>
                                <div className="grid grid-cols-2 gap-2 pt-2">
                                    {["Electronics Mending", "Organic Food Prep", "Textile Upcycling", "Solar Panel Mending", "Community Volunteering"].map((int, i) => (
                                        <label key={i} className="flex items-center gap-2.5 p-3 border border-gray-150 rounded-xl hover:border-green-300 transition text-xs font-bold cursor-pointer">
                                            <input type="checkbox" className="w-4 h-4 rounded text-green-600 focus:ring-green-400" />
                                            <span>{int}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        )}

                        {currentStep === 3 && (
                            <div className="space-y-4 pt-4">
                                <h3 className="font-extrabold text-slate-800 text-lg">Skills</h3>
                                <p className="text-gray-400 text-xs mt-1">What tools or methodologies do you have experience with?</p>
                                <div className="grid grid-cols-2 gap-2 pt-2">
                                    {["Soldering Iron", "Sewing Machine", "Hand Drill", "Graphic Design", "Carpentry Tools"].map((sk, i) => (
                                        <label key={i} className="flex items-center gap-2.5 p-3 border border-gray-150 rounded-xl hover:border-green-300 transition text-xs font-bold cursor-pointer">
                                            <input type="checkbox" className="w-4 h-4 rounded text-green-600 focus:ring-green-400" />
                                            <span>{sk}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        )}

                        {currentStep === 4 && (
                            <div className="space-y-4 pt-4">
                                <h3 className="font-extrabold text-slate-800 text-lg">Personality Assessment</h3>
                                <p className="text-gray-500 text-xs mt-1 leading-normal">
                                    "I enjoy taking things apart, understanding how they operate internally, and putting them back together."
                                </p>

                                <div className="space-y-2 pt-2">
                                    {personalityOptions.map((opt) => {
                                        const isSelected = personalityAnswer === opt;
                                        return (
                                            <label
                                                key={opt}
                                                onClick={() => setPersonalityAnswer(opt)}
                                                className={`flex items-center justify-between p-3.5 border rounded-xl transition duration-150 cursor-pointer text-xs font-bold ${isSelected
                                                    ? "bg-green-50/50 border-green-500 text-green-700"
                                                    : "border-gray-200 hover:border-green-300 text-gray-600"
                                                    }`}
                                            >
                                                <span>{opt}</span>
                                                <input
                                                    type="radio"
                                                    name="personality"
                                                    value={opt}
                                                    checked={isSelected}
                                                    onChange={() => { }}
                                                    className="w-4 h-4 text-green-600 focus:ring-green-400 focus:ring-offset-0 border-gray-300 cursor-pointer"
                                                />
                                            </label>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {currentStep === 5 && (
                            <div className="space-y-4 pt-4">
                                <h3 className="font-extrabold text-slate-800 text-lg">Work Style</h3>
                                <p className="text-gray-400 text-xs mt-1">Select your preferred workplace setting.</p>
                                <div className="space-y-2 pt-2">
                                    {["Independent / Self-employed repairer", "Physical collaborative workshops", "Large logistics recycling plants"].map((style, i) => (
                                        <label key={i} className="flex items-center gap-3 p-3 border border-gray-150 rounded-xl hover:border-green-300 transition text-xs font-bold cursor-pointer">
                                            <input type="radio" name="workstyle" className="w-4 h-4 text-green-600" />
                                            <span>{style}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        )}

                        {currentStep === 6 && (
                            <div className="space-y-4 pt-4">
                                <h3 className="font-extrabold text-slate-800 text-lg flex items-center gap-2">
                                    <Award className="w-5 h-5 text-green-600" />
                                    Your Match Results
                                </h3>
                                <p className="text-gray-500 text-xs mt-1 leading-normal">
                                    Based on your responses, we've identified the following circular economy career pathways that match your talents.
                                </p>

                                <div className="space-y-3 pt-2">
                                    {matchedCareers.map((car, idx) => (
                                        <div
                                            key={idx}
                                            className="border border-gray-200 rounded-xl p-4 bg-slate-50/50 flex justify-between items-start gap-4 hover:border-green-300 transition"
                                        >
                                            <div className="space-y-1">
                                                <h4 className="font-bold text-slate-800 text-xs">{car.title}</h4>
                                                <p className="text-gray-400 text-[10px] leading-relaxed">{car.desc}</p>
                                            </div>
                                            <span className="bg-green-105 text-green-700 font-extrabold text-[9px] uppercase tracking-wide px-2 py-0.5 rounded-full shrink-0">
                                                {car.match}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Navigation Controls */}
                    <div className="flex gap-4 pt-4 border-t border-gray-50">
                        <button
                            onClick={handlePrev}
                            disabled={currentStep === 1}
                            className="flex-1 py-3 bg-white border border-gray-200 hover:bg-slate-50 disabled:opacity-40 text-gray-650 font-bold rounded-xl text-center text-xs transition cursor-pointer flex items-center justify-center gap-1.5"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Previous
                        </button>
                        <button
                            onClick={currentStep === 6 ? () => navigate("/dashboard") : handleNext}
                            className="flex-1 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl text-center text-xs transition cursor-pointer flex items-center justify-center gap-1.5 shadow-md shadow-green-150"
                        >
                            {currentStep === 6 ? "Done & Dashboard" : "Next Step"}
                            {currentStep < 6 && <ArrowRight className="w-4 h-4" />}
                        </button>
                    </div>
                </div>

                {/* Right container: Assessment Progress */}
                <div className="w-full lg:w-72 space-y-6">
                    {/* Progress Circular Panel */}
                    <div className="bg-white border border-slate-205 rounded-3xl p-6 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
                        <p className="text-gray-450 text-[10px] font-bold uppercase tracking-wider">Assessment Progress</p>

                        {/* The circular slider / dial indicator */}
                        <div className="relative w-36 h-36 flex items-center justify-center">
                            <svg className="w-36 h-36 transform -rotate-90">
                                <circle cx="72" cy="72" r="56" stroke="#f0fdf4" strokeWidth="11" fill="transparent" />
                                <circle
                                    cx="72"
                                    cy="72"
                                    r="56"
                                    stroke="#16a34a"
                                    strokeWidth="11"
                                    fill="transparent"
                                    strokeDasharray={352}
                                    strokeDashoffset={352 - (352 * currentProgressPercent) / 100}
                                    className="transition-all duration-300"
                                />
                            </svg>
                            <div className="absolute flex flex-col items-center">
                                <span className="text-3xl font-black text-slate-800">{currentProgressPercent}%</span>
                                <span className="text-[9px] text-gray-400 font-bold uppercase">Completed</span>
                            </div>
                        </div>

                        <p className="text-[10px] text-gray-400 leading-normal max-w-[180px]">
                            Complete all questions. Your answers will generate a customized public skills badge on your profile.
                        </p>
                    </div>

                    {/* Help Banner Panel */}
                    <div className="bg-green-50/50 border border-green-100 rounded-3xl p-5 shadow-xs space-y-3">
                        <div className="flex items-center gap-2">
                            <HelpCircle className="w-4 h-4 text-green-600" />
                            <h4 className="font-extrabold text-green-800 text-xs">Why this helps?</h4>
                        </div>
                        <ul className="space-y-2 text-[10px] text-green-755 font-semibold leading-relaxed">
                            <li className="flex items-start gap-1.5">
                                <CheckCircle className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                                Discover hidden vocational strengths
                            </li>
                            <li className="flex items-start gap-1.5">
                                <CheckCircle className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                                Match with upcoming local market slots
                            </li>
                            <li className="flex items-start gap-1.5">
                                <CheckCircle className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                                Get badges validating your expertise
                            </li>
                        </ul>
                    </div>
                </div>
            </main>
        </div>
    );
}

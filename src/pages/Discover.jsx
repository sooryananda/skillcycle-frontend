import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import {
  ArrowRight, ArrowLeft, RotateCcw, Sparkles,
  CheckCircle, ChevronRight, Zap
} from "lucide-react";

// ── Config ──────────────────────────────────────────────
const EDUCATION_OPTIONS = [
  { value: "high_school", label: "High School" },
  { value: "diploma", label: "Diploma" },
  { value: "graduate", label: "Graduate" },
  { value: "postgraduate", label: "Postgraduate" },
  { value: "other", label: "Other" },
];

const EXPERIENCE_OPTIONS = [
  { value: "none", label: "No experience yet" },
  { value: "less_than_1", label: "Less than 1 year" },
  { value: "1_to_3", label: "1 – 3 years" },
  { value: "3_plus", label: "3+ years" },
];

const SKILL_OPTIONS = [
  "Painting", "Cooking", "Baking", "Sewing", "Knitting", "Coding",
  "Writing", "Design", "Repair", "Electronics", "Carpentry",
  "Teaching", "Gardening", "Photography", "Handmade Crafts",
  "Jewellery Making", "Woodwork", "Tailoring", "Drawing",
];

const INTEREST_OPTIONS = [
  "Art", "Food", "Technology", "Gardening", "Fashion", "Education",
  "Community Service", "Business", "Music", "Outdoors",
  "Environment", "Crafts", "Animals", "Health & Wellness",
];

const STEPS = [
  { key: "education", title: "What is your education level?", desc: "This helps us match you to relevant opportunities." },
  { key: "skills", title: "What are your skills?", desc: "Select all that apply — even if you're just a beginner." },
  { key: "interests", title: "What are you interested in?", desc: "These reveal what you enjoy — not just what you can do." },
  { key: "experience", title: "How much work experience do you have?", desc: "In any field, paid or unpaid." },
  { key: "hobbies", title: "Any hobbies or other activities?", desc: "Optional but helps sharpen your match. Comma separated." },
];

const DIMENSION_COLORS = {
  creative: { bg: "bg-purple-100", text: "text-purple-700", bar: "bg-purple-500" },
  technical: { bg: "bg-blue-100", text: "text-blue-700", bar: "bg-blue-500" },
  social: { bg: "bg-green-100", text: "text-green-700", bar: "bg-green-500" },
  entrepreneurial: { bg: "bg-orange-100", text: "text-orange-700", bar: "bg-orange-500" },
  physical: { bg: "bg-red-100", text: "text-red-700", bar: "bg-red-500" },
};

const DIMENSION_LABELS = {
  creative: "Creative & Artistic",
  technical: "Technical & Analytical",
  social: "Social & People-Oriented",
  entrepreneurial: "Entrepreneurial & Business",
  physical: "Hands-On & Physical",
};

function toggleValue(list, value) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

// ── Progress bar ────────────────────────────────────────
function ProgressBar({ current, total }) {
  const pct = Math.round(((current) / total) * 100);
  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
          Step {current} of {total}
        </span>
        <span className="text-xs font-bold text-green-700">{pct}% complete</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
        <div
          className="h-full bg-green-600 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

// ── Personality Profile Chart ────────────────────────────
function PersonalityChart({ dimensions }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm space-y-3">
      <p className="text-xs font-extrabold text-gray-500 uppercase tracking-wider mb-3">
        Your Personality Profile
      </p>
      {Object.entries(dimensions).map(([dim, score]) => {
        const colors = DIMENSION_COLORS[dim] || DIMENSION_COLORS.creative;
        const label = DIMENSION_LABELS[dim] || dim;
        const pct = Math.round(score * 100);
        return (
          <div key={dim}>
            <div className="flex justify-between items-center mb-1">
              <span className={`text-xs font-bold ${colors.text}`}>{label}</span>
              <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${colors.bg} ${colors.text}`}>
                {pct}%
              </span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-700 ${colors.bar}`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Result Card ──────────────────────────────────────────
function ResultCard({ rec, rank, onAction }) {
  const isTop = rank === 1;
  return (
    <div className={`bg-white border rounded-2xl p-5 shadow-sm transition hover:shadow-md ${
      isTop ? "border-green-300 ring-1 ring-green-200" : "border-gray-100"
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-2xl ${
            isTop ? "bg-green-50" : "bg-gray-50"
          }`}>
            {rec.emoji || "⭐"}
          </div>
          <div>
            <div className="flex items-center gap-2">
              {isTop && (
                <span className="text-[10px] font-extrabold bg-green-600 text-white px-2 py-0.5 rounded-full">
                  Best Match
                </span>
              )}
              <span className="text-[10px] font-bold text-gray-400">#{rank}</span>
            </div>
            <h3 className="font-extrabold text-gray-800 text-sm mt-0.5">{rec.title}</h3>
          </div>
        </div>

        {/* Match score */}
        <div className="text-right shrink-0">
          <div className={`text-xl font-black ${isTop ? "text-green-600" : "text-gray-700"}`}>
            {rec.match_score}%
          </div>
          <div className="text-[9px] text-gray-400 font-semibold uppercase">match</div>
        </div>
      </div>

      <p className="text-xs text-gray-500 leading-relaxed mb-3">{rec.description}</p>

      {/* Score breakdown */}
      <div className="flex gap-2 mb-3">
        <span className="text-[10px] bg-blue-50 text-blue-600 font-bold px-2 py-0.5 rounded-full">
          🎯 {rec.tag_match}% skill match
        </span>
        <span className="text-[10px] bg-purple-50 text-purple-600 font-bold px-2 py-0.5 rounded-full">
          🧠 {rec.dimension_match}% personality fit
        </span>
      </div>

      {/* Matched tags */}
      {rec.matched_tags?.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {rec.matched_tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] bg-gray-50 border border-gray-200 text-gray-500 px-2 py-0.5 rounded-full font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Action button */}
      <button
        onClick={() => onAction(rec.action_url)}
        className={`w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-bold transition ${
          isTop
            ? "bg-green-700 text-white hover:bg-green-800"
            : "bg-gray-50 text-gray-700 border border-gray-200 hover:border-green-400 hover:text-green-700"
        }`}
      >
        {rec.action}
        <ArrowRight className="w-3.5 h-3.5" />
      </button>

      <p className="text-[10px] text-gray-400 text-center mt-2">
        ⏱ {rec.time_to_start}
      </p>
    </div>
  );
}

// ── Main Component ───────────────────────────────────────
export default function Discover() {
  const navigate = useNavigate();
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({
    education: "",
    skills: [],
    interests: [],
    experience: "",
    hobbiesText: "",
  });
  const [screen, setScreen] = useState("form"); // form | loading | results | error
  const [results, setResults] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const currentStep = STEPS[stepIndex];
  const isLastStep = stepIndex === STEPS.length - 1;

  const isStepValid = () => {
    switch (currentStep.key) {
      case "education": return Boolean(answers.education);
      case "skills": return answers.skills.length > 0;
      case "interests": return answers.interests.length > 0;
      case "experience": return Boolean(answers.experience);
      case "hobbies": return true;
      default: return true;
    }
  };

  const handleNext = async () => {
    if (!isStepValid()) return;
    if (isLastStep) {
      await handleSubmit();
    } else {
      setStepIndex((i) => i + 1);
    }
  };

  const handleSubmit = async () => {
    setScreen("loading");
    const hobbies = answers.hobbiesText
      .split(",")
      .map((h) => h.trim())
      .filter(Boolean);

    try {
      const res = await API.post("/api/assess", {
        education: answers.education,
        skills: answers.skills,
        interests: answers.interests,
        experience: answers.experience,
        hobbies,
      });
      setResults(res.data);
      setScreen("results");
    } catch (err) {
      setErrorMsg("Could not reach the assessment service. Make sure the AI server is running.");
      setScreen("error");
    }
  };

  const handleRetake = () => {
    setAnswers({ education: "", skills: [], interests: [], experience: "", hobbiesText: "" });
    setStepIndex(0);
    setResults(null);
    setScreen("form");
  };

  // ── LOADING ──
  if (screen === "loading") {
    return (
      <div className="p-6 max-w-xl mx-auto flex items-center justify-center min-h-96">
        <div className="text-center space-y-4">
          <div className="w-14 h-14 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto" />
          <p className="font-extrabold text-gray-700">Analyzing your profile...</p>
          <p className="text-xs text-gray-400">Running personality dimension scoring and opportunity matching</p>
        </div>
      </div>
    );
  }

  // ── ERROR ──
  if (screen === "error") {
    return (
      <div className="p-6 max-w-xl mx-auto">
        <div className="bg-white border border-red-200 rounded-2xl p-8 text-center shadow-sm">
          <p className="text-4xl mb-4">⚠️</p>
          <h3 className="font-extrabold text-gray-800 mb-2">Something went wrong</h3>
          <p className="text-xs text-gray-500 mb-6">{errorMsg}</p>
          <button
            onClick={handleRetake}
            className="bg-green-700 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-green-800 transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // ── RESULTS ──
  if (screen === "results" && results) {
    const { recommendations, user_profile } = results;
    return (
      <div className="p-6 max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-gray-800">Your Skill Matches</h2>
            <p className="text-gray-500 text-sm mt-1">
              Based on your {user_profile?.total_tags_analyzed || 0} skill and interest tags
            </p>
          </div>
          <button
            onClick={handleRetake}
            className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-green-700 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Retake
          </button>
        </div>

        {/* Dominant personality */}
        {user_profile?.dominant_label && (
          <div className="bg-green-700 text-white rounded-2xl p-5 flex items-center gap-4">
            <div className="w-12 h-12 bg-white/15 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold opacity-70 uppercase tracking-wider">Your dominant personality type</p>
              <p className="text-lg font-extrabold mt-0.5">{user_profile.dominant_label}</p>
              <p className="text-xs text-green-200 mt-0.5">
                This shapes which opportunities suit you most
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left — personality chart */}
          <div className="lg:col-span-1">
            {user_profile?.dimensions && (
              <PersonalityChart dimensions={user_profile.dimensions} />
            )}
          </div>

          {/* Right — results */}
          <div className="lg:col-span-2 space-y-4">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              {recommendations.length} opportunities matched
            </p>
            {recommendations.map((rec, i) => (
              <ResultCard
                key={rec.opportunity_id}
                rec={rec}
                rank={i + 1}
                onAction={(url) => navigate(url)}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── FORM ──
  return (
    <div className="p-6 max-w-xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-black text-gray-800">Skill Discovery</h2>
        <p className="text-gray-500 text-sm mt-1">
          Answer 5 questions and we'll match you to opportunities at SkillCycle.
        </p>
      </div>

      <ProgressBar current={stepIndex + 1} total={STEPS.length} />

      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-5">
        <div>
          <h3 className="font-extrabold text-gray-800 text-lg">{currentStep.title}</h3>
          <p className="text-gray-400 text-xs mt-1">{currentStep.desc}</p>
        </div>

        {/* Education */}
        {currentStep.key === "education" && (
          <div className="flex flex-wrap gap-2">
            {EDUCATION_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setAnswers((a) => ({ ...a, education: opt.value }))}
                className={`px-4 py-2 rounded-xl text-sm font-bold border transition ${
                  answers.education === opt.value
                    ? "bg-green-700 text-white border-green-700"
                    : "bg-white text-gray-600 border-gray-200 hover:border-green-400"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}

        {/* Skills */}
        {currentStep.key === "skills" && (
          <div className="flex flex-wrap gap-2">
            {SKILL_OPTIONS.map((skill) => {
              const selected = answers.skills.includes(skill);
              return (
                <button
                  key={skill}
                  onClick={() => setAnswers((a) => ({ ...a, skills: toggleValue(a.skills, skill) }))}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                    selected
                      ? "bg-green-700 text-white border-green-700"
                      : "bg-white text-gray-600 border-gray-200 hover:border-green-400"
                  }`}
                >
                  {selected && <CheckCircle className="w-3 h-3 inline mr-1" />}
                  {skill}
                </button>
              );
            })}
          </div>
        )}

        {/* Interests */}
        {currentStep.key === "interests" && (
          <div className="flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map((interest) => {
              const selected = answers.interests.includes(interest);
              return (
                <button
                  key={interest}
                  onClick={() => setAnswers((a) => ({ ...a, interests: toggleValue(a.interests, interest) }))}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                    selected
                      ? "bg-purple-600 text-white border-purple-600"
                      : "bg-white text-gray-600 border-gray-200 hover:border-purple-400"
                  }`}
                >
                  {selected && <CheckCircle className="w-3 h-3 inline mr-1" />}
                  {interest}
                </button>
              );
            })}
          </div>
        )}

        {/* Experience */}
        {currentStep.key === "experience" && (
          <div className="space-y-2">
            {EXPERIENCE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setAnswers((a) => ({ ...a, experience: opt.value }))}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold border transition flex items-center justify-between ${
                  answers.experience === opt.value
                    ? "bg-green-700 text-white border-green-700"
                    : "bg-white text-gray-600 border-gray-200 hover:border-green-400"
                }`}
              >
                {opt.label}
                {answers.experience === opt.value && <CheckCircle className="w-4 h-4" />}
              </button>
            ))}
          </div>
        )}

        {/* Hobbies */}
        {currentStep.key === "hobbies" && (
          <div className="space-y-3">
            <textarea
              placeholder="e.g. knitting, baking, birdwatching (comma separated)"
              value={answers.hobbiesText}
              onChange={(e) => setAnswers((a) => ({ ...a, hobbiesText: e.target.value }))}
              rows={3}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
            />
            <p className="text-xs text-gray-400">
              Optional — the more you share, the more accurate your match.
            </p>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between items-center pt-2">
          <button
            onClick={() => setStepIndex((i) => i - 1)}
            disabled={stepIndex === 0}
            className="flex items-center gap-1.5 text-sm font-bold text-gray-400 hover:text-gray-600 disabled:opacity-30 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <button
            onClick={handleNext}
            disabled={!isStepValid()}
            className="flex items-center gap-1.5 bg-green-700 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-green-800 disabled:opacity-40 transition"
          >
            {isLastStep ? "See My Matches" : "Next"}
            {isLastStep ? <Sparkles className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
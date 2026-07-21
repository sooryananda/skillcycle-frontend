import { useState } from "react";
import {
  EDUCATION_OPTIONS,
  EXPERIENCE_OPTIONS,
  SKILL_OPTIONS,
  INTEREST_OPTIONS,
  STEPS,
} from "./questionnaireConfig";

// Toggles a value in/out of an array (used for multi-select chips)
function toggleValue(list, value) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

export default function AssessmentForm({ onSubmit }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({
    education: "",
    skills: [],
    interests: [],
    experience: "",
    hobbiesText: "",
  });

  const currentStep = STEPS[stepIndex];
  const isLastStep = stepIndex === STEPS.length - 1;

  const isCurrentStepValid = () => {
    switch (currentStep.key) {
      case "education":
        return Boolean(answers.education);
      case "skills":
        return answers.skills.length > 0;
      case "interests":
        return answers.interests.length > 0;
      case "experience":
        return Boolean(answers.experience);
      case "hobbies":
        return true; // optional
      default:
        return true;
    }
  };

  const goNext = () => {
    if (!isCurrentStepValid()) return;
    if (isLastStep) {
      const hobbies = answers.hobbiesText
        .split(",")
        .map((h) => h.trim())
        .filter(Boolean);
      onSubmit({
        education: answers.education,
        skills: answers.skills,
        interests: answers.interests,
        experience: answers.experience,
        hobbies,
      });
    } else {
      setStepIndex((i) => i + 1);
    }
  };

  const goBack = () => {
    if (stepIndex > 0) setStepIndex((i) => i - 1);
  };

  return (
    <div className="stall-card">
      <div className="stall-tag">Step {stepIndex + 1} of {STEPS.length}</div>
      <h2 className="step-title">{currentStep.title}</h2>

      {currentStep.key === "education" && (
        <div className="option-grid">
          {EDUCATION_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={`chip ${answers.education === opt.value ? "chip-selected" : ""}`}
              onClick={() => setAnswers((a) => ({ ...a, education: opt.value }))}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      {currentStep.key === "skills" && (
        <div className="option-grid">
          {SKILL_OPTIONS.map((skill) => (
            <button
              key={skill}
              type="button"
              className={`chip ${answers.skills.includes(skill) ? "chip-selected" : ""}`}
              onClick={() => setAnswers((a) => ({ ...a, skills: toggleValue(a.skills, skill) }))}
            >
              {skill}
            </button>
          ))}
        </div>
      )}

      {currentStep.key === "interests" && (
        <div className="option-grid">
          {INTEREST_OPTIONS.map((interest) => (
            <button
              key={interest}
              type="button"
              className={`chip ${answers.interests.includes(interest) ? "chip-selected" : ""}`}
              onClick={() =>
                setAnswers((a) => ({ ...a, interests: toggleValue(a.interests, interest) }))
              }
            >
              {interest}
            </button>
          ))}
        </div>
      )}

      {currentStep.key === "experience" && (
        <div className="option-grid">
          {EXPERIENCE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={`chip ${answers.experience === opt.value ? "chip-selected" : ""}`}
              onClick={() => setAnswers((a) => ({ ...a, experience: opt.value }))}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      {currentStep.key === "hobbies" && (
        <div className="hobby-input-wrap">
          <textarea
            className="hobby-input"
            placeholder="e.g. knitting, baking, birdwatching (comma separated)"
            value={answers.hobbiesText}
            onChange={(e) => setAnswers((a) => ({ ...a, hobbiesText: e.target.value }))}
            rows={3}
          />
          <p className="hint-text">Optional — helps sharpen your match.</p>
        </div>
      )}

      <div className="nav-row">
        <button type="button" className="btn btn-ghost" onClick={goBack} disabled={stepIndex === 0}>
          Back
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={goNext}
          disabled={!isCurrentStepValid()}
        >
          {isLastStep ? "See My Matches" : "Next"}
        </button>
      </div>
    </div>
  );
}

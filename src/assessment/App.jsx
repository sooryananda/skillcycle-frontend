import { useState } from "react";
import AssessmentForm from "./AssessmentForm";
import ResultsView from "./ResultsView";
import { submitAssessment } from "./apiClient";
import "./styles.css";

// Simple screen states for this standalone module.
const SCREENS = {
  FORM: "form",
  LOADING: "loading",
  RESULTS: "results",
  ERROR: "error",
};

export default function App() {
  const [screen, setScreen] = useState(SCREENS.FORM);
  const [recommendations, setRecommendations] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (answers) => {
    setScreen(SCREENS.LOADING);
    try {
      const data = await submitAssessment(answers);
      setRecommendations(data.recommendations);
      setScreen(SCREENS.RESULTS);
    } catch (err) {
      setErrorMessage(
        "Couldn't reach the assessment service. Make sure the backend is running on port 8001."
      );
      setScreen(SCREENS.ERROR);
    }
  };

  const handleRetake = () => {
    setRecommendations([]);
    setScreen(SCREENS.FORM);
  };

  return (
    <div className="skill-assessment-page">
      <div className="page-wrap">
        <header className="page-header">
          <div className="brand-tag">SkillCycle</div>
          <h1 className="page-title">Find Your Flea Market Opportunity</h1>
          <p className="page-subtitle">
            Answer a few questions and we'll match you to ways you can earn from
            what you already know and love doing.
          </p>
        </header>

        <main className="page-main">
          {screen === SCREENS.FORM && <AssessmentForm onSubmit={handleSubmit} />}

          {screen === SCREENS.LOADING && (
            <div className="stall-card loading-card">
              <p>Matching you to opportunities...</p>
            </div>
          )}

          {screen === SCREENS.RESULTS && (
            <ResultsView recommendations={recommendations} onRetake={handleRetake} />
          )}

          {screen === SCREENS.ERROR && (
            <div className="stall-card">
              <h2 className="step-title">Something went wrong</h2>
              <p className="hint-text">{errorMessage}</p>
              <button type="button" className="btn btn-primary" onClick={handleRetake}>
                Try Again
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

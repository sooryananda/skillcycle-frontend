export default function ResultsView({ recommendations, onRetake }) {
  if (!recommendations || recommendations.length === 0) {
    return (
      <div className="stall-card">
        <h2 className="step-title">No strong matches yet</h2>
        <p className="hint-text">Try selecting a few more skills, interests, or hobbies.</p>
        <button type="button" className="btn btn-primary" onClick={onRetake}>
          Retake Assessment
        </button>
      </div>
    );
  }

  return (
    <div className="results-wrap">
      <div className="stall-tag">Your Matches</div>
      <h2 className="step-title">Opportunities picked for you</h2>

      <div className="results-list">
        {recommendations.map((rec, idx) => (
          <div className="result-card" key={rec.opportunity_id}>
            <div className="result-rank">#{idx + 1}</div>
            <div className="result-body">
              <div className="result-header">
                <h3 className="result-title">{rec.title}</h3>
                <span className="match-badge">{rec.match_score}% match</span>
              </div>
              <p className="result-desc">{rec.description}</p>
              {rec.matched_tags.length > 0 && (
                <div className="tag-row">
                  {rec.matched_tags.map((tag) => (
                    <span className="mini-tag" key={tag}>{tag}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <button type="button" className="btn btn-ghost retake-btn" onClick={onRetake}>
        Retake Assessment
      </button>
    </div>
  );
}

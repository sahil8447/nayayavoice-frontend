function RightPanel({ aiText, history, score, source, interruptAI }) {
  return (
    <aside className="right-panel">
      <section className="right-card ai-card">
        <h3>🤖 AI Lawyer’s Argument</h3>
        <p>{aiText || "AI rebuttal will appear here after your argument."}</p>

        {aiText && (
          <button className="outline-btn" onClick={() => speechSynthesis.speak(new SpeechSynthesisUtterance(aiText))}>
            🔊 Play Again
          </button>
        )}

        <button className="danger-btn small-btn" onClick={interruptAI}>
          ✋ Interrupt AI
        </button>
      </section>

      <section className="right-card history-card">
        <h3>Debate History</h3>

        {history.length === 0 ? (
          <p className="muted">No turns yet.</p>
        ) : (
          history.slice(-3).map((turn, index) => (
            <div className="history-item" key={index}>
              <b>You:</b> {turn.user}
              <br />
              <b>AI:</b> {turn.ai}
            </div>
          ))
        )}
      </section>

      <section className="right-card">
        <h3>⚖ Live Score</h3>

        <ScoreLine label="Legal Accuracy" value={score === "-" ? 80 : Number(score) * 2} />
        <ScoreLine label="Logic & Reasoning" value={78} />
        <ScoreLine label="Clarity" value={72} />
        <ScoreLine label="Rebuttal Strength" value={82} />

        <div className="total-score">
          <span>Total Score</span>
          <strong>{score}</strong>
        </div>

        <p className="source-line">Source: {source}</p>
      </section>
    </aside>
  );
}

function ScoreLine({ label, value }) {
  const safeValue = Math.min(100, Math.max(0, value || 0));

  return (
    <div className="score-line">
      <div>
        <span>{label}</span>
        <b>{Math.round(safeValue / 10)}/10</b>
      </div>
      <div className="score-bar">
        <span style={{ width: `${safeValue}%` }} />
      </div>
    </div>
  );
}

export default RightPanel;
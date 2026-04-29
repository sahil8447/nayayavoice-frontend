function Score({ history, score, source }) {
  return (
    <main className="page-content">
      <h1>Score Dashboard</h1>
      <p className="muted">Live evaluation from the debate engine.</p>

      <div className="score-dashboard">
        <div className="big-score">
          <span>Latest Score</span>
          <strong>{score}</strong>
        </div>

        <div className="big-score">
          <span>Total Turns</span>
          <strong>{history.length}</strong>
        </div>

        <div className="big-score">
          <span>Response Source</span>
          <strong>{source}</strong>
        </div>
      </div>

      <div className="info-card">
        <h3>Latest Evaluation</h3>
        <p>
          NyayaVoice scores arguments based on legal relevance, clarity, constitutional terminology,
          and rebuttal strength. Only high-quality responses are stored as strong memory.
        </p>
      </div>
    </main>
  );
}

export default Score;
function Constitution() {
  return (
    <main className="page-content">
      <h1>Constitution Knowledge Base</h1>
      <p className="muted">
        Backend uses Constitution PDF RAG from <b>src/main/resources/legal/constitution.pdf</b>.
      </p>

      <div className="knowledge-grid">
        <div className="info-card">
          <h3>Article 14</h3>
          <p>Equality before law, non-arbitrariness, reasonable classification, manifest arbitrariness.</p>
        </div>

        <div className="info-card">
          <h3>Article 19</h3>
          <p>Freedom of speech, expression, movement, association, profession, and reasonable restrictions.</p>
        </div>

        <div className="info-card">
          <h3>Article 21</h3>
          <p>Life and personal liberty, procedure established by law, fairness, privacy, dignity.</p>
        </div>

        <div className="info-card">
          <h3>Judicial Review</h3>
          <p>State action must survive constitutional scrutiny, proportionality, and natural justice.</p>
        </div>
      </div>
    </main>
  );
}

export default Constitution;
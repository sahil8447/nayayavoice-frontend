import RightPanel from "../components/RightPanel";
import Waveform from "../components/Waveform";

function Courtroom({
  userId,
  setUserId,
  side,
  setSide,
  status,
  sessionActive,
  userText,
  aiText,
  source,
  score,
  history,
  activeSpeaker,
  startSession,
  endSession,
  interruptAI,
  saveSession
}) {
  return (
    <main className="courtroom-page">
      <section className="center-area">
        <header className="top-casebar">
          <div>
            <h2>Case Title: State of X vs. John Doe</h2>
            <p>Article 21 — Right to Life and Personal Liberty</p>
          </div>

          <div className="live-box">
            <span className={sessionActive ? "dot live-dot" : "dot"} />
            {sessionActive ? "LIVE DEBATE" : "OFFLINE"}
          </div>
        </header>

        <section className="court-image">
          <div className="judge-label">Hon’ble Judges</div>
          <div className="person-label human-label">You<br /><span>({side})</span></div>
          <div className="person-label ai-label">AI Lawyer<br /><span>Counter Counsel</span></div>
        </section>

        <section className="argument-box">
          <div className="argument-head">
            <h3>{activeSpeaker === "human" ? "🟢 Your Turn" : activeSpeaker === "ai" ? "🟡 AI Speaking" : "⚖ Under Review"}</h3>
            <span>{status}</span>
          </div>

          <div className="speak-area">
            <h4>Speak Your Argument</h4>
            <div className="voice-row">
              <Waveform active={activeSpeaker === "human"} />
              <button className={`mic-btn ${activeSpeaker}`}>🎙</button>
              <Waveform active={activeSpeaker === "ai"} />
            </div>
            <p className="hint">
              {sessionActive ? "Mic opens automatically after AI finishes." : "Click Start Session to begin."}
            </p>
          </div>

          <div className="control-row">
            <input value={userId} onChange={(e) => setUserId(e.target.value)} />
            <select value={side} onChange={(e) => setSide(e.target.value)}>
              <option value="defence">Defence</option>
              <option value="prosecution">Prosecution</option>
            </select>

            {!sessionActive ? (
              <button className="primary-btn" onClick={startSession}>Start Session</button>
            ) : (
              <button className="danger-btn" onClick={endSession}>End Session</button>
            )}

            <button className="outline-btn" onClick={saveSession}>Save Session</button>
          </div>
        </section>

        <section className="bottom-info">
          <div className="info-card">
            <h3>📘 Latest Human Argument</h3>
            <p>{userText || "No argument yet."}</p>
          </div>

          <div className="info-card">
            <h3>💡 AI Tips</h3>
            <p>Use Article references, proportionality, arbitrariness, natural justice, and judicial review for stronger rebuttals.</p>
          </div>
        </section>
      </section>

      <RightPanel
        aiText={aiText}
        history={history}
        score={score}
        source={source}
        interruptAI={interruptAI}
      />
    </main>
  );
}

export default Courtroom;
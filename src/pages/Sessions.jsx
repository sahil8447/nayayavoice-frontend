
function Sessions({ sessions, loadSession, deleteSession }) {
  return (
    <main className="page-content">
      <h1>My Sessions</h1>
      <p className="muted">Saved debate sessions from this browser.</p>

      {sessions.length === 0 ? (
        <div className="empty-box">No saved sessions yet.</div>
      ) : (
        <div className="session-grid">
          {sessions.map((session) => (
            <div className="session-card" key={session.id}>
              <h3>{session.createdAt}</h3>
              <p>User: {session.userId}</p>
              <p>Side: {session.side}</p>
              <p>Turns: {session.history?.length || 0}</p>
              <button onClick={() => loadSession(session)}>Open</button>
              <button className="danger-btn" onClick={() => deleteSession(session.id)}>Delete</button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default Sessions;
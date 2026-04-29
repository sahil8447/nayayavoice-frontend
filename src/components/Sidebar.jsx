import { NavLink, useNavigate } from "react-router-dom";

function Sidebar({ newDebate }) {
  const navigate = useNavigate();

  const handleNewDebate = () => {
    newDebate();
    navigate("/");
  };

  return (
    <aside className="sidebar">
      <div className="logo-row">
        <div className="logo-icon">⚖</div>
        <div>
          <h2>NyayaVoice</h2>
          <p>AI Constitutional Lawyer</p>
        </div>
      </div>

      <nav>
        <NavLink to="/">🏛 Courtroom</NavLink>
        <button onClick={handleNewDebate}>➕ New Debate</button>
        <NavLink to="/sessions">📁 My Sessions</NavLink>
        <NavLink to="/constitution">📖 Constitution</NavLink>
        <NavLink to="/score">📊 Score Dashboard</NavLink>
        <NavLink to="/settings">⚙ Settings</NavLink>
      </nav>

      <div className="quote">
        “Law is reason, free from passion.”
        <br />
        <span>— Aristotle</span>
      </div>
    </aside>
  );
}

export default Sidebar;
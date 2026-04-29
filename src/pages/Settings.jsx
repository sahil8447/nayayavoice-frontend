function Settings({ userId, setUserId, side, setSide, apiUrl }) {
  return (
    <main className="page-content">
      <h1>Settings</h1>

      <div className="settings-box">
        <label>
          User ID
          <input value={userId} onChange={(e) => setUserId(e.target.value)} />
        </label>

        <label>
          Default Side
          <select value={side} onChange={(e) => setSide(e.target.value)}>
            <option value="defence">Defence</option>
            <option value="prosecution">Prosecution</option>
          </select>
        </label>

        <label>
          Backend API
          <input value={apiUrl} disabled />
        </label>

        <label>
          Speech Language
          <input value="en-IN" disabled />
        </label>
      </div>
    </main>
  );
}

export default Settings;
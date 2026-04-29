function Waveform({ active }) {
  return (
    <div className={`wave ${active ? "active-wave" : ""}`}>
      {Array.from({ length: 34 }).map((_, i) => (
        <span key={i} style={{ animationDelay: `${i * 0.04}s` }} />
      ))}
    </div>
  );
}

export default Waveform;
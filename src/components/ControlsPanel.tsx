function ControlsPanel() {
  return (
    <section className="controls-panel">
      <div className="live-strip">
        <span className="live-dot"></span>
        Live - updates every few seconds
      </div>
      <div className="time-options">
        <button className="pill active">Today</button>
        <button className="pill">7d</button>
        <button className="pill">30d</button>
        <button className="pill">Custom</button>
      </div>
    </section>
  )
}

export default ControlsPanel

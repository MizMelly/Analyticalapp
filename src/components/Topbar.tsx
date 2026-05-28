function Topbar() {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Dashboard</p>
        <h1>Overview</h1>
        <p className="subtitle">Overview of your business</p>
      </div>
      <div className="topbar-actions">
        <div className="search-box">
          <span>🔍</span>
          <input type="search" placeholder="Search..." aria-label="Search" />
        </div>
        <button className="icon-button" aria-label="Notifications">🔔</button>
        <div className="avatar">AK</div>
      </div>
    </header>
  )
}

export default Topbar

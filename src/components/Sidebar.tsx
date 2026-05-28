function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">IB</div>
        <div>
          <strong>InsightBoard</strong>
          <span>Analytics</span>
        </div>
      </div>

      <nav className="nav-list" aria-label="Sidebar navigation">
        <a className="nav-item" href="#">
          <span className="nav-icon">📈</span>
          Analytics
        </a>
        <a className="nav-item" href="#">
          <span className="nav-icon">👥</span>
          Users
        </a>
        <a className="nav-item" href="#">
          <span className="nav-icon">💳</span>
          Transactions
        </a>
        <a className="nav-item" href="#">
          <span className="nav-icon">⚙️</span>
          Settings
        </a>
      </nav>

      <div className="sidebar-footer">
        <span className="status-dot"></span>
        Live data
      </div>
    </aside>
  )
}

export default Sidebar

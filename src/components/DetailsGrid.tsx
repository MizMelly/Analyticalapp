function DetailsGrid() {
  return (
    <section className="details-grid">
      <article className="card revenue-card">
        <div className="card-header">
          <div>
            <p className="card-title">Revenue Overview</p>
            <p className="card-subtitle">Monthly performance</p>
          </div>
          <div className="chart-legend">
            <span className="legend-dot blue"></span>
            Revenue
          </div>
        </div>

        <div className="chart-frame" aria-hidden="true">
          <svg viewBox="0 0 640 240" className="line-chart">
            <defs>
              <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#2563eb" />
              </linearGradient>
            </defs>
            <path
              d="M0 170 C100 142 140 100 220 118 C300 136 340 125 410 86 C480 48 520 94 600 24"
              fill="none"
              stroke="url(#lineGrad)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path d="M0 226 L0 232 L640 232 L640 226" fill="#e5e7eb" />
          </svg>
        </div>
      </article>

      <article className="card traffic-card">
        <div className="card-header">
          <div>
            <p className="card-title">Traffic Sources</p>
            <p className="card-subtitle">Where visitors come from</p>
          </div>
        </div>
        <div className="donut-chart" aria-hidden="true">
          <svg viewBox="0 0 220 220" className="donut-svg">
            <circle
              cx="110"
              cy="110"
              r="66"
              fill="none"
              stroke="#2563eb"
              strokeWidth="40"
              strokeDasharray="164 280"
              strokeLinecap="round"
              transform="rotate(-90 110 110)"
            />
            <circle
              cx="110"
              cy="110"
              r="66"
              fill="none"
              stroke="#16a34a"
              strokeWidth="40"
              strokeDasharray="104 280"
              strokeLinecap="round"
              transform="rotate(-142 110 110)"
            />
            <circle
              cx="110"
              cy="110"
              r="66"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="40"
              strokeDasharray="70 280"
              strokeLinecap="round"
              transform="rotate(-210 110 110)"
            />
            <circle cx="110" cy="110" r="42" fill="#f8fafc" />
          </svg>
          <div className="donut-labels">
            <div>
              <span className="dot blue"></span>
              Direct
              <span>49%</span>
            </div>
            <div>
              <span className="dot green"></span>
              Social
              <span>30%</span>
            </div>
            <div>
              <span className="dot yellow"></span>
              Ads
              <span>25%</span>
            </div>
          </div>
        </div>
      </article>
    </section>
  )
}

export default DetailsGrid

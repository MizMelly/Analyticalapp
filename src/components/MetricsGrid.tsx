interface MetricCardProps {
  label: string
  value: string
  trend: string
  variant: 'positive' | 'negative'
}

function MetricCard({ label, value, trend, variant }: MetricCardProps) {
  return (
    <article className="metric-card">
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      <div className={`metric-meta ${variant}`}>{trend}</div>
    </article>
  )
}

function MetricsGrid() {
  const metrics = [
    { label: 'Total Revenue', value: '$488,837', trend: '↗ +12.4% vs last period', variant: 'positive' as const },
    { label: 'Active Users', value: '8,537', trend: '↗ +8.1% vs last period', variant: 'positive' as const },
    { label: 'New Orders', value: '1,323', trend: '↘ -3.2% vs last period', variant: 'negative' as const },
    { label: 'Conversion Rate', value: '3.46%', trend: '↗ +1.8% vs last period', variant: 'positive' as const },
  ]

  return (
    <section className="metrics-grid">
      {metrics.map((metric) => (
        <MetricCard key={metric.label} {...metric} />
      ))}
    </section>
  )
}

export default MetricsGrid

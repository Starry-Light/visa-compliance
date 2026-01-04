function QuickStats({ mode }) {
  const internalStats = [
    { 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
          <polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
      ),
      value: '94%',
      label: 'Compliance Score',
      trend: '+2.3%',
      trendUp: true,
      type: 'success'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
        </svg>
      ),
      value: '47',
      label: 'Active Regulations',
      trend: '+3 new',
      trendUp: true,
      type: 'primary'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
          <line x1="12" y1="9" x2="12" y2="13"/>
          <line x1="12" y1="17" x2="12.01" y2="17"/>
        </svg>
      ),
      value: '3',
      label: 'Open Alerts',
      trend: '-5 resolved',
      trendUp: true,
      type: 'warning'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
      ),
      value: '12',
      label: 'Pending Reviews',
      trend: 'Due today: 4',
      trendUp: false,
      type: 'danger'
    }
  ]

  const partnerStats = [
    { 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
          <line x1="1" y1="10" x2="23" y2="10"/>
        </svg>
      ),
      value: '2.4M',
      label: 'Transactions/Hour',
      trend: '+12% vs avg',
      trendUp: true,
      type: 'primary'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      ),
      value: '4,892',
      label: 'Partners Monitored',
      trend: '+127 this month',
      trendUp: true,
      type: 'success'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      ),
      value: '87%',
      label: 'PCI Compliance',
      trend: '+4.2%',
      trendUp: true,
      type: 'success'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
          <line x1="12" y1="9" x2="12" y2="13"/>
          <line x1="12" y1="17" x2="12.01" y2="17"/>
        </svg>
      ),
      value: '18',
      label: 'Risk Alerts',
      trend: '7 critical',
      trendUp: false,
      type: 'danger'
    }
  ]

  const stats = mode === 'internal' ? internalStats : partnerStats

  return (
    <div className="grid-4">
      {stats.map((stat, index) => (
        <div key={index} className="stats-card">
          <div className={`stats-card-icon ${stat.type}`}>
            {stat.icon}
          </div>
          <div className="stats-card-value">{stat.value}</div>
          <div className="stats-card-label">{stat.label}</div>
          <div className={`stats-card-trend ${stat.trendUp ? 'up' : 'down'}`}>
            {stat.trendUp ? (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                <polyline points="17 6 23 6 23 12"/>
              </svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/>
                <polyline points="17 18 23 18 23 12"/>
              </svg>
            )}
            {stat.trend}
          </div>
        </div>
      ))}
    </div>
  )
}

export default QuickStats

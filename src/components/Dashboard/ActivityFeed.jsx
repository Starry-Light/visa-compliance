function ActivityFeed() {
  const activities = [
    {
      id: 1,
      type: 'agent',
      title: 'Regulatory Scanner Agent',
      description: 'Completed parsing of CCPA Amendment SB-1121',
      time: '2 min ago',
      verified: true
    },
    {
      id: 2,
      type: 'alert',
      title: 'Anomaly Detected',
      description: 'Unusual transaction pattern in EU-APAC corridor',
      time: '8 min ago',
      verified: false
    },
    {
      id: 3,
      type: 'agent',
      title: 'Policy Mapper Agent',
      description: 'Mapped 12 new PCI-DSS controls to internal policies',
      time: '15 min ago',
      verified: true
    },
    {
      id: 4,
      type: 'system',
      title: 'Compliance Update',
      description: 'GDPR Article 17 interpretation updated',
      time: '32 min ago',
      verified: true
    },
    {
      id: 5,
      type: 'agent',
      title: 'Risk Detector Agent',
      description: 'Flagged 3 merchants for elevated risk review',
      time: '1 hour ago',
      verified: true
    }
  ]

  return (
    <div className="activity-feed">
      {activities.map(activity => (
        <div key={activity.id} className="activity-item">
          <div className={`activity-icon ${activity.type}`}>
            {activity.type === 'agent' && (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3"/>
                <path d="M12 1v4M12 19v4"/>
              </svg>
            )}
            {activity.type === 'alert' && (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
              </svg>
            )}
            {activity.type === 'system' && (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="16" x2="12" y2="12"/>
                <line x1="12" y1="8" x2="12.01" y2="8"/>
              </svg>
            )}
          </div>
          <div className="activity-content">
            <div className="activity-header">
              <span className="activity-title">{activity.title}</span>
              <span className="activity-time">{activity.time}</span>
            </div>
            <div className="activity-description">
              {activity.description}
              {activity.verified && (
                <span className="blockchain-badge" style={{ marginLeft: '8px' }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    <path d="M9 12l2 2 4-4"/>
                  </svg>
                  Verified
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ActivityFeed

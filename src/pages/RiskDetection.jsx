function RiskDetection({ mode }) {
  const alerts = [
    { id: 1, severity: 'critical', title: 'Unusual Transaction Velocity', description: 'Merchant ID 8847291 showing 340% increase in CNP transactions', region: 'APAC', time: '5 min ago' },
    { id: 2, severity: 'high', title: 'PCI Control Deviation', description: 'Partner bank SWIFT:HSBCHKHH encryption key rotation overdue by 15 days', region: 'EU', time: '23 min ago' },
    { id: 3, severity: 'medium', title: 'Cross-Border Pattern', description: 'Elevated transaction decline rate in EU-LATAM corridor', region: 'Global', time: '1 hour ago' },
    { id: 4, severity: 'low', title: 'Documentation Gap', description: 'MCC 5411 merchant missing updated compliance attestation', region: 'NA', time: '2 hours ago' }
  ]

  const riskRegions = [
    { region: 'North America', risk: 'low', transactions: '12.4M', compliance: 94 },
    { region: 'Europe', risk: 'medium', transactions: '8.7M', compliance: 89 },
    { region: 'Asia Pacific', risk: 'high', transactions: '15.2M', compliance: 82 },
    { region: 'Latin America', risk: 'medium', transactions: '3.1M', compliance: 87 },
    { region: 'Middle East', risk: 'low', transactions: '1.8M', compliance: 91 },
    { region: 'Africa', risk: 'medium', transactions: '0.9M', compliance: 85 }
  ]

  const transactionMetrics = [
    { label: 'Amount', value: '$2,340.00', trend: 'normal' },
    { label: 'Currency', value: 'USD', trend: 'normal' },
    { label: 'MCC', value: '5411 - Grocery', trend: 'normal' },
    { label: 'Card Present', value: 'No (CNP)', trend: 'warning' },
    { label: 'Auth Status', value: 'Approved', trend: 'normal' },
    { label: 'Risk Score', value: '72/100', trend: 'warning' }
  ]

  return (
    <div>
      {/* Real-time Monitoring Banner */}
      <div className="card mb-lg" style={{ 
        background: 'linear-gradient(135deg, #1A1F71 0%, #0F1347 100%)',
        color: 'white'
      }}>
        <div className="card-body">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-lg">
              <div style={{ 
                width: '60px', 
                height: '60px', 
                borderRadius: '16px',
                background: 'rgba(247, 182, 0, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F7B600" strokeWidth="2">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                </svg>
              </div>
              <div>
                <h3 style={{ color: 'white', marginBottom: '4px' }}>Real-Time Risk Monitoring</h3>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem' }}>
                  Processing 2.4M transactions/hour across the Visa network
                </p>
              </div>
            </div>
            <div className="flex items-center gap-md">
              <div style={{ textAlign: 'center', padding: '0 20px', borderRight: '1px solid rgba(255,255,255,0.2)' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#F7B600' }}>99.97%</div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)' }}>Uptime</div>
              </div>
              <div style={{ textAlign: 'center', padding: '0 20px' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#10B981' }}>12ms</div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)' }}>Avg Latency</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid-2">
        {/* Risk Heatmap */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
              Regional Risk Heatmap
            </h3>
          </div>
          <div className="card-body">
            {riskRegions.map((region, index) => (
              <div key={index} style={{ 
                display: 'flex', 
                alignItems: 'center', 
                padding: '12px 0',
                borderBottom: index < riskRegions.length - 1 ? '1px solid #F1F5F9' : 'none'
              }}>
                <div style={{ flex: 1 }}>
                  <div className="font-medium">{region.region}</div>
                  <div className="text-sm text-muted">{region.transactions} txns/day</div>
                </div>
                <div style={{ width: '120px', marginRight: '16px' }}>
                  <div style={{ 
                    height: '8px', 
                    background: '#E2E8F0', 
                    borderRadius: '4px',
                    overflow: 'hidden'
                  }}>
                    <div style={{ 
                      height: '100%', 
                      width: `${region.compliance}%`,
                      background: region.risk === 'low' ? '#10B981' : region.risk === 'medium' ? '#F59E0B' : '#EF4444',
                      borderRadius: '4px'
                    }}/>
                  </div>
                  <div className="text-xs text-muted mt-sm">{region.compliance}% compliant</div>
                </div>
                <span className={`badge ${region.risk === 'low' ? 'success' : region.risk === 'medium' ? 'warning' : 'danger'}`}>
                  {region.risk.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Live Transaction Monitor */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="1" y="4" width="22" height="16" rx="2"/>
                <line x1="1" y1="10" x2="23" y2="10"/>
              </svg>
              Transaction Data Points
            </h3>
            <span className="badge info">Sample Transaction</span>
          </div>
          <div className="card-body">
            <div style={{ 
              background: '#F8FAFC', 
              borderRadius: '10px', 
              padding: '16px',
              marginBottom: '16px'
            }}>
              <div className="text-xs text-muted mb-sm">Transaction ID</div>
              <code style={{ fontSize: '0.875rem' }}>TXN-2024-0104-847291-APAC</code>
            </div>
            <div className="grid-2" style={{ gap: '12px' }}>
              {transactionMetrics.map((metric, index) => (
                <div key={index} style={{ 
                  padding: '12px',
                  background: metric.trend === 'warning' ? 'rgba(245, 158, 11, 0.1)' : '#F8FAFC',
                  borderRadius: '8px',
                  border: metric.trend === 'warning' ? '1px solid rgba(245, 158, 11, 0.3)' : 'none'
                }}>
                  <div className="text-xs text-muted">{metric.label}</div>
                  <div className="font-medium" style={{ color: metric.trend === 'warning' ? '#F59E0B' : '#1A1F71' }}>
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Anomaly Alerts */}
      <div className="card mt-lg">
        <div className="card-header">
          <h3 className="card-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
              <line x1="12" y1="9" x2="12" y2="13"/>
              <line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
            Active Risk Alerts
          </h3>
          <div className="flex gap-sm">
            <span className="badge danger">1 Critical</span>
            <span className="badge warning">1 High</span>
            <span className="badge info">2 Other</span>
          </div>
        </div>
        <div className="card-body">
          {alerts.map(alert => (
            <div key={alert.id} style={{ 
              display: 'flex',
              alignItems: 'flex-start',
              gap: '16px',
              padding: '16px',
              marginBottom: '12px',
              background: alert.severity === 'critical' ? 'rgba(239, 68, 68, 0.05)' : 
                          alert.severity === 'high' ? 'rgba(245, 158, 11, 0.05)' : '#F8FAFC',
              borderRadius: '10px',
              borderLeft: `4px solid ${
                alert.severity === 'critical' ? '#EF4444' : 
                alert.severity === 'high' ? '#F59E0B' : 
                alert.severity === 'medium' ? '#3B82F6' : '#94A3B8'
              }`
            }}>
              <div style={{ flex: 1 }}>
                <div className="flex items-center gap-sm mb-sm">
                  <span className={`badge ${
                    alert.severity === 'critical' ? 'danger' : 
                    alert.severity === 'high' ? 'warning' : 
                    alert.severity === 'medium' ? 'info' : 'neutral'
                  }`}>
                    {alert.severity.toUpperCase()}
                  </span>
                  <span className="badge neutral">{alert.region}</span>
                  <span className="text-xs text-muted">{alert.time}</span>
                </div>
                <h4 style={{ fontSize: '0.9375rem', marginBottom: '4px' }}>{alert.title}</h4>
                <p className="text-sm text-muted">{alert.description}</p>
              </div>
              <div className="flex gap-sm">
                <button className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.8125rem' }}>
                  Investigate
                </button>
                <button className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '0.8125rem' }}>
                  Resolve
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Agent monitoring status */}
      <div className="mt-lg flex items-center gap-md" style={{ 
        padding: '16px',
        background: 'rgba(0, 212, 170, 0.05)',
        borderRadius: '10px',
        border: '1px solid rgba(0, 212, 170, 0.2)'
      }}>
        <div className="agent-avatar" style={{ background: 'linear-gradient(135deg, #00D4AA 0%, #00A080 100%)' }}>RD</div>
        <div style={{ flex: 1 }}>
          <strong>Risk Detector Agent</strong>
          <span className="text-sm text-muted" style={{ marginLeft: '8px' }}>Continuously monitoring ecosystem-wide patterns</span>
        </div>
        <div className="blockchain-badge">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            <path d="M9 12l2 2 4-4"/>
          </svg>
          847 decisions recorded today
        </div>
      </div>
    </div>
  )
}

export default RiskDetection

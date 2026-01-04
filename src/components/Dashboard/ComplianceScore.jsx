function ComplianceScore({ mode }) {
  const score = mode === 'internal' ? 94 : 87
  
  const details = mode === 'internal' 
    ? [
        { label: 'GDPR Compliance', value: '96%' },
        { label: 'CCPA Compliance', value: '94%' },
        { label: 'LGPD Compliance', value: '91%' },
        { label: 'Data Retention', value: '98%' }
      ]
    : [
        { label: 'PCI-DSS Compliance', value: '89%' },
        { label: 'Visa Standards', value: '92%' },
        { label: 'AML Controls', value: '85%' },
        { label: 'KYC Verification', value: '88%' }
      ]

  return (
    <div className="compliance-score-card" style={{ '--score': score }}>
      <div className="score-header">
        <span className="score-label">Overall Compliance Score</span>
        <span className="blockchain-badge" style={{ background: 'rgba(0, 212, 170, 0.2)' }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            <path d="M9 12l2 2 4-4"/>
          </svg>
          Verified on Chain
        </span>
      </div>
      
      <div className="score-container">
        <div className="score-circle">
          <svg width="120" height="120" viewBox="0 0 120 120">
            <circle className="score-circle-bg" cx="60" cy="60" r="50"/>
            <circle 
              className="score-circle-fill" 
              cx="60" 
              cy="60" 
              r="50"
              style={{ strokeDashoffset: 314 - (314 * score) / 100 }}
            />
          </svg>
          <div className="score-value">{score}%</div>
        </div>
        
        <div className="score-details">
          {details.map((item, index) => (
            <div key={index} className="score-item">
              <span className="score-item-label">{item.label}</span>
              <span className="score-item-value">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ComplianceScore

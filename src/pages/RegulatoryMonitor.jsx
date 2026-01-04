function RegulatoryMonitor({ mode }) {
  const regulations = mode === 'internal' 
    ? [
        { id: 1, name: 'GDPR', fullName: 'General Data Protection Regulation', status: 'compliant', coverage: 96, updates: 2 },
        { id: 2, name: 'CCPA', fullName: 'California Consumer Privacy Act', status: 'compliant', coverage: 94, updates: 1 },
        { id: 3, name: 'LGPD', fullName: 'Lei Geral de Proteção de Dados', status: 'review', coverage: 91, updates: 3 },
        { id: 4, name: 'SOX', fullName: 'Sarbanes-Oxley Act', status: 'compliant', coverage: 98, updates: 0 }
      ]
    : [
        { id: 1, name: 'PCI-DSS', fullName: 'Payment Card Industry Data Security Standard', status: 'partial', coverage: 89, updates: 5 },
        { id: 2, name: 'AML', fullName: 'Anti-Money Laundering Regulations', status: 'compliant', coverage: 92, updates: 2 },
        { id: 3, name: 'KYC', fullName: 'Know Your Customer Requirements', status: 'review', coverage: 88, updates: 1 },
        { id: 4, name: 'Visa Core', fullName: 'Visa Core Rules and Standards', status: 'compliant', coverage: 95, updates: 0 }
      ]

  const policyMappings = [
    { regulation: 'GDPR Art. 17', policy: 'Data Retention Policy v3.2', control: 'DRT-001', status: 'mapped', gap: false },
    { regulation: 'GDPR Art. 32', policy: 'Security Controls Framework', control: 'SEC-015', status: 'mapped', gap: false },
    { regulation: 'CCPA 1798.100', policy: 'Consumer Rights Policy', control: 'CRP-003', status: 'review', gap: true },
    { regulation: 'PCI-DSS 3.4', policy: 'Encryption Standards', control: 'ENC-007', status: 'mapped', gap: false },
    { regulation: 'PCI-DSS 8.1', policy: 'Access Control Policy', control: 'ACP-012', status: 'mapped', gap: false },
    { regulation: 'LGPD Art. 18', policy: 'Data Subject Rights', control: 'DSR-002', status: 'pending', gap: true }
  ]

  const gaps = [
    { id: 1, regulation: 'CCPA 1798.100', severity: 'medium', description: 'Consumer data deletion timeline exceeds 45-day requirement', recommendation: 'Automate deletion workflow with 30-day SLA' },
    { id: 2, regulation: 'LGPD Art. 18', severity: 'high', description: 'Missing data portability mechanism for Brazilian users', recommendation: 'Implement data export API by Q2' },
    { id: 3, regulation: 'PCI-DSS 11.3', severity: 'low', description: 'Penetration testing documentation incomplete', recommendation: 'Update methodology documentation' }
  ]

  return (
    <div>
      {/* Regulation Cards */}
      <div className="section-header">
        <h2>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
          </svg>
          Active Regulations
        </h2>
        <div className="flex gap-sm">
          <button className="btn btn-outline">Scan for Updates</button>
          <button className="btn btn-primary">Add Regulation</button>
        </div>
      </div>

      <div className="grid-4">
        {regulations.map(reg => (
          <div key={reg.id} className="card" style={{ padding: '20px' }}>
            <div className="flex items-center justify-between mb-md">
              <span className={`regulation-pill ${reg.name.toLowerCase().replace('-', '')}`}>
                {reg.name}
              </span>
              <span className={`badge ${reg.status === 'compliant' ? 'success' : reg.status === 'partial' ? 'warning' : 'info'}`}>
                {reg.status === 'compliant' ? 'Compliant' : reg.status === 'partial' ? 'Partial' : 'In Review'}
              </span>
            </div>
            <h4 style={{ fontSize: '0.875rem', marginBottom: '12px', minHeight: '40px' }}>{reg.fullName}</h4>
            <div className="flex items-center justify-between text-sm text-muted">
              <span>Coverage: <strong style={{ color: '#1A1F71' }}>{reg.coverage}%</strong></span>
              {reg.updates > 0 && (
                <span className="badge warning">{reg.updates} updates</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Agent Status Banner */}
      <div className="card mt-lg" style={{ 
        background: 'linear-gradient(90deg, rgba(26, 31, 113, 0.05) 0%, rgba(247, 182, 0, 0.05) 100%)',
        border: '1px solid rgba(26, 31, 113, 0.1)'
      }}>
        <div className="card-body flex items-center gap-lg">
          <div className="agent-avatar" style={{ width: '50px', height: '50px' }}>RS</div>
          <div style={{ flex: 1 }}>
            <div className="flex items-center gap-sm mb-sm">
              <strong>Regulatory Scanner Agent</strong>
              <span className="agent-status" style={{ color: '#10B981' }}>
                <span className="status-dot active"></span>
                Active
              </span>
            </div>
            <p className="text-sm text-muted">
              Currently scanning EU regulatory portal for GDPR amendments. Last full scan: 2 hours ago.
            </p>
          </div>
          <div className="blockchain-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="M9 12l2 2 4-4"/>
            </svg>
            All decisions verified on chain
          </div>
        </div>
      </div>

      {/* Policy Mapping Table */}
      <div className="card mt-lg">
        <div className="card-header">
          <h3 className="card-title">Policy Mappings</h3>
          <button className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.8125rem' }}>
            Export Mapping
          </button>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Regulation</th>
              <th>Internal Policy</th>
              <th>Control ID</th>
              <th>Status</th>
              <th>Gap</th>
            </tr>
          </thead>
          <tbody>
            {policyMappings.map((mapping, index) => (
              <tr key={index}>
                <td><strong>{mapping.regulation}</strong></td>
                <td>{mapping.policy}</td>
                <td><code style={{ background: '#F1F5F9', padding: '2px 6px', borderRadius: '4px' }}>{mapping.control}</code></td>
                <td>
                  <span className={`badge ${mapping.status === 'mapped' ? 'success' : mapping.status === 'review' ? 'warning' : 'info'}`}>
                    {mapping.status}
                  </span>
                </td>
                <td>
                  {mapping.gap ? (
                    <span style={{ color: '#EF4444' }}>⚠ Gap Detected</span>
                  ) : (
                    <span style={{ color: '#10B981' }}>✓ No Gap</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Gap Detection Panel */}
      <div className="card mt-lg">
        <div className="card-header">
          <h3 className="card-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            Detected Compliance Gaps
          </h3>
          <span className="badge danger">{gaps.length} gaps found</span>
        </div>
        <div className="card-body">
          {gaps.map(gap => (
            <div key={gap.id} className={`alert ${gap.severity === 'high' ? 'danger' : gap.severity === 'medium' ? 'warning' : 'info'}`}>
              <div className="alert-content">
                <div className="alert-title">{gap.regulation}</div>
                <div className="alert-text">{gap.description}</div>
                <div className="mt-sm text-sm" style={{ color: '#1A1F71' }}>
                  <strong>Recommendation:</strong> {gap.recommendation}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RegulatoryMonitor

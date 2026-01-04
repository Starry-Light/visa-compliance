function AuditTrail({ mode }) {
  const auditDecisions = [
    { 
      id: 'DEC-2024-0104-001', 
      agent: 'Regulatory Scanner',
      action: 'Parsed GDPR Article 17 amendments',
      timestamp: '2024-01-04 16:23:47 UTC',
      hash: '0x7f4e...a3b2',
      fullHash: '0x7f4e8c91d2b5a6f3e8c7d4b1a9f2e5c8d7b4a1f3e6c9d2b5a8f1e4c7d0b3a6f9a3b2',
      status: 'verified',
      details: 'Identified 3 new obligations for data erasure timelines'
    },
    { 
      id: 'DEC-2024-0104-002', 
      agent: 'Policy Mapper',
      action: 'Mapped PCI-DSS 4.0 to internal controls',
      timestamp: '2024-01-04 16:18:22 UTC',
      hash: '0x3b1c...8f4d',
      fullHash: '0x3b1c7e92f4a8d5c6b9e2f1a4d7c0b3e6f9a2d5c8b1e4f7a0d3c6b9e2f5a8d1c4b78f4d',
      status: 'verified',
      details: 'Created 12 new control mappings, flagged 2 gaps'
    },
    { 
      id: 'DEC-2024-0104-003', 
      agent: 'Risk Detector',
      action: 'Flagged anomalous transaction pattern',
      timestamp: '2024-01-04 16:12:09 UTC',
      hash: '0x9d2e...c7f1',
      fullHash: '0x9d2e4f7a1c8b5e2d9f6a3c0b7e4d1a8f5c2b9e6d3a0f7c4b1e8d5a2f9c6b3e0d7a4c7f1',
      status: 'verified',
      details: 'Merchant 8847291 elevated to high-risk category'
    },
    { 
      id: 'DEC-2024-0104-004', 
      agent: 'Audit Compiler',
      action: 'Generated Q4 compliance evidence package',
      timestamp: '2024-01-04 15:45:33 UTC',
      hash: '0x5a8f...d2e9',
      fullHash: '0x5a8f2c4b7e9d1f6a3c8b5e2d9f4a7c0b3e6d9f2a5c8b1e4d7a0f3c6b9e2d5a8f1c4b7d2e9',
      status: 'verified',
      details: 'Compiled 847 control attestations, 23 policy documents'
    },
    { 
      id: 'DEC-2024-0104-005', 
      agent: 'Regulatory Scanner',
      action: 'Completed CCPA SB-1121 interpretation',
      timestamp: '2024-01-04 15:32:18 UTC',
      hash: '0x2c7d...b4a8',
      fullHash: '0x2c7d9e4f1a8b5c2e9f6d3a0b7c4e1d8f5a2b9c6e3d0a7f4c1b8e5d2a9f6c3b0e7d4a1b4a8',
      status: 'verified',
      details: 'Updated consumer rights policy requirements'
    }
  ]

  return (
    <div>
      {/* Blockchain Trust Banner */}
      <div className="card mb-lg" style={{ 
        background: 'linear-gradient(135deg, #00D4AA 0%, #00A080 100%)',
        color: 'white'
      }}>
        <div className="card-body">
          <div className="flex items-center gap-lg">
            <div style={{ 
              width: '70px', 
              height: '70px', 
              borderRadius: '16px',
              background: 'rgba(255, 255, 255, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                <path d="M9 12l2 2 4-4"/>
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ color: 'white', marginBottom: '8px', fontSize: '1.25rem' }}>
                Blockchain Trust Anchor
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.9375rem', marginBottom: '4px' }}>
                Every AI agent decision is cryptographically hashed and recorded on an immutable distributed ledger.
              </p>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8125rem' }}>
                100% tamper-proof audit trails ready for regulatory scrutiny without human intervention.
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: '700' }}>18,472</div>
              <div style={{ fontSize: '0.875rem', opacity: 0.8 }}>Decisions Recorded</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid-4 mb-lg">
        <div className="stats-card">
          <div className="stats-card-icon success">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
          <div className="stats-card-value">100%</div>
          <div className="stats-card-label">Verification Rate</div>
        </div>
        <div className="stats-card">
          <div className="stats-card-icon primary">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <path d="M3 9h18M9 21V9"/>
            </svg>
          </div>
          <div className="stats-card-value">847</div>
          <div className="stats-card-label">Today's Records</div>
        </div>
        <div className="stats-card">
          <div className="stats-card-icon warning">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
            </svg>
          </div>
          <div className="stats-card-value">4</div>
          <div className="stats-card-label">Active Agents</div>
        </div>
        <div className="stats-card">
          <div className="stats-card-icon success">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
          </div>
          <div className="stats-card-value">0</div>
          <div className="stats-card-label">Tamper Attempts</div>
        </div>
      </div>

      {/* Decision Log */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
            </svg>
            Immutable Decision Log
          </h3>
          <div className="flex gap-sm">
            <button className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.8125rem' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Export Log
            </button>
            <button className="btn btn-gold" style={{ padding: '6px 12px', fontSize: '0.8125rem' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
              </svg>
              Generate Evidence Package
            </button>
          </div>
        </div>
        
        <div className="card-body" style={{ padding: 0 }}>
          {auditDecisions.map((decision, index) => (
            <div key={decision.id} style={{ 
              padding: '20px 24px',
              borderBottom: index < auditDecisions.length - 1 ? '1px solid #F1F5F9' : 'none'
            }}>
              <div className="flex items-center justify-between mb-md">
                <div className="flex items-center gap-md">
                  <div className="agent-avatar" style={{ width: '36px', height: '36px', fontSize: '0.75rem' }}>
                    {decision.agent.split(' ').map(w => w[0]).join('')}
                  </div>
                  <div>
                    <div className="font-medium">{decision.agent}</div>
                    <div className="text-xs text-muted">{decision.timestamp}</div>
                  </div>
                </div>
                <div className="flex items-center gap-md">
                  <code style={{ 
                    background: '#F1F5F9', 
                    padding: '4px 8px', 
                    borderRadius: '4px',
                    fontSize: '0.8125rem',
                    color: '#475569'
                  }}>
                    {decision.id}
                  </code>
                  <div className="blockchain-badge" title={decision.fullHash} style={{ cursor: 'pointer' }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                      <path d="M9 12l2 2 4-4"/>
                    </svg>
                    {decision.hash}
                  </div>
                </div>
              </div>
              <div style={{ 
                background: '#F8FAFC', 
                borderRadius: '8px', 
                padding: '12px 16px'
              }}>
                <div className="font-medium mb-sm" style={{ color: '#1A1F71' }}>{decision.action}</div>
                <div className="text-sm text-muted">{decision.details}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Verification Info */}
      <div className="mt-lg" style={{ 
        padding: '20px',
        background: 'rgba(26, 31, 113, 0.03)',
        borderRadius: '12px',
        border: '1px dashed rgba(26, 31, 113, 0.2)'
      }}>
        <div className="flex items-center gap-md">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A1F71" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="16" x2="12" y2="12"/>
            <line x1="12" y1="8" x2="12.01" y2="8"/>
          </svg>
          <div>
            <h4 style={{ marginBottom: '4px' }}>Verification Protocol</h4>
            <p className="text-sm text-muted">
              All hashes are SHA-256 cryptographic signatures recorded on a permissioned blockchain network. 
              Click any hash to view the full verification details and chain of custody.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuditTrail

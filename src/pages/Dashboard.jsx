import ComplianceScore from '../components/Dashboard/ComplianceScore'
import AgentStatusCard from '../components/Dashboard/AgentStatusCard'
import QuickStats from '../components/Dashboard/QuickStats'
import ActivityFeed from '../components/Dashboard/ActivityFeed'

function Dashboard({ mode }) {
  const agents = [
    {
      id: 1,
      name: 'Regulatory Scanner',
      role: 'Document Analysis',
      status: 'active',
      task: 'Parsing GDPR Article 17 amendments from EU regulatory portal',
      progress: 67
    },
    {
      id: 2,
      name: 'Policy Mapper',
      role: 'Compliance Mapping',
      status: 'processing',
      task: 'Mapping PCI-DSS v4.0 requirements to internal controls',
      progress: 34
    },
    {
      id: 3,
      name: 'Risk Detector',
      role: 'Anomaly Detection',
      status: 'active',
      task: 'Analyzing transaction patterns across APAC region',
      progress: 89
    },
    {
      id: 4,
      name: 'Audit Compiler',
      role: 'Evidence Generation',
      status: 'idle',
      task: 'Standby - awaiting next scheduled audit package',
      progress: 0
    }
  ]

  return (
    <div>
      {/* Mode indicator */}
      <div className="mb-lg" style={{ 
        padding: '12px 16px',
        background: mode === 'internal' ? 'rgba(26, 31, 113, 0.05)' : 'rgba(247, 182, 0, 0.1)',
        borderRadius: '10px',
        borderLeft: `4px solid ${mode === 'internal' ? '#1A1F71' : '#F7B600'}`
      }}>
        <span style={{ fontSize: '0.875rem', color: '#475569' }}>
          {mode === 'internal' 
            ? '📊 Viewing Visa Internal Compliance (GDPR, CCPA, LGPD)' 
            : '🏦 Monitoring Partner Ecosystem Compliance (PCI-DSS, Visa Standards)'}
        </span>
      </div>

      {/* Quick Stats */}
      <QuickStats mode={mode} />
      
      {/* Main Grid */}
      <div className="grid-2 mt-lg">
        {/* Compliance Score */}
        <ComplianceScore mode={mode} />
        
        {/* Activity Feed */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
              Recent Activity
            </h3>
            <span className="badge info">Live</span>
          </div>
          <div className="card-body">
            <ActivityFeed />
          </div>
        </div>
      </div>
      
      {/* Agent Status Cards */}
      <div className="section-header mt-lg">
        <h2>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="3"/>
            <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
          </svg>
          AI Agents Status
        </h2>
        <button className="btn btn-outline">
          View All Agents
        </button>
      </div>
      
      <div className="grid-4">
        {agents.map(agent => (
          <AgentStatusCard key={agent.id} agent={agent} />
        ))}
      </div>
      
      {/* Ecosystem Insight - USP highlight */}
      <div className="mt-lg card" style={{ 
        background: 'linear-gradient(135deg, #1A1F71 0%, #0F1347 100%)', 
        color: 'white' 
      }}>
        <div className="card-body" style={{ padding: '24px' }}>
          <div className="flex items-center gap-md mb-md">
            <div style={{ 
              width: '48px', 
              height: '48px', 
              borderRadius: '12px', 
              background: 'rgba(247, 182, 0, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F7B600" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
            </div>
            <div>
              <h3 style={{ color: 'white', marginBottom: '4px' }}>Ecosystem-Wide Intelligence</h3>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem' }}>
                Aggregated signals across the Visa network
              </p>
            </div>
          </div>
          
          <div className="grid-3" style={{ gap: '16px' }}>
            <div style={{ 
              background: 'rgba(255,255,255,0.1)', 
              borderRadius: '12px', 
              padding: '16px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#F7B600' }}>2,847</div>
              <div style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.7)' }}>Issuers Monitored</div>
            </div>
            <div style={{ 
              background: 'rgba(255,255,255,0.1)', 
              borderRadius: '12px', 
              padding: '16px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#F7B600' }}>1,203</div>
              <div style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.7)' }}>Acquirers Tracked</div>
            </div>
            <div style={{ 
              background: 'rgba(255,255,255,0.1)', 
              borderRadius: '12px', 
              padding: '16px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#F7B600' }}>46.2M</div>
              <div style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.7)' }}>Merchants Analyzed</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

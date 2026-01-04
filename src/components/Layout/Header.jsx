function Header({ mode, setMode }) {
  const pageTitle = {
    '/': 'Compliance Dashboard',
    '/regulatory': 'Regulatory Monitor',
    '/risk': 'Risk Detection',
    '/audit': 'Audit Trail'
  }

  const currentPath = window.location.pathname
  
  return (
    <header className="header">
      <div className="header-left">
        <h1 className="header-title">{pageTitle[currentPath] || 'Dashboard'}</h1>
      </div>
      
      <div className="header-right">
        <div className="mode-switcher">
          <button 
            className={`mode-btn ${mode === 'internal' ? 'active' : ''}`}
            onClick={() => setMode('internal')}
          >
            Internal Compliance
          </button>
          <button 
            className={`mode-btn ${mode === 'partner' ? 'active' : ''}`}
            onClick={() => setMode('partner')}
          >
            Partner Monitoring
          </button>
        </div>
        
        <button className="btn btn-outline" style={{ padding: '8px 16px' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          <span style={{ position: 'relative' }}>
            Alerts
            <span style={{
              position: 'absolute',
              top: '-8px',
              right: '-12px',
              background: '#EF4444',
              color: 'white',
              fontSize: '10px',
              padding: '2px 6px',
              borderRadius: '10px',
              fontWeight: '600'
            }}>3</span>
          </span>
        </button>
        
        <div style={{ 
          width: '40px', 
          height: '40px', 
          borderRadius: '50%', 
          background: 'linear-gradient(135deg, #1A1F71 0%, #F7B600 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: '600',
          fontSize: '14px',
          cursor: 'pointer'
        }}>
          VA
        </div>
      </div>
    </header>
  )
}

export default Header

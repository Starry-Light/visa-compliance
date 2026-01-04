function AgentStatusCard({ agent }) {
  const statusColors = {
    active: '#10B981',
    processing: '#F7B600',
    idle: '#94A3B8'
  }

  const statusLabels = {
    active: 'Active',
    processing: 'Processing',
    idle: 'Idle'
  }

  return (
    <div className="agent-card">
      <div className="agent-header">
        <div className="agent-avatar">
          {agent.name.split(' ').map(w => w[0]).join('')}
        </div>
        <div className="agent-info">
          <div className="agent-name">{agent.name}</div>
          <div className="agent-role">{agent.role}</div>
        </div>
        <div className="agent-status" style={{ color: statusColors[agent.status] }}>
          <span className={`status-dot ${agent.status}`}></span>
          {statusLabels[agent.status]}
        </div>
      </div>
      
      <div className="agent-task">
        <strong>Current Task:</strong><br/>
        {agent.task}
      </div>
      
      {agent.progress > 0 && (
        <div className="agent-progress">
          <div 
            className="agent-progress-bar" 
            style={{ width: `${agent.progress}%` }}
          />
        </div>
      )}
    </div>
  )
}

export default AgentStatusCard

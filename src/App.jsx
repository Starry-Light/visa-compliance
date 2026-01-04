import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Layout from './components/Layout/Layout'
import Dashboard from './pages/Dashboard'
import RegulatoryMonitor from './pages/RegulatoryMonitor'
import RiskDetection from './pages/RiskDetection'
import AuditTrail from './pages/AuditTrail'
import ChatWidget from './components/ChatAssistant/ChatWidget'

function App() {
  const [mode, setMode] = useState('internal') // 'internal' or 'partner'

  return (
    <>
      <Layout mode={mode} setMode={setMode}>
        <Routes>
          <Route path="/" element={<Dashboard mode={mode} />} />
          <Route path="/regulatory" element={<RegulatoryMonitor mode={mode} />} />
          <Route path="/risk" element={<RiskDetection mode={mode} />} />
          <Route path="/audit" element={<AuditTrail mode={mode} />} />
        </Routes>
      </Layout>
      <ChatWidget />
    </>
  )
}

export default App

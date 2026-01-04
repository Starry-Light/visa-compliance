import { useState } from 'react'

function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  
  const messages = [
    { type: 'bot', text: 'Hello! I\'m your Compliance Assistant. I can help you with regulatory questions, policy lookups, and compliance findings. How can I assist you today?' },
    { type: 'user', text: 'What are the key requirements for GDPR Article 17?' },
    { type: 'bot', text: 'GDPR Article 17 covers the "Right to Erasure" (Right to be Forgotten). Key requirements include:\n\n• Data subjects can request deletion of personal data\n• Controllers must erase data "without undue delay"\n• Applies when data is no longer necessary, consent is withdrawn, or processing is unlawful\n• Must notify third parties who received the data\n\nOur current compliance score for Article 17 is 96%. Would you like to see the detailed control mappings?' }
  ]

  return (
    <div className="chat-widget">
      <div className={`chat-window ${isOpen ? 'open' : ''}`}>
        <div className="chat-header">
          <div className="chat-header-avatar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1A1F71" strokeWidth="2">
              <circle cx="12" cy="12" r="3"/>
              <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83"/>
            </svg>
          </div>
          <div className="chat-header-info">
            <h4>Compliance Assistant</h4>
            <p>AI-Powered • Always Available</p>
          </div>
        </div>
        
        <div className="chat-messages">
          {messages.map((msg, index) => (
            <div key={index} className={`chat-message ${msg.type}`}>
              {msg.text.split('\n').map((line, i) => (
                <span key={i}>
                  {line}
                  {i < msg.text.split('\n').length - 1 && <br />}
                </span>
              ))}
            </div>
          ))}
        </div>
        
        <div className="chat-input-container">
          <input 
            type="text" 
            className="chat-input" 
            placeholder="Ask about regulations, policies, or findings..."
          />
          <button className="chat-send">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="22" y1="2" x2="11" y2="13"/>
              <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </div>
      </div>
      
      <button className="chat-toggle" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        )}
      </button>
    </div>
  )
}

export default ChatWidget

import React from 'react'
import { useVoice } from '../../context/VoiceContext.jsx'

function VoiceControlCenter() {
  let { 
    isMicrophoneActive, 
    liveTranscript, 
    voiceFeedbackState, 
    commandAuditLog, 
    initializeVoiceCommand 
  } = useVoice()

  // Determine dynamic styling based on the NLP engine state
  let resolveVoiceStateColor = () => {
    switch (voiceFeedbackState) {
      case 'listening': return 'rgb(37, 99, 235)' // Royal Blue
      case 'processing': return 'rgb(202, 138, 4)' // Warning/Processing Orange
      case 'success': return 'rgb(22, 163, 74)'    // Success Green
      case 'error': return 'rgb(220, 38, 38)'      // Error Red
      default: return 'rgb(100, 116, 139)'         // Idle Slate
    }
  }

  let stateColor = resolveVoiceStateColor()

  return (
    <div className="enterprise-card" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      
      {/* Voice Center Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgb(226, 232, 240)', paddingBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'rgb(248, 250, 252)', display: 'flex', justifyContent: 'center', alignItems: 'center', border: '1px solid rgb(226, 232, 240)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgb(15, 23, 42)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"></path>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
              <line x1="12" y1="19" x2="12" y2="22"></line>
            </svg>
          </div>
          <div>
            <h2 style={{ color: 'rgb(15, 23, 42)', fontSize: '22px', fontWeight: '800', margin: '0 0 4px 0' }}>Acoustic Command Center</h2>
            <p style={{ color: 'rgb(100, 116, 139)', fontSize: '14px', margin: 0, fontWeight: '600' }}>Web Speech API integrated with Hardware Relays</p>
          </div>
        </div>
        
        {/* State Badge */}
        <div style={{ padding: '8px 16px', borderRadius: '24px', backgroundColor: 'rgb(248, 250, 252)', border: `1px solid ${stateColor}`, color: stateColor, fontSize: '13px', fontWeight: '800', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '8px' }}>
          {isMicrophoneActive && <span className="spinner-ring" style={{ width: '12px', height: '12px', borderWidth: '2px', borderColor: stateColor, borderTopColor: 'transparent' }}></span>}
          {voiceFeedbackState}
        </div>
      </div>

      {/* Main Interaction Area */}
      <div style={{ display: 'flex', gap: '32px', alignItems: 'stretch', flexWrap: 'wrap' }}>
        
        {/* Primary Mic Button and Equalizer */}
        <div style={{ flex: '1', minWidth: '300px', backgroundColor: 'rgb(248, 250, 252)', borderRadius: '16px', padding: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid rgb(226, 232, 240)' }}>
          
          <button 
            onClick={initializeVoiceCommand}
            disabled={isMicrophoneActive}
            style={{
              width: '96px', height: '96px', borderRadius: '50%', border: 'none', cursor: isMicrophoneActive ? 'not-allowed' : 'pointer',
              backgroundColor: isMicrophoneActive ? 'rgb(239, 246, 255)' : 'rgb(255, 255, 255)',
              boxShadow: isMicrophoneActive ? `0 0 0 8px rgb(219, 234, 254)` : '0 10px 25px rgb(203, 213, 225)',
              display: 'flex', justifyContent: 'center', alignItems: 'center', transition: 'all 0.3s ease',
              marginBottom: '32px'
            }}
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill={isMicrophoneActive ? 'rgb(37, 99, 235)' : 'none'} stroke={isMicrophoneActive ? 'rgb(37, 99, 235)' : 'rgb(15, 23, 42)'} strokeWidth="2">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"></path>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
              <line x1="12" y1="19" x2="12" y2="22"></line>
            </svg>
          </button>

          {/* Simulated RGB Audio Equalizer */}
          <div style={{ height: '40px', display: 'flex', alignItems: 'flex-end', gap: '6px', opacity: isMicrophoneActive ? 1 : 0.2, transition: 'opacity 0.3s' }}>
            <div style={{ width: '6px', height: '16px', backgroundColor: stateColor, borderRadius: '4px', animation: isMicrophoneActive ? 'equalize 0.8s infinite alternate ease-in-out' : 'none', animationDelay: '0.1s' }}></div>
            <div style={{ width: '6px', height: '32px', backgroundColor: stateColor, borderRadius: '4px', animation: isMicrophoneActive ? 'equalize 0.8s infinite alternate ease-in-out' : 'none', animationDelay: '0.3s' }}></div>
            <div style={{ width: '6px', height: '40px', backgroundColor: stateColor, borderRadius: '4px', animation: isMicrophoneActive ? 'equalize 0.8s infinite alternate ease-in-out' : 'none', animationDelay: '0.0s' }}></div>
            <div style={{ width: '6px', height: '24px', backgroundColor: stateColor, borderRadius: '4px', animation: isMicrophoneActive ? 'equalize 0.8s infinite alternate ease-in-out' : 'none', animationDelay: '0.4s' }}></div>
            <div style={{ width: '6px', height: '20px', backgroundColor: stateColor, borderRadius: '4px', animation: isMicrophoneActive ? 'equalize 0.8s infinite alternate ease-in-out' : 'none', animationDelay: '0.2s' }}></div>
          </div>

          <p style={{ marginTop: '24px', color: stateColor, fontSize: '16px', fontWeight: '700', textAlign: 'center', minHeight: '48px' }}>
            {liveTranscript}
          </p>
        </div>

        {/* Enterprise Command Audit Log */}
        <div style={{ flex: '2', minWidth: '400px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ color: 'rgb(15, 23, 42)', fontSize: '16px', fontWeight: '800', margin: '0 0 16px 0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            NLP Execution Audit Log
          </h3>
          
          <div style={{ flex: '1', border: '1px solid rgb(226, 232, 240)', borderRadius: '12px', overflow: 'hidden', backgroundColor: 'rgb(255, 255, 255)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead style={{ backgroundColor: 'rgb(248, 250, 252)', borderBottom: '1px solid rgb(226, 232, 240)' }}>
                <tr>
                  <th style={{ padding: '16px', color: 'rgb(100, 116, 139)', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Timestamp</th>
                  <th style={{ padding: '16px', color: 'rgb(100, 116, 139)', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Parsed Action</th>
                  <th style={{ padding: '16px', color: 'rgb(100, 116, 139)', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {commandAuditLog.length === 0 ? (
                  <tr>
                    <td colSpan="3" style={{ padding: '32px', textAlign: 'center', color: 'rgb(148, 163, 184)', fontWeight: '600' }}>
                      No voice commands recorded in current session.
                    </td>
                  </tr>
                ) : (
                  commandAuditLog.map((log) => (
                    <tr key={log.id} style={{ borderBottom: '1px solid rgb(241, 245, 249)' }}>
                      <td style={{ padding: '16px', color: 'rgb(100, 116, 139)', fontSize: '14px', fontWeight: '600' }}>{log.timestamp}</td>
                      <td style={{ padding: '16px', color: 'rgb(15, 23, 42)', fontSize: '14px', fontWeight: '700' }}>{log.action}</td>
                      <td style={{ padding: '16px' }}>
                        <span style={{ 
                          backgroundColor: log.status.includes('Failed') ? 'rgb(254, 242, 242)' : 'rgb(239, 253, 244)', 
                          color: log.status.includes('Failed') ? 'rgb(220, 38, 38)' : 'rgb(22, 163, 74)', 
                          padding: '4px 12px', borderRadius: '12px', fontSize: '12px', fontWeight: '800' 
                        }}>
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  )
}

export default VoiceControlCenter
import React from 'react'
import { useVoice } from '../../context/VoiceContext.jsx'

function VoiceControlPage() {
  let { isMicrophoneActive, liveTranscript, voiceFeedbackState, commandAuditLog, initializeVoiceCommand } = useVoice()

  let resolveStateColor = () => {
    switch (voiceFeedbackState) {
      case 'listening': return 'rgb(14, 165, 233)' 
      case 'processing': return 'rgb(250, 204, 21)' 
      case 'success': return 'rgb(34, 197, 94)'    
      case 'error': return 'rgb(239, 68, 68)'      
      default: return 'rgb(15, 23, 42)'         
    }
  }

  let activeColor = resolveStateColor()

  // Helper function to safely format timestamps coming from the Spring Boot backend
  let formatTime = (timestampArrayOrString) => {
    if (!timestampArrayOrString) return 'Unknown Time';
    try {
      // If Spring Boot sends an ISO string or standard date
      let date = new Date(timestampArrayOrString);
      if (!isNaN(date.getTime())) {
        return date.toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' });
      }
      return timestampArrayOrString.toString(); // Fallback
    } catch (e) {
      return timestampArrayOrString.toString();
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', maxWidth: '900px', margin: '0 auto', paddingBottom: '40px' }}>
      
      {/* CSS FOR DYNAMIC HOVER EFFECTS */}
      <style>
        {`
          .hover-voice-card {
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          }
          /* Zooms in slightly and lifts on the Y-axis with a Skyblue glow */
          .hover-voice-card:hover {
            transform: translateY(-10px) scale(1.02);
            box-shadow: 0 30px 60px rgba(14, 165, 233, 0.2) !important;
            border-color: rgb(14, 165, 233) !important;
          }
          
          /* Subtle row highlight for the table */
          .hover-table-row {
            transition: background-color 0.2s ease;
          }
          .hover-table-row:hover {
            background-color: rgb(240, 248, 255) !important;
          }

          /* Subtle hover for command pills */
          .command-pill {
            transition: all 0.2s ease;
            cursor: default;
          }
          .command-pill:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          }
        `}
      </style>

      <header style={{ textAlign: 'center' }}>
        <h1 style={{ color: 'rgb(10, 10, 10)', fontSize: '36px', fontWeight: '800', margin: '0 0 8px 0' }}>Voice Control Center</h1>
        <p style={{ color: 'rgb(100, 116, 139)', fontSize: '16px', fontWeight: '600' }}>Command your HOD Cabin circuits using natural speech triggers.</p>
      </header>

      {/* Main Voice Interaction Card (With Hover Effect) */}
      <div className="hover-voice-card" style={{ backgroundColor: 'rgb(255, 255, 255)', borderRadius: '24px', padding: '60px 40px', border: '2px solid rgb(224, 242, 254)', boxShadow: '0 12px 24px rgb(200, 215, 230)', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
        
        {/* Pulsing Mic Visual */}
        <div style={{ position: 'relative', marginBottom: '40px' }}>
          {isMicrophoneActive && (
            <div style={{ 
              position: 'absolute', top: '-15px', left: '-15px', right: '-15px', bottom: '-15px', 
              borderRadius: '50%', border: `2px solid ${activeColor}`, 
              animation: 'ping 1.5s infinite' 
            }}></div>
          )}
          
          <button 
            onClick={initializeVoiceCommand}
            disabled={isMicrophoneActive}
            style={{
              width: '120px', height: '120px', borderRadius: '50%', border: 'none', cursor: isMicrophoneActive ? 'not-allowed' : 'pointer',
              backgroundColor: isMicrophoneActive ? activeColor : 'rgb(255, 255, 255)',
              boxShadow: '0 10px 20px rgb(200, 215, 230)',
              display: 'flex', justifyContent: 'center', alignItems: 'center', transition: 'all 0.3s ease', zIndex: 10
            }}
          >
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={isMicrophoneActive ? 'white' : activeColor} strokeWidth="2.5">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="22"></line>
            </svg>
          </button>
        </div>

        <h2 style={{ color: activeColor, fontSize: '26px', fontWeight: '800', textAlign: 'center', minHeight: '40px', margin: '0 0 20px 0' }}>
          {voiceFeedbackState === 'idle' ? 'Standby' : voiceFeedbackState.toUpperCase()}
        </h2>

        <div style={{ backgroundColor: 'rgb(250, 252, 255)', padding: '24px', borderRadius: '16px', width: '100%', border: '1px solid rgb(241, 245, 249)', textAlign: 'center' }}>
          <p style={{ color: 'rgb(15, 23, 42)', fontSize: '18px', fontWeight: '700', margin: 0 }}>
            {liveTranscript || 'Awaiting command...'}
          </p>
        </div>

        {/* CATCHY SUGGESTED COMMANDS SECTION */}
        <div style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
          <span style={{ color: 'rgb(148, 163, 184)', fontSize: '12px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Try Saying:
          </span>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <span className="command-pill" style={{ padding: '8px 16px', backgroundColor: 'rgb(240, 248, 255)', color: 'rgb(14, 165, 233)', borderRadius: '12px', fontSize: '13px', fontWeight: '800', border: '1px solid rgb(224, 242, 254)' }}>
              "Turn on the Fan"
            </span>
            <span className="command-pill" style={{ padding: '8px 16px', backgroundColor: 'rgb(220, 252, 231)', color: 'rgb(21, 128, 61)', borderRadius: '12px', fontSize: '13px', fontWeight: '800', border: '1px solid rgb(187, 247, 208)' }}>
              "Turn on all"
            </span>
            <span className="command-pill" style={{ padding: '8px 16px', backgroundColor: 'rgb(254, 242, 242)', color: 'rgb(220, 38, 38)', borderRadius: '12px', fontSize: '13px', fontWeight: '800', border: '1px solid rgb(254, 202, 202)' }}>
              "Turn off all"
            </span>
          </div>
        </div>

      </div>

      {/* Command History */}
      <div>
        <h3 style={{ color: 'rgb(10, 10, 10)', fontSize: '18px', fontWeight: '800', margin: '0 0 16px 0' }}>Security Audit Log</h3>
        <div style={{ border: '1px solid rgb(226, 232, 240)', borderRadius: '16px', overflow: 'hidden', backgroundColor: 'rgb(255, 255, 255)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ backgroundColor: 'rgb(248, 250, 252)' }}>
              <tr>
                <th style={{ padding: '16px 24px', color: 'rgb(100, 116, 139)', fontSize: '12px', fontWeight: '800', textTransform: 'uppercase' }}>Timestamp</th>
                <th style={{ padding: '16px 24px', color: 'rgb(100, 116, 139)', fontSize: '12px', fontWeight: '800', textTransform: 'uppercase' }}>User / Source</th>
                <th style={{ padding: '16px 24px', color: 'rgb(100, 116, 139)', fontSize: '12px', fontWeight: '800', textTransform: 'uppercase' }}>Detected Intent</th>
                <th style={{ padding: '16px 24px', color: 'rgb(100, 116, 139)', fontSize: '12px', fontWeight: '800', textTransform: 'uppercase' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {/* Handle Empty State */}
              {!commandAuditLog || commandAuditLog.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ padding: '40px', textAlign: 'center', color: 'rgb(148, 163, 184)', fontSize: '14px', fontWeight: '600' }}>
                    No voice activity logged yet. Speak a command to initialize the audit trail.
                  </td>
                </tr>
              ) : (
                /* Handle Live Database Rows */
                commandAuditLog.map((log, index) => (
                  <tr key={log.id || index} className="hover-table-row" style={{ borderBottom: '1px solid rgb(248, 250, 252)' }}>
                    <td style={{ padding: '16px 24px', color: 'rgb(100, 116, 139)', fontSize: '13px', fontWeight: '600' }}>
                      {formatTime(log.timestamp || log.recordedAt)}
                    </td>
                    <td style={{ padding: '16px 24px', color: 'rgb(14, 165, 233)', fontSize: '13px', fontWeight: '800' }}>
                      {log.triggeredBy || 'System'}
                    </td>
                    <td style={{ padding: '16px 24px', color: 'rgb(15, 23, 42)', fontSize: '14px', fontWeight: '800' }}>
                      {log.action}
                    </td>
                    <td style={{ padding: '16px 24px' }}>
                      <span style={{ 
                        padding: '6px 14px', borderRadius: '12px', fontSize: '11px', fontWeight: '800',
                        backgroundColor: (log.status || '').includes('Failed') ? 'rgb(254, 242, 242)' : 'rgb(220, 252, 231)',
                        color: (log.status || '').includes('Failed') ? 'rgb(239, 68, 68)' : 'rgb(21, 128, 61)'
                      }}>
                        {(log.status || 'UNKNOWN').toUpperCase()}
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
  )
}

export default VoiceControlPage
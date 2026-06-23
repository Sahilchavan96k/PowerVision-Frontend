import React from 'react'
import '../../styles/components.css'
import { useVoice } from '../../context/VoiceContext.jsx'

function VoiceFeedback() {
  let { isListening } = useVoice()

  return (
    <div className="voice-feedback-container">
      {isListening ? (
        <div className="equalizer">
          <div className="bar bar-1"></div>
          <div className="bar bar-2"></div>
          <div className="bar bar-3"></div>
          <div className="bar bar-4"></div>
          <div className="bar bar-5"></div>
        </div>
      ) : (
        <div className="standby-indicator">
          <div className="standby-dot"></div>
          <span className="standby-text">Ready</span>
        </div>
      )}
    </div>
  )
}

export default VoiceFeedback
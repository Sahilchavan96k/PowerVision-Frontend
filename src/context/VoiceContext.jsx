import React, { createContext, useState, useContext, useEffect } from 'react'
import axios from 'axios'
import { useEnergy } from './EnergyContext.jsx'
import { useAuth } from './AuthContext.jsx'

let VoiceContext = createContext()

function VoiceProvider({ children }) {
  let { executeRelayCommand } = useEnergy()
  let { userSession } = useAuth() // Fetch the logged-in user to stamp the audit logs!

  // Core voice interaction states
  let [isMicrophoneActive, setIsMicrophoneActive] = useState(false)
  let [liveTranscript, setLiveTranscript] = useState('Standby. Click the microphone to initialize.')
  let [voiceFeedbackState, setVoiceFeedbackState] = useState('idle') // idle, listening, processing, success, error
  
  // Audit log for enterprise tracking
  let [commandAuditLog, setCommandAuditLog] = useState([])

  // Safely initialize the Web Speech API
  let SpeechRecognitionEngine = window.SpeechRecognition || window.webkitSpeechRecognition
  let recognitionInstance = null

  if (SpeechRecognitionEngine) {
    recognitionInstance = new SpeechRecognitionEngine()
    recognitionInstance.continuous = false
    recognitionInstance.interimResults = false
    recognitionInstance.lang = 'en-US'
  }

  // Fetch the latest logs from the MySQL Database on boot
  let fetchRecentAuditLogs = async () => {
    if (!localStorage.getItem('pv_auth_token')) return;
    try {
      let response = await axios.get('http://localhost:8080/api/v1/system/audit-log/recent')
      if (response.data && response.data.success) {
        setCommandAuditLog(response.data.data)
      }
    } catch (error) {
      console.error('PowerVision AI: Failed to fetch recent audit logs.', error)
    }
  }

  useEffect(() => {
    fetchRecentAuditLogs()
  }, [])

  let initializeVoiceCommand = () => {
    if (!recognitionInstance) {
      setLiveTranscript('Critical Error: Web Speech API is not supported in this browser environment.')
      setVoiceFeedbackState('error')
      return
    }

    try {
      recognitionInstance.start()
    } catch (error) {
      console.error('PowerVision AI: Voice engine already running or blocked.', error)
    }
  }

  // Bind recognition events
  if (recognitionInstance) {
    recognitionInstance.onstart = () => {
      setIsMicrophoneActive(true)
      setVoiceFeedbackState('listening')
      setLiveTranscript('Acoustic sensors active. Awaiting command...')
    }

    recognitionInstance.onresult = (event) => {
      let rawTranscript = event.results[0][0].transcript.toLowerCase()
      setLiveTranscript(`Captured: "${rawTranscript}"`)
      setVoiceFeedbackState('processing')
      
      processNaturalLanguage(rawTranscript)
    }

    recognitionInstance.onerror = (event) => {
      setIsMicrophoneActive(false)
      setVoiceFeedbackState('error')
      setLiveTranscript(`Acoustic Error: ${event.error}`)
      logCommandToAudit('Unknown Audio', 'Failed - Audio Error')
    }

    recognitionInstance.onend = () => {
      setIsMicrophoneActive(false)
      // Reset state back to idle after a few seconds unless an error is showing
      setTimeout(() => {
        setVoiceFeedbackState(prev => prev === 'listening' ? 'idle' : prev)
      }, 3000)
    }
  }

  // Enterprise NLP processing block
  let processNaturalLanguage = async (spokenText) => {
    let targetCommandState = null

    // 1. Identify Intent Action FIRST
    if (spokenText.includes('turn on') || spokenText.includes('switch on') || spokenText.includes('activate') || spokenText.includes('engage')) {
      targetCommandState = 'ON'
    } else if (spokenText.includes('turn off') || spokenText.includes('switch off') || spokenText.includes('deactivate') || spokenText.includes('shutdown')) {
      targetCommandState = 'OFF'
    }

    // 2. Check for the "ALL" override command
    if (spokenText.includes('all') || spokenText.includes('everything')) {
      if (targetCommandState) {
        setLiveTranscript(`NLP Match: Engaging ALL CIRCUITS to ${targetCommandState}`)
        setVoiceFeedbackState('success')
        
        // Loop through all known devices and trigger them via EnergyContext
        let allDevices = ['fan', 'bulb', 'pc']
        allDevices.forEach(device => {
          executeRelayCommand(device, targetCommandState)
        })

        await logCommandToAudit(`Triggered ALL CIRCUITS -> ${targetCommandState}`, 'Executed')
        return // Stop processing so it doesn't hit the single device logic
      }
    }

    // 3. Identify Individual Target Node
    let targetDeviceId = null
    if (spokenText.includes('fan') || spokenText.includes('ventilation') || spokenText.includes('hvac')) {
      targetDeviceId = 'fan'
    } else if (spokenText.includes('bulb') || spokenText.includes('light') || spokenText.includes('illumination')) {
      targetDeviceId = 'bulb'
    } else if (spokenText.includes('pc') || spokenText.includes('computer') || spokenText.includes('workstation')) {
      targetDeviceId = 'pc'
    }

    // 4. Execution & Logging for Single Devices
    if (targetDeviceId && targetCommandState) {
      setLiveTranscript(`NLP Match: Engaging ${targetDeviceId.toUpperCase()} to ${targetCommandState}`)
      setVoiceFeedbackState('success')
      
      // Trigger the hardware via EnergyContext
      executeRelayCommand(targetDeviceId, targetCommandState)
      
      await logCommandToAudit(`Triggered ${targetDeviceId.toUpperCase()} -> ${targetCommandState}`, 'Executed')
    } else {
      setLiveTranscript('NLP Warning: Intent or target node could not be classified. Please repeat.')
      setVoiceFeedbackState('error')
      await logCommandToAudit(`Unrecognized syntax: "${spokenText}"`, 'Failed - NLP Miss')
    }
  }

  // Maintains a rolling log of interactions via Spring Boot Database
  let logCommandToAudit = async (parsedAction, executionStatus) => {
    let userName = userSession?.user?.name || 'Unknown User'

    let payload = {
      action: parsedAction,
      status: executionStatus,
      triggeredBy: `${userName} (Voice)`
    }

    try {
      // 1. Push the log to MySQL via Spring Boot
      await axios.post('http://localhost:8080/api/v1/system/audit-log', payload)
      
      // 2. Refresh the local state from the database so the UI updates
      fetchRecentAuditLogs()
    } catch (error) {
      console.error('PowerVision AI: Failed to save audit log to database.', error)
    }
  }

  let providerValue = {
    isMicrophoneActive,
    liveTranscript,
    voiceFeedbackState,
    commandAuditLog,
    initializeVoiceCommand
  }

  return (
    <VoiceContext.Provider value={providerValue}>
      {children}
    </VoiceContext.Provider>
  )
}

function useVoice() {
  return useContext(VoiceContext)
}

export { VoiceProvider, useVoice }
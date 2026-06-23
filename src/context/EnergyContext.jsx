import React, { createContext, useState, useContext, useEffect } from 'react'
import axios from 'axios'

let EnergyContext = createContext()

function EnergyProvider({ children }) {
  let [appliances, setAppliances] = useState([])

  // State for Java Smile ML prediction endpoints
  let [mlForecasting, setMlForecasting] = useState({
    currentBillingCycle: 0.00,
    predictedNextBill: 0.00,
    confidenceScore: 'Pending',
    isProcessing: false,
    lastModelRun: 'Never'
  })

  // System-wide health monitoring
  let [systemDiagnostics, setSystemDiagnostics] = useState({
    apiStatus: 'Initializing',
    activeRelays: 0,
    totalGridLoad: 0,
    connectionLatency: 0
  })

  // Fetches live data from MySQL and updates the UI
  let fetchLiveGridData = async () => {
    if (!localStorage.getItem('pv_auth_token')) return;
    let startTime = Date.now()
    try {
      // 1. Fetch Appliance Data
      let appResponse = await axios.get('http://localhost:8080/api/v1/appliances')
      if (appResponse.data.success) {
        setAppliances(appResponse.data.data.map(app => ({
          id: app.id,
          name: app.name,
          status: app.status,
          voltage: app.voltage || 0.0,
          current: app.current || 0.0,
          power: app.powerWatts || 0.0,
          energyKwh: app.currentCost || 0.0, 
          healthStatus: 'Optimal',
          lastSync: new Date().toLocaleTimeString()
        })))
      }

      // 2. Fetch System Health & Grid Stats
      let healthRes = await axios.get('http://localhost:8080/api/v1/system/health')
      let statsRes = await axios.get('http://localhost:8080/api/v1/analytics/grid-stats')
      
      let endTime = Date.now()

      if (healthRes.data.success && statsRes.data.success) {
        setSystemDiagnostics({
          apiStatus: 'Connected',
          activeRelays: statsRes.data.data.activeCircuits,
          totalGridLoad: statsRes.data.data.totalWatts,
          connectionLatency: endTime - startTime
        })
      }
    } catch (error) {
      console.error('PowerVision AI: Backend sync failure.', error)
      setSystemDiagnostics(prev => ({
        ...prev,
        apiStatus: 'Disconnected - Retrying'
      }))
    }
  }

  // Initial boot sequence and 3-second polling loop
  useEffect(() => {
    fetchLiveGridData() // Fetch immediately on load
    
    // Set up the heartbeat to fetch new ESP32 data every 5 seconds
    let syncInterval = setInterval(fetchLiveGridData, 5000)
    
    // Cleanup interval when component unmounts
    return () => clearInterval(syncInterval)
  }, [])

  // Robust Optimistic UI Toggle with Error Rollback
  let executeRelayCommand = async (deviceId, forcedStatus = null) => {
    let targetDevice = appliances.find(app => app.id === deviceId)
    
    if (!targetDevice) {
      console.warn(`PowerVision AI: Device ID ${deviceId} not found in grid topology.`)
      return
    }

    let previousStatus = targetDevice.status
    let intendedStatus = forcedStatus ? forcedStatus : (previousStatus === 'ON' ? 'OFF' : 'ON')

    // 1. Provide immediate perceived performance to the user
    setAppliances(prevAppliances => 
      prevAppliances.map(app => 
        app.id === deviceId ? { ...app, status: intendedStatus, lastSync: 'Command sent...' } : app
      )
    )

    // 2. Hardware Communication (Mapped to our actual Spring Boot API)
    try {
      let payload = { command: intendedStatus }
      
      let response = await axios.put(`http://localhost:8080/api/v1/appliances/${deviceId}/toggle`, payload)
      
      if (response.data.success) {
        setAppliances(prevAppliances => 
          prevAppliances.map(app => 
            app.id === deviceId ? { ...app, lastSync: new Date().toLocaleTimeString(), healthStatus: 'Optimal' } : app
          )
        )
      } else {
        throw new Error(`Unexpected hardware response.`)
      }
      
    } catch (error) {
      console.error(`PowerVision AI: ESP32 Relay Command Failed for ${deviceId}`, error)
      
      // 3. Automated Rollback on Hardware Failure
      setAppliances(prevAppliances => 
        prevAppliances.map(app => 
          app.id === deviceId ? { 
            ...app, 
            status: previousStatus, 
            healthStatus: 'Hardware Fault',
            lastSync: 'Sync Failed' 
          } : app
        )
      )
    }
  }

  // Java Smile ML Execution Trigger
  let triggerSmilePrediction = async (deviceId = 'fan') => {
    setMlForecasting(prev => ({ ...prev, isProcessing: true }))
    
    try {
      // Mapped to our Java Smile OLS Regression API
      let response = await axios.get(`http://localhost:8080/api/v1/analytics/predict-bill/${deviceId}`)
      
      if (response.data.success) {
        let predictionData = response.data.data;
        
        setMlForecasting(prev => ({
          ...prev,
          predictedNextBill: predictionData.predictedMonthlyCost,
          confidenceScore: predictionData.confidenceInterval,
          isProcessing: false,
          lastModelRun: new Date().toLocaleTimeString()
        }))
      }
    } catch (error) {
      console.error('PowerVision AI: Java Smile Engine failed to compute regression.', error)
      
      // Fallback state for resilient UI
      setMlForecasting(prev => ({ 
        ...prev, 
        isProcessing: false,
        confidenceScore: 'Error fetching model',
        lastModelRun: 'Failed'
      }))
    }
  }

  let providerValue = {
    appliances,
    systemDiagnostics,
    mlForecasting,
    fetchLiveGridData,
    executeRelayCommand,
    triggerSmilePrediction
  }

  return (
    <EnergyContext.Provider value={providerValue}>
      {children}
    </EnergyContext.Provider>
  )
}

function useEnergy() {
  return useContext(EnergyContext)
}

export { EnergyProvider, useEnergy }
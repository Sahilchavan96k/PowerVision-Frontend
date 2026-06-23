import React, { useState } from 'react'
import { useEnergy } from '../../context/EnergyContext.jsx'
import '../../styles/dashboard.css'

function ApplianceMonitoring() {
  // Pulling live ESP32 data and our exact execution function from the global context
  let { appliances, executeRelayCommand } = useEnergy()
  
  // Local state to show a loading spinner on individual buttons when clicked
  let [isProcessingDevice, setIsProcessingDevice] = useState({})

  // This safely handles the click and talks to the Spring Boot backend
  let triggerRelayAction = async (deviceId) => {
    setIsProcessingDevice(prev => ({ ...prev, [deviceId]: true }))
    // Send the command to Spring Boot via our Context
    await executeRelayCommand(deviceId)
    setIsProcessingDevice(prev => ({ ...prev, [deviceId]: false }))
  }

  /**
   * Plain Name Filter
   * Maps hardware IDs to the three specific cabin devices
   */
  let getPlainName = (name) => {
    if (!name) return 'Unknown Node'
    let n = name.toLowerCase()
    if (n.includes('light') || n.includes('bulb')) return 'Bulb'
    if (n.includes('hvac') || n.includes('fan')) return 'Fan'
    if (n.includes('workstation') || n.includes('pc')) return 'PC'
    return name
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* CSS FOR DYNAMIC HOVER EFFECTS */}
      <style>
        {`
          .hover-card {
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          }
          .hover-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 25px 50px rgba(14, 165, 233, 0.2) !important;
            border-color: rgb(14, 165, 233) !important;
          }
          .hover-action-btn {
            transition: all 0.3s ease;
          }
          .hover-action-btn:hover:not(:disabled) {
            transform: translateY(-4px);
            box-shadow: 0 15px 30px rgba(10, 10, 10, 0.2) !important;
            filter: brightness(1.1);
          }
          .spinner-ring {
            display: inline-block;
            width: 14px;
            height: 14px;
            border: 2px solid rgba(255,255,255,0.3);
            border-radius: 50%;
            border-top-color: #fff;
            animation: spin 1s ease-in-out infinite;
            margin-right: 8px;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}
      </style>

      {/* Catchy Main Header */}
      <div style={{ textAlign: 'left', borderLeft: '8px solid rgb(14, 165, 233)', paddingLeft: '24px' }}>
        <h1 style={{ color: 'rgb(10, 10, 10)', fontSize: '42px', fontWeight: '900', margin: 0, letterSpacing: '-1.5px' }}>
          HOD Cabin Overview
        </h1>
        <p style={{ color: 'rgb(80, 90, 100)', fontSize: '18px', fontWeight: '600', marginTop: '4px' }}>
          Live status of the Bulb, Fan, and PC circuits.
        </p>
      </div>

      {/* THREE IN ONE ROW: Main Grid Container */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
        gap: '24px',
        alignItems: 'stretch'
      }}>
        
        {appliances?.map((app) => {
          let isON = app.status === 'ON'
          let isLoading = isProcessingDevice[app.id]
          let deviceName = getPlainName(app.name)
          
          return (
            <div key={app.id} className="hover-card" style={{ 
              backgroundColor: 'rgb(255, 255, 255)',
              borderRadius: '24px',
              padding: '28px',
              border: '2px solid rgb(240, 248, 255)',
              boxShadow: isON ? '0 20px 40px rgb(215, 235, 250)' : '0 10px 20px rgb(240, 245, 250)',
              display: 'flex',
              flexDirection: 'column'
            }}>
              
              {/* Header: Name and Status Dot */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h2 style={{ fontSize: '28px', fontWeight: '900', color: 'rgb(10, 10, 10)', margin: 0 }}>
                  {deviceName}
                </h2>
                <div style={{ 
                  padding: '6px 14px', borderRadius: '10px', fontSize: '12px', fontWeight: '800',
                  backgroundColor: isON ? 'rgb(34, 197, 94)' : 'rgb(239, 68, 68)',
                  color: 'white', boxShadow: isON ? '0 4px 10px rgb(34, 197, 94)' : 'none'
                }}>
                  {isON ? 'ACTIVE' : 'OFF'}
                </div>
              </div>

              {/* Central Metric: Power Load */}
              <div style={{ 
                backgroundColor: 'rgb(248, 250, 255)', 
                padding: '20px', 
                borderRadius: '16px', 
                textAlign: 'center',
                marginBottom: '20px',
                border: '1px solid rgb(224, 242, 254)'
              }}>
                <span style={{ display: 'block', fontSize: '11px', fontWeight: '800', color: 'rgb(14, 165, 233)', textTransform: 'uppercase', marginBottom: '8px' }}>
                  Live Active Power
                </span>
                <span style={{ fontSize: '28px', fontWeight: '900', color: 'rgb(10, 10, 10)', letterSpacing: '-0.5px' }}>
                  {(app.power ?? 0).toFixed(1)} <span style={{ fontSize: '16px', color: 'rgb(100, 116, 139)' }}>W</span>
                </span>
              </div>

              {/* Sub Metrics: Voltage & Current */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
                <div style={{ textAlign: 'center' }}>
                  <span style={{ display: 'block', fontSize: '10px', fontWeight: '800', color: 'rgb(148, 163, 184)' }}>VOLTAGE</span>
                  <span style={{ fontSize: '18px', fontWeight: '800', color: 'rgb(10, 10, 10)' }}>{(app.voltage ?? 0).toFixed(1)}V</span>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <span style={{ display: 'block', fontSize: '10px', fontWeight: '800', color: 'rgb(148, 163, 184)' }}>CURRENT</span>
                  <span style={{ fontSize: '18px', fontWeight: '800', color: 'rgb(10, 10, 10)' }}>{(app.current ?? 0).toFixed(2)}A</span>
                </div>
              </div>

              {/* Economic Block: Current Bill */}
              <div style={{ 
                marginTop: 'auto', 
                padding: '20px', 
                borderRadius: '16px', 
                backgroundColor: isON ? 'rgb(14, 165, 233)' : 'rgb(250, 252, 255)',
                color: isON ? 'white' : 'rgb(10, 10, 10)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                transition: 'all 0.3s ease'
              }}>
                <span style={{ fontWeight: '700', fontSize: '14px' }}>Est. Cost:</span>
                <span style={{ fontSize: '24px', fontWeight: '900' }}>₹ {(app.energyKwh ?? 0).toFixed(2)}</span>
              </div>

              {/* Action Button */}
              <button 
                onClick={() => triggerRelayAction(app.id)}
                disabled={isLoading}
                className="hover-action-btn"
                style={{
                  width: '100%',
                  marginTop: '16px',
                  padding: '16px',
                  borderRadius: '12px',
                  border: 'none',
                  backgroundColor: isON ? 'rgb(10, 10, 10)' : 'rgb(240, 248, 255)',
                  color: isON ? 'white' : 'rgb(14, 165, 233)',
                  fontSize: '14px',
                  fontWeight: '800',
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  opacity: isLoading ? 0.7 : 1
                }}
              >
                {isLoading ? (
                  <><span className="spinner-ring"></span> Transmitting...</>
                ) : (
                  isON ? 'STOP DEVICE' : 'START DEVICE'
                )}
              </button>

            </div>
          )
        })}

      </div>

      {/* Safety Compliance Footer */}
      <div style={{ 
        marginTop: '20px', 
        padding: '20px 30px', 
        backgroundColor: 'white', 
        borderRadius: '20px', 
        border: '1px solid rgb(224, 242, 254)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '15px'
      }}>
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'rgb(34, 197, 94)' }}></div>
        <p style={{ margin: 0, color: 'rgb(80, 90, 100)', fontSize: '14px', fontWeight: '700' }}>
          All circuits are currently monitored by ESP32 Security Nodes.
        </p>
      </div>

    </div>
  )
}

export default ApplianceMonitoring
import React, { useState } from 'react'
import { useEnergy } from '../../context/EnergyContext.jsx'
import '../../styles/dashboard.css'

function SmartDeviceCard() {
  let { appliances, executeRelayCommand } = useEnergy()
  let [isProcessingDevice, setIsProcessingDevice] = useState({})

  let triggerRelayAction = async (deviceId) => {
    setIsProcessingDevice(prev => ({ ...prev, [deviceId]: true }))
    
    // Uses the Context API to handle optimistic UI and Axios calls to Spring Boot
    await executeRelayCommand(deviceId)
    
    setIsProcessingDevice(prev => ({ ...prev, [deviceId]: false }))
  }

  let resolvePowerLoadColor = (powerValue) => {
    let safeValue = powerValue || 0;
    if (safeValue === 0) return 'rgb(148, 163, 184)'
    if (safeValue < 100) return 'rgb(22, 163, 74)'
    if (safeValue < 300) return 'rgb(202, 138, 4)'
    return 'rgb(220, 38, 38)'
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '32px' }}>
      {appliances?.map((device) => {
        let isDeviceOn = device.status === 'ON'
        let isLoading = isProcessingDevice[device.id]
        
        return (
          <div key={device.id} className="enterprise-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            
            {/* Header: Identity and Health */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2px solid rgb(241, 245, 249)', paddingBottom: '20px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'rgb(239, 246, 255)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  {device.id === 'bulb' && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgb(37, 99, 235)" strokeWidth="2.5"><path d="M9 18h6m-3 3v-3M6.3 7.3a7 7 0 1 1 11.4 0c1.4 1.8 1.3 4.5.3 6.3a3 3 0 0 1-2.7 1.4H8.7a3 3 0 0 1-2.7-1.4c-1-1.8-1.1-4.5.3-6.3z"></path></svg>}
                  {device.id === 'fan' && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgb(37, 99, 235)" strokeWidth="2.5"><path d="M12 12c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5z"></path><path d="M12 2v10M2 12h10m10 0H12"></path></svg>}
                  {device.id === 'pc' && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgb(37, 99, 235)" strokeWidth="2.5"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>}
                </div>
                <div>
                  <h3 style={{ color: 'rgb(15, 23, 42)', fontSize: '20px', fontWeight: '800', margin: '0 0 6px 0' }}>{device.name}</h3>
                  <p style={{ color: 'rgb(100, 116, 139)', fontSize: '13px', margin: 0, fontWeight: '600' }}>UID: ESP32-{device.id.toUpperCase()}</p>
                </div>
              </div>
              
              <div style={{ backgroundColor: isDeviceOn ? 'rgb(220, 252, 231)' : 'rgb(241, 245, 249)', color: isDeviceOn ? 'rgb(21, 128, 61)' : 'rgb(100, 116, 139)', padding: '8px 16px', borderRadius: '24px', fontSize: '13px', fontWeight: '800' }}>
                {device.status}
              </div>
            </div>

            {/* Hardware Metrics Grid */}
            <div className="metric-grid-container" style={{ marginBottom: '32px' }}>
              <div className="metric-box-light">
                <span className="metric-label-text">Voltage RMS</span>
                <div>
                  {/* Null-safe math operations */}
                  <span className="metric-value-text">{(device.voltage ?? 0).toFixed(1)}</span>
                  <span className="metric-unit-text">V</span>
                </div>
              </div>
              
              <div className="metric-box-light">
                <span className="metric-label-text">Line Current</span>
                <div>
                  <span className="metric-value-text">{(device.current ?? 0).toFixed(2)}</span>
                  <span className="metric-unit-text">A</span>
                </div>
              </div>
              
              <div className="metric-box-light" style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span className="metric-label-text">Active Power</span>
                  <div>
                    <span className="metric-value-text" style={{ color: resolvePowerLoadColor(device.power) }}>{(device.power ?? 0).toFixed(1)}</span>
                    <span className="metric-unit-text" style={{ color: 'rgb(100, 116, 139)' }}>Watts</span>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className="metric-label-text">Energy Usage</span>
                  <div>
                    <span className="metric-value-text" style={{ color: 'rgb(37, 99, 235)' }}>{(device.energyKwh ?? 0).toFixed(2)}</span>
                    <span className="metric-unit-text" style={{ color: 'rgb(100, 116, 139)' }}>kWh</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Controls & Footer */}
            <div style={{ marginTop: 'auto' }}>
              <button
                disabled={isLoading}
                onClick={() => triggerRelayAction(device.id)}
                className={`btn-enterprise ${isDeviceOn ? 'btn-action-off' : 'btn-action-on'}`}
              >
                {isLoading ? (
                  <><span className="spinner-ring"></span> Transmitting...</>
                ) : (
                  isDeviceOn ? 'Cut Power Circuit' : 'Engage Power Circuit'
                )}
              </button>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px', padding: '0 8px' }}>
                <span style={{ fontSize: '12px', fontWeight: '600', color: 'rgb(148, 163, 184)' }}>
                  Diagnostics: <strong style={{ color: device.healthStatus === 'Optimal' ? 'rgb(22, 163, 74)' : 'rgb(220, 38, 38)' }}>{device.healthStatus || 'Unknown'}</strong>
                </span>
                <span style={{ fontSize: '12px', fontWeight: '600', color: 'rgb(148, 163, 184)' }}>
                  Sync: {device.lastSync || 'Pending'}
                </span>
              </div>
            </div>

          </div>
        )
      })}
    </div>
  )
}

export default SmartDeviceCard
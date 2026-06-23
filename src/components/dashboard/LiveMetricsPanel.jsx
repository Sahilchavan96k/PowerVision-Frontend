import React from 'react'
import { useEnergy } from '../../context/EnergyContext.jsx'
import '../../styles/dashboard.css'

function LiveMetricsPanel() {
  let { systemDiagnostics, mlForecasting, appliances } = useEnergy()

  // Calculate dynamic totals from the live grid
  let totalActivePower = appliances.reduce((sum, app) => app.status === 'ON' ? sum + app.power : sum, 0)
  let totalEnergyConsumed = appliances.reduce((sum, app) => sum + app.energyKwh, 0)
  
  let isApiHealthy = systemDiagnostics.apiStatus === 'Connected'

  return (
    <div className="enterprise-card" style={{ display: 'flex', flexWrap: 'wrap', gap: '32px', alignItems: 'center', justifyContent: 'space-between' }}>
      
      {/* System Identity & Health */}
      <div style={{ flex: '1', minWidth: '280px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '800', backgroundColor: isApiHealthy ? 'rgb(220, 252, 231)' : 'rgb(254, 226, 226)',color: isApiHealthy ? 'rgb(21, 128, 61)' : 'rgb(185, 28, 28)',display: 'flex', alignItems: 'center',gap: '8px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: isApiHealthy ? 'rgb(34, 197, 94)' : 'rgb(239, 68, 68)' }}></div>
            {systemDiagnostics.apiStatus.toUpperCase()}
          </div>
          <span style={{ color: 'rgb(100, 116, 139)', fontSize: '13px', fontWeight: '600' }}>
            Latency: {systemDiagnostics.connectionLatency}ms
          </span>
        </div>
        
        <h2 style={{ color: 'rgb(15, 23, 42)', fontSize: '24px', fontWeight: '800', margin: '0 0 8px 0' }}>
          Grid Aggregates
        </h2>
        <p style={{ color: 'rgb(100, 116, 139)', fontSize: '14px', margin: 0, fontWeight: '500', lineHeight: '1.5' }}>
          Real-time summation of active relays, power draw, and Java Smile regression forecasts.
        </p>
      </div>

      {/* Core Metrics Grid */}
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', flex: '2', justifyContent: 'flex-end' }}>
        
        <div className="metric-box-light" style={{ minWidth: '160px' }}>
          <span className="metric-label-text">Active Nodes</span>
          <div>
            <span className="metric-value-text">{systemDiagnostics.activeRelays}</span>
            <span className="metric-unit-text" style={{ color: 'rgb(100, 116, 139)' }}>/ {appliances.length}</span>
          </div>
        </div>

        <div className="metric-box-light" style={{ minWidth: '160px' }}>
          <span className="metric-label-text">Current Load</span>
          <div>
            <span className="metric-value-text" style={{ color: totalActivePower > 1000 ? 'rgb(220, 38, 38)' : 'rgb(15, 23, 42)' }}>
              {totalActivePower.toFixed(1)}
            </span>
            <span className="metric-unit-text">W</span>
          </div>
        </div>

        <div className="metric-box-light" style={{ minWidth: '160px' }}>
          <span className="metric-label-text">Total Energy</span>
          <div>
            <span className="metric-value-text">{totalEnergyConsumed.toFixed(2)}</span>
            <span className="metric-unit-text">kWh</span>
          </div>
        </div>

        <div className="metric-box-light" style={{ minWidth: '180px', backgroundColor: 'rgb(240, 253, 244)', borderColor: 'rgb(187, 247, 208)' }}>
          <span className="metric-label-text" style={{ color: 'rgb(21, 128, 61)' }}>AI Bill Forecast</span>
          <div>
            <span className="metric-value-text" style={{ color: 'rgb(21, 128, 61)' }}>₹ {mlForecasting.predictedNextBill.toFixed(2)}</span>
          </div>
        </div>

      </div>
    </div>
  )
}

export default LiveMetricsPanel
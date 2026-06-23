import React, { useEffect, useState } from 'react'
import { useEnergy } from '../../context/EnergyContext.jsx'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import '../../styles/dashboard.css'

function BillPredictor() {
  let { mlForecasting, triggerSmilePrediction } = useEnergy()
  
  // State to track if the initial model run has been triggered
  let [hasInitialRun, setHasInitialRun] = useState(false)

  useEffect(() => {
    // Only run if it's the first time AND the model hasn't run yet
    if (!hasInitialRun && mlForecasting.lastModelRun === 'Never') {
      setHasInitialRun(true) // Immediately flip the switch to break the loop
      triggerSmilePrediction()
    }
  }, [mlForecasting.lastModelRun, triggerSmilePrediction, hasInitialRun])

  // Professional Mock Data for Java Smile Regression Plot
  let regressionData = [
    { day: 'Day 1', actualCost: 45, projectedCost: 45 },
    { day: 'Day 5', actualCost: 210, projectedCost: 215 },
    { day: 'Day 10', actualCost: 495, projectedCost: 490 },
    { day: 'Day 15', actualCost: 720, projectedCost: 730 },
    { day: 'Day 20', actualCost: 980, projectedCost: 960 },
    { day: 'Day 25', actualCost: null, projectedCost: 1190 }, 
    { day: 'Day 30', actualCost: null, projectedCost: 1450 } 
  ]

  // Enterprise Tooltip styled with strictly RGB
  let CustomRegressionTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ 
          backgroundColor: 'rgb(255, 255, 255)', 
          border: '2px solid rgb(224, 242, 254)', 
          padding: '16px', 
          borderRadius: '12px', 
          boxShadow: '0 10px 20px rgb(220, 230, 240)' 
        }}>
          <p style={{ color: 'rgb(10, 10, 10)', fontWeight: '800', margin: '0 0 10px 0', borderBottom: '1px solid rgb(240, 248, 255)', paddingBottom: '5px' }}>
            {label}
          </p>
          {payload[0] && <p style={{ color: 'rgb(14, 165, 233)', fontWeight: '800', margin: '0 0 5px 0' }}>Actual: ₹{payload[0].value}</p>}
          {payload[1] && <p style={{ color: 'rgb(34, 197, 94)', fontWeight: '800', margin: '0' }}>AI Forecast: ₹{payload[1].value}</p>}
        </div>
      )
    }
    return null
  }

  return (
    <div className="enterprise-dashboard-layout" style={{ backgroundColor: 'rgb(240, 248, 255)', padding: '20px' }}>
      
      {/* Page Header Area */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '30px' }}>
        <div>
          <h1 className="dashboard-main-title">AI Predictive Billing</h1>
          <p className="dashboard-sub-title">Java Smile Regression Engine Integration</p>
        </div>
        
        <button 
          onClick={() => triggerSmilePrediction()}
          disabled={mlForecasting.isProcessing}
          style={{
            padding: '14px 28px', borderRadius: '12px', border: 'none', 
            backgroundColor: 'rgb(10, 10, 10)', color: 'white',
            fontSize: '15px', fontWeight: '800', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '12px',
            boxShadow: '0 8px 16px rgb(200, 215, 230)',
            opacity: mlForecasting.isProcessing ? 0.6 : 1
          }}
        >
          {mlForecasting.isProcessing ? (
            <span className="spinner-ring" style={{ width: '18px', height: '18px', borderTopColor: 'white' }}></span>
          ) : 'Re-calculate Model'}
        </button>
      </header>

      {/* KPI Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px', marginBottom: '30px' }}>
        
        <div className="enterprise-card" style={{ borderLeft: '8px solid rgb(14, 165, 233)' }}>
          <span className="metric-label-text">Accrued Month-to-Date</span>
          {/* Null-safe rendering to prevent crashes */}
          <p className="metric-value-text">₹ {(mlForecasting.currentBillingCycle || 0).toFixed(2)}</p>
          <p style={{ fontSize: '12px', color: 'rgb(100, 116, 139)', marginTop: '10px', fontWeight: '700' }}>
            Last Sync: {mlForecasting.lastModelRun || 'Pending'}
          </p>
        </div>

        <div className="enterprise-card" style={{ borderLeft: '8px solid rgb(34, 197, 94)', backgroundColor: 'rgb(255, 255, 255)' }}>
          <span className="metric-label-text" style={{ color: 'rgb(34, 197, 94)' }}>Projected Bill Total</span>
          {/*  Null-safe rendering */}
          <p className="metric-value-text" style={{ color: 'rgb(34, 197, 94)' }}>₹ {(mlForecasting.predictedNextBill || 0).toFixed(2)}</p>
          <div style={{ marginTop: '10px' }}>
            <span className="badge-success" style={{ backgroundColor: 'rgb(220, 252, 231)', color: 'rgb(21, 128, 61)' }}>
              Confidence: {mlForecasting.confidenceScore || 'Pending'}
            </span>
          </div>
        </div>

        <div className="enterprise-card" style={{ borderLeft: '8px solid rgb(10, 10, 10)' }}>
          <span className="metric-label-text">Peak Consumption Node</span>
          {/*  Null-safe toUpperCase() handling */}
          <p className="metric-value-text" style={{ fontSize: '24px' }}>{(mlForecasting.peakConsumer || 'PENDING').toUpperCase()}</p>
          <p style={{ fontSize: '12px', color: 'rgb(100, 116, 139)', marginTop: '10px', fontWeight: '700' }}>
            High priority for reduction
          </p>
        </div>

      </div>

      {/* Visual Regression Analysis Chart */}
      <div className="enterprise-card" style={{ padding: '40px' }}>
        <div style={{ marginBottom: '40px' }}>
          <h2 style={{ color: 'rgb(10, 10, 10)', fontSize: '24px', fontWeight: '800', margin: '0 0 10px 0' }}>Linear Regression Forecast</h2>
          <p style={{ color: 'rgb(100, 116, 139)', fontSize: '15px', fontWeight: '600' }}>
            Extrapolating current load trends to estimate final 30-day institutional costs.
          </p>
        </div>

        <div style={{ height: '450px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={regressionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorProject" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="rgb(34, 197, 94)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="rgb(34, 197, 94)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" stroke="rgb(240, 248, 255)" vertical={false} />
              <XAxis dataKey="day" stroke="rgb(186, 230, 253)" tick={{ fill: 'rgb(100, 116, 139)', fontWeight: 700 }} tickLine={false} axisLine={false} dy={10} />
              <YAxis stroke="rgb(186, 230, 253)" tick={{ fill: 'rgb(100, 116, 139)', fontWeight: 700 }} tickLine={false} axisLine={false} dx={-10} />
              <Tooltip content={<CustomRegressionTooltip />} />
              
              <Area 
                type="monotone" 
                dataKey="actualCost" 
                stroke="rgb(14, 165, 233)" 
                strokeWidth={4} 
                fill="none" 
                activeDot={{ r: 8, fill: 'rgb(14, 165, 233)', stroke: 'white', strokeWidth: 3 }} 
              />
              <Area 
                type="monotone" 
                dataKey="projectedCost" 
                stroke="rgb(34, 197, 94)" 
                strokeWidth={3} 
                strokeDasharray="6 6" 
                fillOpacity={1} 
                fill="url(#colorProject)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  )
}

export default BillPredictor
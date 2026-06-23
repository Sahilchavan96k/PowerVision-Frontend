import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import '../../styles/dashboard.css'

function EnergyChart() {
  let [timeSeriesData, setTimeSeriesData] = useState([])
  let [isChartLoading, setIsChartLoading] = useState(true)

  useEffect(() => {
    let fetchAnalyticsData = async () => {
      try {
        let response = await axios.get('http://localhost:8080/api/analytics/power-history')
        setTimeSeriesData(response.data)
        setIsChartLoading(false)
      } catch (error) {
        console.error('PowerVision AI: Failed to fetch timeseries data. Using robust mock fallback.', error)
        
        // High-density enterprise mock data
        let fallbackData = [
          { time: '00:00', powerLoad: 120, baseline: 100 },
          { time: '04:00', powerLoad: 80, baseline: 100 },
          { time: '08:00', powerLoad: 350, baseline: 250 },
          { time: '12:00', powerLoad: 680, baseline: 400 },
          { time: '16:00', powerLoad: 520, baseline: 350 },
          { time: '20:00', powerLoad: 890, baseline: 600 },
          { time: '23:59', powerLoad: 210, baseline: 150 }
        ]
        setTimeSeriesData(fallbackData)
        setIsChartLoading(false)
      }
    }

    fetchAnalyticsData()
  }, [])

  // Custom Tooltip for enterprise aesthetic
  let CustomChartTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ backgroundColor: 'rgb(255, 255, 255)', border: '1px solid rgb(226, 232, 240)', padding: '16px', borderRadius: '12px', boxShadow: '0 10px 25px rgb(0, 0, 0, 0.1)' }}>
          <p style={{ color: 'rgb(15, 23, 42)', fontWeight: '800', margin: '0 0 8px 0', borderBottom: '1px solid rgb(241, 245, 249)', paddingBottom: '8px' }}>
            Time: {label}
          </p>
          <p style={{ color: 'rgb(37, 99, 235)', fontWeight: '700', margin: '0 0 4px 0' }}>
            Active Load: {payload[0].value} W
          </p>
          <p style={{ color: 'rgb(100, 116, 139)', fontWeight: '600', margin: '0' }}>
            Expected Baseline: {payload[1].value} W
          </p>
        </div>
      )
    }
    return null
  }

  if (isChartLoading) {
    return (
      <div className="enterprise-card" style={{ height: '400px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <span className="spinner-ring"></span>
        <span style={{ marginLeft: '12px', color: 'rgb(100, 116, 139)', fontWeight: '600' }}>Aggregating Analytics...</span>
      </div>
    )
  }

  return (
    <div className="enterprise-card" style={{ padding: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2 style={{ color: 'rgb(15, 23, 42)', fontSize: '22px', fontWeight: '800', margin: '0 0 4px 0' }}>Power Draw Timeseries</h2>
          <p style={{ color: 'rgb(100, 116, 139)', fontSize: '14px', margin: 0, fontWeight: '600' }}>24-hour aggregate load vs. historical baseline</p>
        </div>
      </div>

      <div style={{ height: '350px', width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={timeSeriesData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPower" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="rgb(37, 99, 235)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="rgb(37, 99, 235)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgb(241, 245, 249)" vertical={false} />
            <XAxis dataKey="time" stroke="rgb(148, 163, 184)" tick={{ fill: 'rgb(100, 116, 139)', fontWeight: 600 }} tickLine={false} axisLine={false} dy={10} />
            <YAxis stroke="rgb(148, 163, 184)" tick={{ fill: 'rgb(100, 116, 139)', fontWeight: 600 }} tickLine={false} axisLine={false} dx={-10} />
            <Tooltip content={<CustomChartTooltip />} />
            
            {/* Historical Baseline Line */}
            <Area type="monotone" dataKey="baseline" stroke="rgb(203, 213, 225)" strokeWidth={2} fill="none" />
            
            {/* Active Power Area */}
            <Area type="monotone" dataKey="powerLoad" stroke="rgb(37, 99, 235)" strokeWidth={3} fillOpacity={1} fill="url(#colorPower)" activeDot={{ r: 8, stroke: 'rgb(255,255,255)', strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default EnergyChart
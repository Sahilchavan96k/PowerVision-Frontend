import React from 'react'
import ApplianceCard from '../../components/dashboard/ApplianceCard.jsx'
import BillSummary from '../../components/dashboard/BillSummary.jsx'
import EnergyChart from '../../components/dashboard/EnergyChart.jsx'
import VoiceControlCenter from '../../components/voice/VoiceControlCenter.jsx'
import VoiceFeedback from '../../components/voice/VoiceFeedback.jsx'
import '../../styles/dashboard.css'
import '../../styles/dashboard.css'
import '../../styles/premium-dashboard.css'

function UserDashboard() {
  return (
    <div className="dashboard-wrapper">
      <header className="dashboard-header">
        <h1 className="dashboard-title">Monitoring Dashboard</h1>
      </header>

      <section className="voice-section" style={{ marginBottom: '30px' }}>
        <VoiceControlCenter />
        <VoiceFeedback />
      </section>

      <section className="appliances-section">
        <h2 className="section-heading">Live Appliance Data</h2>
        <ApplianceCard />
      </section>

      <section className="analytics-section" style={{ display: 'flex', gap: '20px', marginTop: '30px', flexWrap: 'wrap' }}>
        <div style={{ flex: '2', minWidth: '400px' }}>
          <h2 className="section-heading">Power Consumption Trends</h2>
          <EnergyChart />
        </div>
        <div style={{ flex: '1', minWidth: '250px' }}>
          <BillSummary />
        </div>
      </section>
    </div>
  )
}

export default UserDashboard
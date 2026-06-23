import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { useEnergy } from '../../context/EnergyContext.jsx'
import '../../styles/layout.css'

function Navbar() {
  let { userSession } = useAuth()
  let { systemDiagnostics } = useEnergy()

  // Dynamic API Status Logic
  let isApiConnected = systemDiagnostics.apiStatus === 'Connected'
  let apiStatusColor = isApiConnected ? 'rgb(21, 128, 61)' : 'rgb(220, 38, 38)'
  let apiBgColor = isApiConnected ? 'rgb(220, 252, 231)' : 'rgb(254, 242, 242)'

  return (
    <nav className="top-navbar" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', height: '80px', backgroundColor: 'white', borderBottom: '1px solid rgb(226, 232, 240)' }}>
      
      {/* Brand Identity */}
      <div className="nav-brand">
        <Link to="/" className="brand-link" style={{ textDecoration: 'none', color: 'rgb(15, 23, 42)', fontSize: '20px', fontWeight: '800' }}>
          PowerVision AI
        </Link>
      </div>

      {/* Center: Environment Status & API Diagnostic */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{ color: 'rgb(100, 116, 139)', fontSize: '14px', fontWeight: '600' }}>
          Node: <strong style={{ color: 'rgb(15, 23, 42)' }}>HOD Cabin Grid</strong>
        </div>
        {/* The Live Connection Badge */}
        <div style={{ padding: '8px 16px', borderRadius: '24px', backgroundColor: apiBgColor, color: apiStatusColor, fontSize: '12px', fontWeight: '800' }}>
          System {systemDiagnostics.apiStatus}
        </div>
      </div>

      {/* Right Side: Live User Profile */}
      <div className="nav-profile" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <div style={{ textAlign: 'right' }}>
          <div style={{ color: 'rgb(15, 23, 42)', fontSize: '14px', fontWeight: '800' }}>
            {userSession.user?.name || 'Sahil S. Chavan'}
          </div>
          <span className="user-role" style={{ color: 'rgb(100, 116, 139)', fontSize: '12px', fontWeight: '600' }}>
            {userSession.role === 'admin' ? 'HOD / Administrator' : 'Electrical Data Analyst'}
          </span>
        </div>
        
        {/* Dynamic Avatar */}
        <div className="avatar" style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'rgb(14, 165, 233)', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: '800', fontSize: '14px' }}>
          {userSession.user?.initials || 'SC'}
        </div>
      </div>
      
    </nav>
  )
}

export default Navbar
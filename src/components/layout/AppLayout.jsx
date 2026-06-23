import React, { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useEnergy } from '../../context/EnergyContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'

function AppLayout() {
  let { systemDiagnostics } = useEnergy()
  
  let { userSession, performLogout } = useAuth() 
  let navigate = useNavigate()
  
  let [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)

  // This reads live data from the Spring Boot /api/v1/system/health endpoint!
  let isApiConnected = systemDiagnostics.apiStatus === 'Connected'
  let apiStatusColor = isApiConnected ? 'rgb(21, 128, 61)' : 'rgb(220, 38, 38)'
  let apiBgColor = isApiConnected ? 'rgb(220, 252, 231)' : 'rgb(254, 242, 242)'

  let handleLogoutClick = () => {
    performLogout()
    navigate('/')
  }

  // VERTICAL SIDEBAR LINK STYLE
  let generateSidebarLinkStyle = ({ isActive }) => ({
    padding: '14px 16px', 
    borderRadius: '12px', 
    textDecoration: 'none', 
    display: 'flex', 
    alignItems: 'center', 
    gap: '12px', 
    transition: 'all 0.2s ease',
    backgroundColor: isActive ? 'rgb(14, 165, 233)' : 'transparent',
    color: isActive ? 'rgb(255, 255, 255)' : 'rgb(100, 116, 139)',
    fontWeight: isActive ? '800' : '600',
    boxShadow: isActive ? '0 4px 12px rgb(186, 230, 253)' : 'none'
  })

  // HORIZONTAL NAVBAR LINK STYLE
  let generateNavbarLinkStyle = ({ isActive }) => ({
    padding: '8px 16px',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '800',
    borderRadius: '8px',
    transition: 'all 0.2s ease',
    color: isActive ? 'rgb(14, 165, 233)' : 'rgb(100, 116, 139)',
    backgroundColor: isActive ? 'rgb(240, 248, 255)' : 'transparent',
    border: isActive ? '1px solid rgb(224, 242, 254)' : '1px solid transparent'
  })

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', backgroundColor: 'rgb(248, 250, 252)', overflow: 'hidden' }}>
      
      {/* 1. VERTICAL SIDEBAR: Functional Features */}
      <aside style={{ width: '280px', backgroundColor: 'rgb(255, 255, 255)', borderRight: '1px solid rgb(226, 232, 240)', display: 'flex', flexDirection: 'column', zIndex: 20 }}>
        
        {/* Brand Header */}
        <div style={{ height: '80px', display: 'flex', alignItems: 'center', padding: '0 24px', borderBottom: '1px solid rgb(241, 245, 249)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '36px', height: '36px', backgroundColor: 'rgb(14, 165, 233)', borderRadius: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgb(255, 255, 255)" strokeWidth="3"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>
            </div>
            <span style={{ color: 'rgb(15, 23, 42)', fontSize: '22px', fontWeight: '800', letterSpacing: '-0.5px' }}>PowerVision AI</span>
          </div>
        </div>

        {/* Vertical Navigation Items */}
        <nav style={{ padding: '32px 16px', display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
          <span style={{ color: 'rgb(100, 116, 139)', fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px', marginLeft: '12px', marginBottom: '8px' }}>
            {userSession.role === 'admin' ? 'Administrator Core' : 'Analyst Core'}
          </span>
          
          {userSession.role === 'admin' ? (
            <NavLink to="/dashboard/admin" style={generateSidebarLinkStyle}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
              System Overview
            </NavLink>
          ) : (
            <>
              <NavLink to="/dashboard/monitoring" style={generateSidebarLinkStyle}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
                Energy Tracking
              </NavLink>
              <NavLink to="/dashboard/voice" style={generateSidebarLinkStyle}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="22"></line></svg>
                Voice Control
              </NavLink>
              <NavLink to="/dashboard/predictor" style={generateSidebarLinkStyle}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path><path d="M22 12A10 10 0 0 0 12 2v10z"></path></svg>
                Bill Predictor
              </NavLink>
            </>
          )}
        </nav>

        {/* User Session Footer */}
        <div style={{ position: 'relative' }}>
          
          {/* Pop-up Profile Menu */}
          {isProfileMenuOpen && (
            <div style={{ position: 'absolute', bottom: '90px', left: '16px', width: '248px', backgroundColor: 'rgb(255, 255, 255)', border: '1px solid rgb(226, 232, 240)', borderRadius: '16px', boxShadow: '0 10px 15px rgb(226, 232, 240)', padding: '8px', zIndex: 30 }}>
              
              <div style={{ padding: '12px', borderBottom: '1px solid rgb(241, 245, 249)', marginBottom: '8px' }}>
                <p style={{ color: 'rgb(15, 23, 42)', fontSize: '13px', fontWeight: '800', margin: 0 }}>{userSession.user?.email || 'user@powervision.ai'}</p>
                <p style={{ color: 'rgb(148, 163, 184)', fontSize: '11px', fontWeight: '600', margin: 0 }}>Secured via JWT</p>
              </div>

              {/* FIX: Removed the fake switch button completely */}

              <button onClick={handleLogoutClick} style={{ width: '100%', textAlign: 'left', padding: '12px', borderRadius: '8px', border: 'none', backgroundColor: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px', fontWeight: '700', color: 'rgb(220, 38, 38)' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                Logout
              </button>
            </div>
          )}

          {/* Profile Click Target */}
          <div onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)} style={{ padding: '24px', borderTop: '1px solid rgb(241, 245, 249)', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', backgroundColor: isProfileMenuOpen ? 'rgb(248, 250, 252)' : 'white' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: 'rgb(240, 248, 255)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'rgb(14, 165, 233)', fontWeight: '800', border: '1px solid rgb(226, 232, 240)' }}>
              {userSession.user?.initials || 'SC'}
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ color: 'rgb(15, 23, 42)', fontSize: '14px', fontWeight: '800', margin: 0 }}>{userSession.user?.name || 'User'}</p>
              <p style={{ color: 'rgb(100, 116, 139)', fontSize: '11px', fontWeight: '700', margin: 0 }}>{userSession.role === 'admin' ? 'HOD / Administrator' : 'Electrical Analyst'}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. MAIN CONTENT AREA & HORIZONTAL NAVBAR */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        
        {/* Horizontal Top Navbar */}
        <header style={{ height: '80px', backgroundColor: 'white', borderBottom: '1px solid rgb(226, 232, 240)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px' }}>
          
          {/* Horizontal Links: Home, About, Contact */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <NavLink to="/" style={generateNavbarLinkStyle}>Home</NavLink>
            <NavLink to="/about" style={generateNavbarLinkStyle}>About</NavLink>
            <NavLink to="/contact" style={generateNavbarLinkStyle}>Contact</NavLink>
          </nav>

          {/* Environment Status & API Diagnostic */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ color: 'rgb(100, 116, 139)', fontSize: '14px', fontWeight: '600' }}>
              Node: <strong style={{ color: 'rgb(15, 23, 42)' }}>HOD Cabin Grid</strong>
            </div>
            {/* The Live Connection Badge */}
            <div style={{ padding: '8px 16px', borderRadius: '24px', backgroundColor: apiBgColor, color: apiStatusColor, fontSize: '12px', fontWeight: '800' }}>
              System {systemDiagnostics.apiStatus}
            </div>
          </div>
        </header>

        {/* Routing Outlet: This is where BillPredictor, SmartDeviceCard, etc. render! */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '40px' }}>
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default AppLayout
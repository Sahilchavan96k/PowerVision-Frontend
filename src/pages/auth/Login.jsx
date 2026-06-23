import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

function Login() {
  let { executeLogin } = useAuth()
  let navigate = useNavigate()

  let [isAdminMode, setIsAdminMode] = useState(false)
  
  let [credentials, setCredentials] = useState({ 
    email: '', 
    password: '', 
    adminCode: '' 
  })
  
  let [isAuthenticating, setIsAuthenticating] = useState(false)
  let [authError, setAuthError] = useState(null)

  let handleInputChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value })
    if (authError) setAuthError(null)
  }

  let handleFormSubmit = async (e) => {
    e.preventDefault()
    setIsAuthenticating(true)
    setAuthError(null)

    // Send the data directly to our newly updated AuthContext
    let result = await executeLogin(credentials.email, credentials.password)

    if (result.success) {
      // The backend database decides the role, ensuring security!
      if (result.role === 'admin') {
        navigate('/dashboard/admin')
      } else {
        navigate('/dashboard/monitoring')
      }
    } else {
      // Display the actual error message sent from Spring Boot's GlobalExceptionHandler!
      setAuthError(result.message)
      setIsAuthenticating(false)
    }
  }

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', backgroundColor: 'rgb(255, 255, 255)', overflow: 'hidden' }}>
      
      {/* Dynamic Left Panel */}
      <div style={{ 
        flex: 1, 
        backgroundColor: isAdminMode ? 'rgb(15, 23, 42)' : 'rgb(240, 248, 255)', 
        borderRight: '2px solid rgb(224, 242, 254)', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        padding: '80px', 
        transition: 'all 0.5s ease-in-out' 
      }}>
        <div style={{ position: 'relative', zIndex: 10 }}>
          <div style={{ 
            width: '64px', 
            height: '64px', 
            backgroundColor: 'rgb(14, 165, 233)', 
            borderRadius: '16px', 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            boxShadow: '0 8px 24px rgb(186, 230, 253)', 
            marginBottom: '32px' 
          }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="rgb(255, 255, 255)" strokeWidth="3">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>
            </svg>
          </div>
          
          <h1 style={{ color: isAdminMode ? 'rgb(255, 255, 255)' : 'rgb(10, 10, 10)', fontSize: '48px', fontWeight: '800', letterSpacing: '-1.5px', margin: '0 0 16px 0', lineHeight: '1.1' }}>
            {isAdminMode ? 'HOD System Oversight.' : 'Intelligent Energy Tracking.'}
          </h1>
          
          <p style={{ color: isAdminMode ? 'rgb(148, 163, 184)' : 'rgb(80, 90, 100)', fontSize: '18px', fontWeight: '500', lineHeight: '1.6', maxWidth: '480px' }}>
            {isAdminMode 
              ? 'Access deep-level grid diagnostics, manage laboratory nodes, and oversee departmental energy consumption audits.' 
              : 'Monitor your cabin PC, light, and fan real-time. Use voice commands to manage your personal electrical environment.'}
          </p>

          <div style={{ marginTop: '40px', display: 'flex', gap: '15px' }}>
            <div style={{ padding: '8px 16px', borderRadius: '20px', border: `1px solid ${isAdminMode ? 'rgb(51, 65, 85)' : 'rgb(186, 230, 253)'}`, color: isAdminMode ? 'rgb(255, 255, 255)' : 'rgb(14, 165, 233)', fontSize: '12px', fontWeight: '800' }}>
                ML Ready
            </div>
            <div style={{ padding: '8px 16px', borderRadius: '20px', border: `1px solid ${isAdminMode ? 'rgb(51, 65, 85)' : 'rgb(186, 230, 253)'}`, color: isAdminMode ? 'rgb(255, 255, 255)' : 'rgb(14, 165, 233)', fontSize: '12px', fontWeight: '800' }}>
              IoT Integrated
            </div>
          </div>
        </div>
      </div>

      {/* Right Side Form Panel */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '40px', backgroundColor: 'rgb(255, 255, 255)' }}>
        <div style={{ width: '100%', maxWidth: '420px' }}>
          
          <div style={{ display: 'flex', backgroundColor: 'rgb(240, 248, 255)', padding: '6px', borderRadius: '14px', marginBottom: '40px', border: '1px solid rgb(224, 242, 254)' }}>
            <button 
              type="button"
              onClick={() => setIsAdminMode(false)}
              style={{ flex: 1, padding: '12px', borderRadius: '10px', border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: '800', backgroundColor: !isAdminMode ? 'rgb(255, 255, 255)' : 'transparent', color: !isAdminMode ? 'rgb(14, 165, 233)' : 'rgb(100, 116, 139)', boxShadow: !isAdminMode ? '0 4px 10px rgb(200, 215, 230)' : 'none', transition: 'all 0.3s' }}
            >
              Analyst
            </button>
            <button 
              type="button"
              onClick={() => setIsAdminMode(true)}
              style={{ flex: 1, padding: '12px', borderRadius: '10px', border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: '800', backgroundColor: isAdminMode ? 'rgb(15, 23, 42)' : 'transparent', color: isAdminMode ? 'rgb(255, 255, 255)' : 'rgb(100, 116, 139)', boxShadow: isAdminMode ? '0 4px 10px rgb(200, 215, 230)' : 'none', transition: 'all 0.3s' }}
            >
              HOD / Admin
            </button>
          </div>

          <h2 style={{ color: 'rgb(10, 10, 10)', fontSize: '32px', fontWeight: '800', margin: '0 0 8px 0', letterSpacing: '-0.5px' }}>
            {isAdminMode ? 'Admin Portal' : 'Login'}
          </h2>
          <p style={{ color: 'rgb(80, 90, 100)', fontSize: '15px', fontWeight: '600', margin: '0 0 40px 0' }}>
            {isAdminMode ? 'Elevated access for departmental management.' : 'Access your personal cabin monitoring dashboard.'}
          </p>

          {authError && (
            <div style={{ padding: '16px', backgroundColor: 'rgb(254, 242, 242)', color: 'rgb(220, 38, 38)', borderRadius: '12px', fontSize: '14px', fontWeight: '700', marginBottom: '24px', border: '1px solid rgb(254, 202, 202)' }}>
              {authError}
            </div>
          )}

          <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: 'rgb(10, 10, 10)', fontSize: '13px', fontWeight: '800', textTransform: 'uppercase' }}>Department Email</label>
              <input 
                type="email" 
                name="email"
                value={credentials.email}
                onChange={handleInputChange}
                required
                placeholder="hod@sppu.edu.in"
                style={{ padding: '16px', borderRadius: '12px', border: '2px solid rgb(224, 242, 254)', backgroundColor: 'rgb(250, 252, 255)', fontSize: '16px', fontWeight: '600', outline: 'none' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: 'rgb(10, 10, 10)', fontSize: '13px', fontWeight: '800', textTransform: 'uppercase' }}>Security Key</label>
              <input 
                type="password" 
                name="password"
                value={credentials.password}
                onChange={handleInputChange}
                required
                placeholder="••••••••"
                style={{ padding: '16px', borderRadius: '12px', border: '2px solid rgb(224, 242, 254)', backgroundColor: 'rgb(250, 252, 255)', fontSize: '16px', fontWeight: '600', outline: 'none' }}
              />
            </div>

            {isAdminMode && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: 'rgb(10, 10, 10)', fontSize: '13px', fontWeight: '800', textTransform: 'uppercase' }}>Master Admin PIN</label>
                <input 
                  type="text" 
                  name="adminCode"
                  maxLength="6"
                  value={credentials.adminCode}
                  onChange={handleInputChange}
                  placeholder="000000"
                  style={{ padding: '16px', borderRadius: '12px', border: '2px solid rgb(14, 165, 233)', backgroundColor: 'rgb(250, 252, 255)', fontSize: '16px', fontWeight: '800', color: 'rgb(14, 165, 233)', outline: 'none', letterSpacing: '4px' }}
                />
              </div>
            )}

            <button 
              type="submit" 
              disabled={isAuthenticating}
              style={{
                marginTop: '10px', padding: '18px', borderRadius: '12px', border: 'none', 
                backgroundColor: isAdminMode ? 'rgb(15, 23, 42)' : 'rgb(14, 165, 233)', 
                color: 'rgb(255, 255, 255)', fontSize: '16px', fontWeight: '800', 
                cursor: 'pointer', transition: 'all 0.3s', boxShadow: '0 8px 16px rgb(200, 215, 230)'
              }}
            >
              {isAuthenticating ? 'Validating Session...' : (isAdminMode ? 'ADMIN LOGIN' : 'LOGIN')}
            </button>
          </form>

          <p style={{ marginTop: '30px', textAlign: 'center', color: 'rgb(80, 90, 100)', fontWeight: '600', fontSize: '14px' }}>
            {isAdminMode ? 'Restricted HOD Entry' : "Don't have an account?"} 
            {!isAdminMode && <Link to="/register" style={{ color: 'rgb(14, 165, 233)', textDecoration: 'none', fontWeight: '800', marginLeft: '5px' }}>Register Here</Link>}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
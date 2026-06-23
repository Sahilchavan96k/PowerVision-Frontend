import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

function Register() {
  let { executeRegister } = useAuth()
  let navigate = useNavigate()

  let [regData, setRegData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user', // Default is Analyst (User)
    department: 'Electrical Engineering'
  })

  let [isSubmitting, setIsSubmitting] = useState(false)
  let [validationError, setValidationError] = useState(null)
  let [successMsg, setSuccessMsg] = useState(null) // Added for smooth UX transition

  function handleInput(e) {
    setRegData({ ...regData, [e.target.name]: e.target.value })
    if (validationError) setValidationError(null)
  }

  async function handleRegisterSubmit(e) {
    e.preventDefault()
    
    // Security Guard: Key matching
    if (regData.password !== regData.confirmPassword) {
      setValidationError("Security keys do not match. Please verify.")
      return
    }

    if (regData.password.length < 6) {
      setValidationError("Security key must be at least 6 characters.")
      return
    }

    setIsSubmitting(true)
    
    // Call the AuthContext registration logic (Mapped to Spring Boot!)
    let result = await executeRegister({
      fullName: regData.fullName,
      email: regData.email,
      password: regData.password
    })

    if (result.success) {
      setSuccessMsg("Registration successful! Initializing your workspace...")
      
      // Give the user 2 seconds to see the success message before redirecting
      setTimeout(() => {
        navigate('/login')
      }, 2000)
    } else {
      setValidationError(result.message)
      setIsSubmitting(false)
    }
  }

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', backgroundColor: 'rgb(255, 255, 255)', overflow: 'hidden' }}>
      
      {/* LEFT COLUMN: Brand & Project Vision */}
      <div style={{ 
        flex: 1, 
        backgroundColor: 'rgb(15, 23, 42)', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        padding: '80px', 
        position: 'relative' 
      }}>
        
        {/* Background Decorative Element */}
        <div style={{ 
          position: 'absolute', top: '-100px', left: '-100px', width: '500px', height: '500px', 
          backgroundColor: 'rgb(14, 165, 233)', borderRadius: '50%', filter: 'blur(120px)', opacity: 0.2 
        }}></div>

        <div style={{ position: 'relative', zIndex: 10 }}>
          <div style={{ 
            width: '64px', height: '64px', backgroundColor: 'rgb(14, 165, 233)', borderRadius: '16px', 
            display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '32px',
            boxShadow: '0 8px 24px rgb(14, 165, 233)'
          }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgb(255, 255, 255)" strokeWidth="3">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>
            </svg>
          </div>

          <h1 style={{ color: 'rgb(255, 255, 255)', fontSize: '54px', fontWeight: '900', letterSpacing: '-2px', lineHeight: '1', margin: '0 0 24px 0' }}>
            PowerVision AI<br />Onboarding.
          </h1>
          
          <p style={{ color: 'rgb(148, 163, 184)', fontSize: '18px', fontWeight: '500', lineHeight: '1.6', maxWidth: '440px', marginBottom: '48px' }}>
            Initialize your analyst profile to access live ESP32 telemetry, voice command protocols, and Java Smile ML predictions.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'rgb(14, 165, 233)' }}></div>
              <span style={{ color: 'rgb(255, 255, 255)', fontWeight: '700', fontSize: '14px', textTransform: 'uppercase' }}>Precision Hardware Sync</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'rgb(14, 165, 233)' }}></div>
              <span style={{ color: 'rgb(255, 255, 255)', fontWeight: '700', fontSize: '14px', textTransform: 'uppercase' }}>ML Billing Forecasts</span>
            </div>
          </div>
        </div>

        {/* Institutional Footer */}
        <div style={{ position: 'absolute', bottom: '40px', left: '80px' }}>
          <p style={{ color: 'rgb(71, 85, 105)', fontSize: '12px', fontWeight: '800', letterSpacing: '1px' }}>
            S.B. PATIL COLLEGE OF ENGINEERING | 2026
          </p>
        </div>
      </div>

      {/* RIGHT COLUMN: Catchy Registration Form */}
      <div style={{ flex: 1.2, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '40px', overflowY: 'auto' }}>
        <div style={{ width: '100%', maxWidth: '480px' }}>
          
          <div style={{ marginBottom: '40px' }}>
            <h2 style={{ color: 'rgb(15, 23, 42)', fontSize: '32px', fontWeight: '900', margin: '0 0 8px 0', letterSpacing: '-1px' }}>Create Analyst Profile</h2>
            <p style={{ color: 'rgb(100, 116, 139)', fontSize: '16px', fontWeight: '600' }}>Enter your institutional details below.</p>
          </div>

          {/* Error Banner */}
          {validationError && (
            <div style={{ 
              padding: '16px', backgroundColor: 'rgb(254, 242, 242)', border: '1px solid rgb(254, 202, 202)', 
              borderRadius: '12px', color: 'rgb(220, 38, 38)', fontSize: '14px', fontWeight: '700', marginBottom: '32px' 
            }}>
              {validationError}
            </div>
          )}

          {/* Success Banner */}
          {successMsg && (
            <div style={{ 
              padding: '16px', backgroundColor: 'rgb(240, 253, 244)', border: '1px solid rgb(187, 247, 208)', 
              borderRadius: '12px', color: 'rgb(22, 163, 74)', fontSize: '14px', fontWeight: '700', marginBottom: '32px' 
            }}>
              {successMsg}
            </div>
          )}

          <form onSubmit={handleRegisterSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* Full Name & Role Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '12px', fontWeight: '800', color: 'rgb(15, 23, 42)', textTransform: 'uppercase' }}>Full Name</label>
                <input type="text" name="fullName" required value={regData.fullName} onChange={handleInput} placeholder="Sahil S. Chavan" style={{ padding: '16px', borderRadius: '12px', border: '2px solid rgb(241, 245, 249)', backgroundColor: 'rgb(250, 252, 255)', fontWeight: '600', outline: 'none' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '12px', fontWeight: '800', color: 'rgb(15, 23, 42)', textTransform: 'uppercase' }}>Role</label>
                <select name="role" value={regData.role} onChange={handleInput} style={{ padding: '16px', borderRadius: '12px', border: '2px solid rgb(241, 245, 249)', backgroundColor: 'rgb(250, 252, 255)', fontWeight: '700', outline: 'none', cursor: 'pointer' }}>
                  <option value="user">Analyst</option>
                  <option value="admin">Admin (HOD)</option>
                </select>
              </div>
            </div>

            {/* Email Field */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '12px', fontWeight: '800', color: 'rgb(15, 23, 42)', textTransform: 'uppercase' }}>Department Email</label>
              <input type="email" name="email" required value={regData.email} onChange={handleInput} placeholder="sahil@powervision.ai" style={{ padding: '16px', borderRadius: '12px', border: '2px solid rgb(241, 245, 249)', backgroundColor: 'rgb(250, 252, 255)', fontWeight: '600', outline: 'none' }} />
            </div>

            {/* Password Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '12px', fontWeight: '800', color: 'rgb(15, 23, 42)', textTransform: 'uppercase' }}>Security Key</label>
                <input type="password" name="password" required value={regData.password} onChange={handleInput} placeholder="••••••••" style={{ padding: '16px', borderRadius: '12px', border: '2px solid rgb(241, 245, 249)', backgroundColor: 'rgb(250, 252, 255)', fontWeight: '600', outline: 'none' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '12px', fontWeight: '800', color: 'rgb(15, 23, 42)', textTransform: 'uppercase' }}>Confirm Key</label>
                <input type="password" name="confirmPassword" required value={regData.confirmPassword} onChange={handleInput} placeholder="••••••••" style={{ padding: '16px', borderRadius: '12px', border: '2px solid rgb(241, 245, 249)', backgroundColor: 'rgb(250, 252, 255)', fontWeight: '600', outline: 'none' }} />
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={isSubmitting || successMsg}
              style={{
                marginTop: '16px', padding: '18px', borderRadius: '14px', border: 'none',
                backgroundColor: 'rgb(14, 165, 233)', color: 'rgb(255, 255, 255)',
                fontSize: '16px', fontWeight: '900', cursor: (isSubmitting || successMsg) ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s ease', boxShadow: '0 10px 20px rgb(186, 230, 253)',
                opacity: (isSubmitting || successMsg) ? 0.7 : 1
              }}
            >
              {isSubmitting ? 'ENROLLING ANALYST...' : successMsg ? 'SUCCESS!' : 'CREATE SECURE ACCOUNT'}
            </button>
            
          </form>

          <p style={{ marginTop: '32px', textAlign: 'center', color: 'rgb(100, 116, 139)', fontWeight: '600', fontSize: '14px' }}>
            Already an authorized user? <Link to="/login" style={{ color: 'rgb(14, 165, 233)', textDecoration: 'none', fontWeight: '800' }}>Login Here</Link>
          </p>
        </div>
      </div>

    </div>
  )
}

export default Register
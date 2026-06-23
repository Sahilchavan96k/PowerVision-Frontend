import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

function Contact() {
  let [isSent, setIsSent] = useState(false)
  
  // 1. Pull the live user session from context
  let { userSession } = useAuth()

  // 2. Smart Routing Logic
  let dashboardRoute = userSession?.isAuthenticated 
    ? (userSession.role === 'admin' ? '/dashboard/admin' : '/dashboard/monitoring') 
    : '/login'

  let navLinkStyle = ({ isActive }) => ({
    padding: '10px 18px', textDecoration: 'none', fontSize: '14px', fontWeight: '800', borderRadius: '10px', transition: 'all 0.3s ease',
    color: isActive ? 'rgb(14, 165, 233)' : 'rgb(100, 116, 139)',
    backgroundColor: isActive ? 'rgb(240, 248, 255)' : 'transparent',
    border: isActive ? '1px solid rgb(224, 242, 254)' : '1px solid transparent'
  })

  let inputStyle = {
    padding: '18px', borderRadius: '14px', border: '2px solid rgb(241, 245, 249)', backgroundColor: 'rgb(250, 252, 255)',
    color: 'rgb(15, 23, 42)', fontSize: '15px', fontWeight: '600', outline: 'none', transition: 'all 0.2s ease', width: '100%'
  }

  let handleFormSubmit = (e) => {
    e.preventDefault()
    setIsSent(true)
    setTimeout(() => setIsSent(false), 5000)
  }

  return (
    <div style={{ backgroundColor: 'rgb(255, 255, 255)', minHeight: '100vh', display: 'flex', flexDirection: 'column', overflowX: 'hidden' }}>
      
      {/* CSS FOR HOVER EFFECTS */}
      <style>
        {`
          .hover-card { transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); cursor: default; }
          .hover-card:hover { transform: translateY(-8px); box-shadow: 0 30px 60px rgba(14, 165, 233, 0.15) !important; border-color: rgb(14, 165, 233) !important; }
          .hover-btn { transition: all 0.3s ease; }
          .hover-btn:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(14, 165, 233, 0.4) !important; }
        `}
      </style>

      {/* NAVBAR */}
      <nav style={{ 
        height: '90px', padding: '0 80px', display: 'flex', justifyContent: 'space-between', 
        alignItems: 'center', borderBottom: '1px solid rgb(240, 248, 255)', position: 'sticky', 
        top: 0, backgroundColor: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(12px)', zIndex: 100 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '40px', height: '40px', backgroundColor: 'rgb(14, 165, 233)', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 8px 16px rgb(186, 230, 253)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>
          </div>
          <span style={{ fontWeight: '950', fontSize: '24px', color: 'rgb(10, 10, 10)', letterSpacing: '-1.5px' }}>PowerVision AI</span>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <NavLink to="/" style={navLinkStyle}>Home</NavLink>
          <NavLink to="/about" style={navLinkStyle}>About</NavLink>
          <NavLink to="/contact" style={navLinkStyle}>Contact</NavLink>
          <div style={{ width: '1px', height: '24px', backgroundColor: 'rgb(241, 245, 249)', margin: '0 12px' }}></div>
          
          {/* SMART NAVBAR BUTTON */}
          <Link to={dashboardRoute} className="hover-btn" style={{ padding: '14px 28px', borderRadius: '12px', backgroundColor: 'rgb(10, 10, 10)', color: 'white', textDecoration: 'none', fontWeight: '800', fontSize: '14px' }}>
            {userSession?.isAuthenticated ? 'Go to Dashboard' : 'Login / Register'}
          </Link>
          
        </div>
      </nav>

      {/* CONTACT SECTION */}
      <main style={{ flex: 1, padding: '100px 80px', maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '100px', alignItems: 'start' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
            <div>
              <span style={{ color: 'rgb(14, 165, 233)', fontWeight: '900', fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase' }}>Technical Outreach</span>
              <h1 style={{ fontSize: '72px', fontWeight: '950', color: 'rgb(10, 10, 10)', margin: '16px 0 24px 0', letterSpacing: '-4px', lineHeight: '1.1' }}>
                Let's Talk <br />Smart Systems.
              </h1>
              <p style={{ fontSize: '20px', color: 'rgb(100, 116, 139)', lineHeight: '1.7', fontWeight: '500', maxWidth: '500px' }}>
                Have questions about the ESP32 integration, dataset calibration, or ML inference models? Our departmental team is here to help.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="hover-card" style={{ display: 'flex', alignItems: 'center', gap: '24px', padding: '24px', backgroundColor: 'rgb(248, 250, 252)', borderRadius: '24px', border: '2px solid rgb(231, 235, 240)' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '16px', backgroundColor: 'rgb(14, 165, 233)', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 8px 20px rgb(186, 230, 253)' }}>
                   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: '12px', fontWeight: '800', color: 'rgb(148, 163, 184)', textTransform: 'uppercase' }}>Department Line</p>
                  <p style={{ margin: 0, fontSize: '18px', fontWeight: '900', color: 'rgb(10, 10, 10)' }}>+91 8080832857</p>
                </div>
              </div>

              <div className="hover-card" style={{ display: 'flex', alignItems: 'center', gap: '24px', padding: '24px', backgroundColor: 'rgb(248, 250, 252)', borderRadius: '24px', border: '2px solid rgb(231, 235, 240)' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '16px', backgroundColor: 'rgb(10, 10, 10)', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 8px 20px rgb(200, 215, 230)' }}>
                   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: '12px', fontWeight: '800', color: 'rgb(148, 163, 184)', textTransform: 'uppercase' }}>Analyst Support</p>
                  <p style={{ margin: 0, fontSize: '18px', fontWeight: '900', color: 'rgb(10, 10, 10)' }}>support@powervision.ai</p>
                </div>
              </div>
            </div>

            <div style={{ borderRadius: '32px', overflow: 'hidden', height: '300px', boxShadow: '0 20px 40px rgb(240, 245, 250)', border: '2px solid rgb(231, 235, 240)' }}>
               <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600" alt="Lab" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>

          <div style={{ backgroundColor: 'rgb(255, 255, 255)', padding: '60px', borderRadius: '40px', border: '1px solid rgb(231, 235, 240)', boxShadow: '0 40px 80px rgb(240, 245, 250)', position: 'sticky', top: '130px' }}>
            <div style={{ marginBottom: '40px' }}>
               <h2 style={{ fontSize: '32px', fontWeight: '950', color: 'rgb(10, 10, 10)', letterSpacing: '-1.5px' }}>Send Inquiry</h2>
               <p style={{ color: 'rgb(100, 116, 139)', fontWeight: '600', marginTop: '8px' }}>Expect a technical response within 24 hours.</p>
            </div>

            <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <input type="text" placeholder="Full Name" required style={inputStyle} />
                <input type="email" placeholder="Institutional Email" required style={inputStyle} />
              </div>
              <select style={inputStyle}>
                <option>Technical Support</option>
                <option>Hardware Collaboration</option>
                <option>Data Partnership</option>
              </select>
              <textarea placeholder="Describe your technical query..." required rows="5" style={{ ...inputStyle, resize: 'none' }}></textarea>
              <button type="submit" className="hover-btn" style={{ padding: '20px', borderRadius: '16px', backgroundColor: isSent ? 'rgb(34, 197, 94)' : 'rgb(14, 165, 233)', color: 'white', border: 'none', fontWeight: '900', fontSize: '16px', cursor: 'pointer', boxShadow: '0 15px 30px rgb(186, 230, 253)' }}>
                {isSent ? 'SYSTEM MESSAGE TRANSMITTED' : 'SEND MESSAGE'}
              </button>
            </form>
          </div>

        </div>
      </main>

      {/* BLACK, WHITE & SKYBLUE FOOTER */}
      <footer style={{ padding: '100px 80px', borderTop: '4px solid rgb(14, 165, 233)', textAlign: 'center', backgroundColor: 'rgb(10, 10, 10)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h3 style={{ fontSize: '36px', fontWeight: '950', color: 'white', marginBottom: '24px', letterSpacing: '-1.5px' }}>PowerVision AI Core</h3>
          <p style={{ color: 'rgb(148, 163, 184)', fontWeight: '700', lineHeight: '1.8', fontSize: '18px' }}>
            Final Year Engineering Project submitted to the <strong style={{ color: 'white' }}>Department of Electrical Engineering</strong>.<br />
            S.B. Patil College of Engineering, Vangali, Indapur.
          </p>
          <div style={{ height: '1px', backgroundColor: 'rgb(30, 30, 30)', width: '100%', margin: '60px 0' }}></div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '40px' }}>
             <p style={{ color: 'rgb(148, 163, 184)', fontSize: '14px', fontWeight: '800' }}>SAVITRIBAI PHULE PUNE UNIVERSITY</p>
             <p style={{ color: 'rgb(14, 165, 233)', fontSize: '14px', fontWeight: '950' }}>&copy; 2026 POWERVISION CORE</p>
          </div>
        </div>
      </footer>

    </div>
  )
}

export default Contact
import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

function About() {
  // 1. Pull the live user session from context
  let { userSession } = useAuth()

  // 2. Smart Routing Logic
  let dashboardRoute = userSession?.isAuthenticated 
    ? (userSession.role === 'admin' ? '/dashboard/admin' : '/dashboard/monitoring') 
    : '/login'

  let navLinkStyle = ({ isActive }) => ({
    padding: '10px 18px',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '800',
    borderRadius: '10px',
    transition: 'all 0.3s ease',
    color: isActive ? 'rgb(14, 165, 233)' : 'rgb(100, 116, 139)',
    backgroundColor: isActive ? 'rgb(240, 248, 255)' : 'transparent',
    border: isActive ? '1px solid rgb(224, 242, 254)' : '1px solid transparent'
  })

  let coreValues = [
    { title: 'Precision Telemetry', desc: 'Utilizing PZEM-004T non-invasive sensors to capture voltage, current, and active power with industrial accuracy.', icon: '⚡', color: 'rgb(245, 158, 11)' },
    { title: 'Smart Automation', desc: 'Acoustic command processing integrated with physical relays for hands-free energy management in the HOD cabin.', icon: '🎙️', color: 'rgb(14, 165, 233)' },
    { title: 'ML Integration', desc: 'Java Smile machine learning models trained on historical consumption data to predict future energy bills with 98% reliability.', icon: '🧠', color: 'rgb(34, 197, 94)' }
  ]

  let projectStats = [
    { label: 'Latency', value: '< 200ms' },
    { label: 'ML Training Sets', value: '50,000+' },
    { label: 'Grid Stability', value: '99.9%' },
    { label: 'Hardware Nodes', value: '3 Active' }
  ]

  return (
    <div style={{ backgroundColor: 'rgb(255, 255, 255)', minHeight: '100vh', display: 'flex', flexDirection: 'column', overflowX: 'hidden' }}>
      
      {/* CSS FOR HOVER EFFECTS */}
      <style>
        {`
          .hover-card { transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); cursor: default; }
          .hover-card:hover { transform: translateY(-12px); box-shadow: 0 30px 60px rgba(14, 165, 233, 0.15) !important; border-color: rgb(14, 165, 233) !important; }
          .hover-btn { transition: all 0.3s ease; }
          .hover-btn:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(14, 165, 233, 0.4) !important; }
        `}
      </style>

      {/* NAVBAR */}
      <nav style={{ height: '90px', padding: '0 80px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgb(240, 248, 255)', position: 'sticky', top: 0, backgroundColor: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(12px)', zIndex: 100 }}>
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

      {/* Header SECTION */}
      <section style={{ padding: '100px 80px', display: 'flex', alignItems: 'center', gap: '80px', maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ flex: 1 }}>
          <span style={{ color: 'rgb(14, 165, 233)', fontWeight: '900', fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase' }}>Established 2026</span>
          <h1 style={{ fontSize: '72px', fontWeight: '950', color: 'rgb(10, 10, 10)', margin: '16px 0 32px 0', letterSpacing: '-4px', lineHeight: '1.1' }}>Bridging Atoms <br />& Intelligence.</h1>
          <p style={{ fontSize: '20px', color: 'rgb(100, 116, 139)', lineHeight: '1.7', fontWeight: '500' }}>
            PowerVision AI is a pioneering IoT ecosystem developed at <strong>S.B. Patil College of Engineering</strong>. Our mission is to transform standard electrical grids into intelligent, self-aware systems that reduce carbon footprints through high-precision telemetry and Java-driven machine learning.
          </p>
        </div>
        <div style={{ flex: 1, position: 'relative' }}>
          <div style={{ borderRadius: '48px', overflow: 'hidden', height: '550px', border: '12px solid white', boxShadow: '0 40px 80px rgb(220, 235, 245)' }}>
            <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800" alt="Engineering Precision" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ position: 'absolute', top: '40px', right: '-30px', backgroundColor: 'rgb(14, 165, 233)', padding: '24px', borderRadius: '24px', color: 'white', boxShadow: '0 20px 40px rgb(186, 230, 253)' }}>
            <p style={{ margin: 0, fontSize: '32px', fontWeight: '950' }}>98%</p>
            <p style={{ margin: 0, fontSize: '12px', fontWeight: '800', opacity: 0.8 }}>Prediction Accuracy</p>
          </div>
        </div>
      </section>

      {/* HARDWARE BLUEPRINT */}
      <section style={{ backgroundColor: 'rgb(10, 10, 10)', padding: '100px 80px', color: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 style={{ fontSize: '48px', fontWeight: '950', letterSpacing: '-2px' }}>The Technical Blueprint</h2>
            <p style={{ color: 'rgb(148, 163, 184)', fontSize: '18px', marginTop: '16px' }}>How we synchronized ESP32 hardware with enterprise software architecture.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '80px', alignItems: 'center' }}>
            <div style={{ borderRadius: '32px', overflow: 'hidden', height: '450px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
              <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800" alt="Hardware Grid" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <div>
                <h3 style={{ fontSize: '24px', fontWeight: '900', color: 'rgb(14, 165, 233)' }}>01. Node Deployment</h3>
                <p style={{ color: 'rgb(148, 163, 184)', lineHeight: '1.6', marginTop: '12px' }}>We utilize ESP32-WROOM-32 controllers as edge gateways, interfacing with PZEM energy modules via UART protocols.</p>
              </div>
              <div>
                <h3 style={{ fontSize: '24px', fontWeight: '900', color: 'rgb(14, 165, 233)' }}>02. RESTful Pipeline</h3>
                <p style={{ color: 'rgb(148, 163, 184)', lineHeight: '1.6', marginTop: '12px' }}>Hardware nodes transmit JSON telemetry to our Spring Boot backend every 5 seconds for real-time tracking.</p>
              </div>
              <div>
                <h3 style={{ fontSize: '24px', fontWeight: '900', color: 'rgb(14, 165, 233)' }}>03. ML Inference</h3>
                <p style={{ color: 'rgb(148, 163, 184)', lineHeight: '1.6', marginTop: '12px' }}>The Java Smile engine processes historical data using Regression to generate cost forecasts.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section style={{ padding: '100px 80px', backgroundColor: 'rgb(248, 250, 252)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' }}>
            {coreValues.map((val, index) => (
              <div key={index} className="hover-card" style={{ backgroundColor: 'white', padding: '48px', borderRadius: '32px', border: '2px solid rgb(231, 235, 240)' }}>
                <div style={{ fontSize: '40px', marginBottom: '24px' }}>{val.icon}</div>
                <h3 style={{ fontSize: '24px', fontWeight: '900', color: 'rgb(10, 10, 10)', marginBottom: '16px' }}>{val.title}</h3>
                <p style={{ color: 'rgb(100, 116, 139)', fontWeight: '600', lineHeight: '1.7' }}>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT STATISTICS */}
      <section style={{ padding: '80px 80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', backgroundColor: 'rgb(14, 165, 233)', borderRadius: '40px', padding: '60px' }}>
          {projectStats.map((stat, i) => (
            <div key={i} style={{ textAlign: 'center', color: 'white' }}>
              <h4 style={{ fontSize: '48px', fontWeight: '950', margin: 0 }}>{stat.value}</h4>
              <p style={{ fontSize: '14px', fontWeight: '800', textTransform: 'uppercase', opacity: 0.8, marginTop: '8px', letterSpacing: '1px' }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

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

export default About
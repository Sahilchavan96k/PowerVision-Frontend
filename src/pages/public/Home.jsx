import React from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import { Link, NavLink } from 'react-router-dom'

function Home() {
  // 1. Pull the live user session from context
  let { userSession } = useAuth()

  // 2. Smart Routing Logic: Where should the Dashboard button take them?
  let dashboardRoute = userSession?.isAuthenticated 
    ? (userSession.role === 'admin' ? '/dashboard/admin' : '/dashboard/monitoring') 
    : '/login'

  let techStack = [
    { 
      category: 'Frontend', 
      items: ['React 18', 'Vite', 'Recharts'], 
      color: 'rgb(14, 165, 233)', 
      img: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=400' 
    },
    { 
      category: 'Backend', 
      items: ['Spring Boot', 'Java 17', 'JPA'], 
      color: 'rgb(10, 10, 10)', 
      img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400' 
    },
    { 
      category: 'AI Engine', 
      items: ['Java Smile ML', 'Regression'], 
      color: 'rgb(34, 197, 94)', 
      img: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=400' 
    },
    { 
      category: 'Hardware', 
      items: ['ESP32', 'Sensors', 'Relays'], 
      color: 'rgb(239, 68, 68)', 
      img: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&q=80&w=400' 
    },
    { 
      category: 'Database', 
      items: ['MySQL 8.0', 'RESTful API'], 
      color: 'rgb(245, 158, 11)', 
      img: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=400' 
    }
  ]

  let systemPhases = [
    { 
      title: 'Precision Acquisition', 
      desc: 'Non-invasive sensor modules capturing real-time grid telemetry at ±0.5% industrial accuracy.',
      img: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=500'
    },
    { 
      title: 'Inference Modeling', 
      desc: 'Sophisticated Java Smile machine learning algorithms predicting monthly billing cycles and load spikes.',
      img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=500'
    },
    { 
      title: 'Relay Automation', 
      desc: 'Secure departmental power management through acoustic triggers and physical hardware switching.',
      img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=500'
    }
  ]

  let navLinkStyle = ({ isActive }) => ({
    padding: '10px 20px',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '800',
    borderRadius: '10px',
    transition: 'all 0.3s ease',
    color: isActive ? 'rgb(14, 165, 233)' : 'rgb(100, 116, 139)',
    backgroundColor: isActive ? 'rgb(240, 248, 255)' : 'transparent',
    border: isActive ? '1px solid rgb(224, 242, 254)' : '1px solid transparent'
  })

  return (
    <div style={{ backgroundColor: 'rgb(255, 255, 255)', minHeight: '100vh', display: 'flex', flexDirection: 'column', overflowX: 'hidden' }}>
      
      {/* CSS FOR HOVER EFFECTS */}
      <style>
        {`
          .hover-card { transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); cursor: default; }
          .hover-card:hover { transform: translateY(-12px); box-shadow: 0 30px 60px rgba(14, 165, 233, 0.15) !important; border-color: rgb(14, 165, 233) !important; }
          .hover-btn { transition: all 0.3s ease; }
          .hover-btn:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(14, 165, 233, 0.4) !important; }
          .hover-btn-outline { transition: all 0.3s ease; }
          .hover-btn-outline:hover { transform: translateY(-4px); border-color: rgb(14, 165, 233) !important; color: rgb(14, 165, 233) !important; box-shadow: 0 20px 40px rgba(14, 165, 233, 0.1) !important; }
        `}
      </style>

      {/* 1. BROAD SYNCHRONIZED NAVBAR */}
      <nav style={{ 
        height: '90px', padding: '0 80px', display: 'flex', justifyContent: 'space-between', 
        alignItems: 'center', borderBottom: '1px solid rgb(245, 248, 250)', position: 'sticky', 
        top: 0, backgroundColor: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(15px)', zIndex: 100 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '40px', height: '40px', backgroundColor: 'rgb(14, 165, 233)', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 8px 16px rgb(186, 230, 253)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>
          </div>
          <span style={{ fontWeight: '950', fontSize: '24px', color: 'rgb(10, 10, 10)', letterSpacing: '-1.5px' }}>PowerVision AI</span>
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <NavLink to="/" style={navLinkStyle}>Home</NavLink>
          <NavLink to="/about" style={navLinkStyle}>About</NavLink>
          <NavLink to="/contact" style={navLinkStyle}>Contact</NavLink>
          <div style={{ width: '1px', height: '24px', backgroundColor: 'rgb(241, 245, 249)', margin: '0 15px' }}></div>
          
          {/* SMART NAVBAR BUTTON */}
          <Link to={dashboardRoute} className="hover-btn" style={{ 
            padding: '14px 32px', borderRadius: '12px', backgroundColor: 'rgb(10, 10, 10)', 
            color: 'white', textDecoration: 'none', fontWeight: '900', fontSize: '14px', 
            boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
          }}>
            {userSession?.isAuthenticated ? 'Go to Dashboard' : 'Login / Register'}
          </Link>

        </div>
      </nav>

      {/* 2. BROAD FULL-WIDTH HERO SECTION */}
      <section style={{ 
        display: 'flex', alignItems: 'center', padding: '80px 80px 120px 80px', gap: '80px', 
        width: '100%', maxWidth: '1600px', margin: '0 auto' 
      }}>
        
        <div style={{ flex: 1.3 }}>
          <div style={{ display: 'inline-block', padding: '8px 16px', backgroundColor: 'rgb(240, 248, 255)', color: 'rgb(14, 165, 233)', borderRadius: '25px', fontSize: '12px', fontWeight: '900', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '32px' }}>
            Institutional Energy Intelligence
          </div>
          <h1 style={{ fontSize: '72px', fontWeight: '950', color: 'rgb(10, 10, 10)', lineHeight: '1', margin: '0 0 32px 0', letterSpacing: '-4px' }}>
            The Future of<br />Smart Monitoring.
          </h1>
          <p style={{ fontSize: '20px', color: 'rgb(100, 116, 139)', lineHeight: '1.6', marginBottom: '48px', fontWeight: '500', maxWidth: '600px' }}>
            A comprehensive IoT ecosystem bridging physical ESP32 hardware with Java Smile AI to predict, track, and command energy consumption for the HOD Cabin.
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            
            {/* SMART HERO BUTTON */}
            <Link to={userSession?.isAuthenticated ? dashboardRoute : '/register'} className="hover-btn" style={{ padding: '20px 44px', borderRadius: '14px', backgroundColor: 'rgb(14, 165, 233)', color: 'white', textDecoration: 'none', fontWeight: '900', fontSize: '16px', boxShadow: '0 15px 30px rgb(186, 230, 253)' }}>
              {userSession?.isAuthenticated ? 'Access Control Center' : 'Create Account'}
            </Link>

            <Link to="/about" className="hover-btn-outline" style={{ padding: '20px 44px', borderRadius: '14px', backgroundColor: 'white', color: 'rgb(10, 10, 10)', border: '2px solid rgb(241, 245, 249)', textDecoration: 'none', fontWeight: '800', fontSize: '16px' }}>View Blueprint</Link>
          </div>
        </div>

        <div style={{ flex: 1, position: 'relative' }}>
          <div style={{ 
            backgroundColor: 'white', borderRadius: '56px', height: '580px', width: '100%', 
            border: '2px solid rgb(240, 248, 255)', boxShadow: '0 60px 120px rgb(220, 235, 250)', overflow: 'hidden' 
          }}>
             <img 
               src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800" 
               alt="Server Hardware Architecture" 
               style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }} 
             />
          </div>

          <div style={{ 
            position: 'absolute', bottom: '-30px', left: '-30px', backgroundColor: 'white', 
            padding: '30px 40px', borderRadius: '32px', boxShadow: '0 25px 50px rgb(200, 215, 235)', 
            border: '1px solid rgb(241, 245, 249)', minWidth: '240px' 
          }}>
            <p style={{ margin: 0, color: 'rgb(100, 116, 139)', fontSize: '12px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '1px' }}>Live Node Voltage</p>
            <p style={{ margin: '6px 0 0 0', fontSize: '42px', fontWeight: '950', color: 'rgb(14, 165, 233)', letterSpacing: '-2px' }}>230.5<small style={{fontSize: '18px'}}>V</small></p>
            <div style={{ width: '100%', height: '8px', backgroundColor: 'rgb(34, 197, 94)', borderRadius: '4px', marginTop: '16px', opacity: 0.8 }}></div>
          </div>
        </div>
      </section>

      {/* 3. CORE POWER STACK */}
      <section style={{ padding: '120px 80px', backgroundColor: 'rgb(248, 250, 252)' }}>
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <span style={{ fontSize: '13px', fontWeight: '900', color: 'rgb(14, 165, 233)', textTransform: 'uppercase', letterSpacing: '2px' }}>System Architecture</span>
          <h2 style={{ fontSize: '48px', fontWeight: '950', color: 'rgb(10, 10, 10)', marginTop: '12px', letterSpacing: '-3px' }}>The Power Stack</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '24px', maxWidth: '1600px', margin: '0 auto', width: '100%' }}>
          {techStack.map((tech, index) => (
            <div key={index} className="hover-card" style={{ backgroundColor: 'white', borderRadius: '36px', border: '2px solid rgb(231, 235, 240)', boxShadow: '0 15px 30px rgb(235, 240, 245)', overflow: 'hidden' }}>
              <div style={{ height: '160px', width: '100%' }}>
                <div style={{ display: 'none' }}></div>
                <img src={tech.img} alt={tech.category} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: tech.color }}></div>
                  <h4 style={{ fontSize: '12px', fontWeight: '900', color: 'rgb(100, 116, 139)', textTransform: 'uppercase', letterSpacing: '1px' }}>{tech.category}</h4>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {tech.items.map((item, idx) => (
                    <span key={idx} style={{ fontSize: '16px', fontWeight: '750', color: 'rgb(10, 10, 10)' }}>{item}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. TECHNICAL BLUEPRINT SECTION */}
      <section style={{ padding: '120px 80px', backgroundColor: 'white' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 style={{ fontSize: '52px', fontWeight: '950', color: 'rgb(10, 10, 10)', letterSpacing: '-3px' }}>Grid Logic Workflow</h2>
            <p style={{ color: 'rgb(100, 116, 139)', fontSize: '20px', marginTop: '16px', fontWeight: '500' }}>Synchronizing physical hardware nodes with predictive cloud analytics.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px' }}>
            {systemPhases.map((phase, i) => (
              <div key={i} className="hover-card" style={{ backgroundColor: 'rgb(248, 250, 252)', padding: '0', borderRadius: '48px', overflow: 'hidden', border: '2px solid rgb(231, 235, 240)' }}>
                <div style={{ height: '240px', width: '100%' }}>
                   <img src={phase.img} alt={phase.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '48px' }}>
                  <span style={{ fontSize: '13px', fontWeight: '900', color: 'rgb(14, 165, 233)', textTransform: 'uppercase', letterSpacing: '2px' }}>Phase 0{i + 1}</span>
                  <h3 style={{ fontSize: '24px', fontWeight: '900', color: 'rgb(10, 10, 10)', margin: '16px 0' }}>{phase.title}</h3>
                  <p style={{ color: 'rgb(100, 116, 139)', lineHeight: '1.7', fontSize: '16px', fontWeight: '600' }}>{phase.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BLACK, WHITE & SKYBLUE FOOTER */}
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

export default Home
import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useEnergy } from '../../context/EnergyContext.jsx'
import '../../styles/dashboard.css'

function AdminDashboard() {
  let { appliances } = useEnergy()
  let navigate = useNavigate() // Initialize the router navigation

  // Null-safe Stats Calculation
  let totalWatts = appliances?.reduce((acc, app) => app.status === 'ON' ? acc + (app.power ?? 0) : acc, 0) || 0
  let activeCount = appliances?.filter(app => app.status === 'ON').length || 0

  // User Management State (Now fetches from MySQL!)
  let [users, setUsers] = useState([])
  let [isLoadingUsers, setIsLoadingUsers] = useState(true)

  // Fetch all registered users from Spring Boot on mount
  let fetchSystemUsers = async () => {
    try {
      let response = await axios.get('http://localhost:8080/api/v1/users')
      if (response.data && response.data.success) {
        // Map backend variables to our frontend UI expectations
        let mappedUsers = response.data.data.map(u => ({
          id: u.id,
          name: u.fullName,
          role: u.role === 'ROLE_ADMIN' ? 'HOD (Admin)' : 'Analyst',
          access: u.accessStatus || 'Granted', // Defaulting to Granted if not specified
          lastLogin: 'Active' // Placeholder until login tracking is added to backend
        }))
        setUsers(mappedUsers)
      }
    } catch (error) {
      console.error("PowerVision Admin: Failed to fetch users.", error)
    } finally {
      setIsLoadingUsers(false)
    }
  }

  useEffect(() => {
    fetchSystemUsers()
  }, [])

  // Live API Toggle for User Access
  let toggleUserAccess = async (id, currentAccess) => {
    let nextStatus = currentAccess === 'Granted' ? 'Revoked' : 'Granted'
    
    // 1. Optimistic UI Update
    setUsers(users.map(u => {
      if (u.id === id) return { ...u, access: nextStatus }
      return u
    }))

    // 2. Transmit to Backend
    try {
      await axios.put(`http://localhost:8080/api/v1/users/${id}/access`, {
        accessStatus: nextStatus
      })
    } catch (error) {
      console.error("PowerVision Admin: Failed to update access status.", error)
      // Rollback on failure
      setUsers(users.map(u => {
        if (u.id === id) return { ...u, access: currentAccess }
        return u
      }))
    }
  }

  // Hardware Override APIs
  let handleRebootNode = async (deviceId) => {
    try {
      await axios.post(`http://localhost:8080/api/v1/appliances/${deviceId}/reboot`)
      alert(`Reboot signal transmitted to ESP32-${deviceId.toUpperCase()}`)
    } catch (error) {
      console.error(`Failed to reboot ${deviceId}`, error)
      alert(`Error transmitting reboot signal to ${deviceId.toUpperCase()}`)
    }
  }

  let handleBypassRelay = async (deviceId) => {
    try {
      await axios.post(`http://localhost:8080/api/v1/appliances/${deviceId}/bypass`)
      alert(`Hardware bypass engaged for ESP32-${deviceId.toUpperCase()}`)
    } catch (error) {
      console.error(`Failed to bypass ${deviceId}`, error)
      alert(`Error engaging bypass for ${deviceId.toUpperCase()}`)
    }
  }

  return (
    <div className="enterprise-dashboard-layout" style={{ backgroundColor: 'rgb(240, 248, 255)', minHeight: '100vh', padding: '30px' }}>
      
      {/* CSS FOR DYNAMIC HOVER EFFECTS */}
      <style>
        {`
          /* Top 3 Stat Cards Zoom & Color Shift */
          .hover-stat-card {
            transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
            cursor: default;
          }
          .hover-stat-card:hover {
            transform: scale(1.03) translateY(-6px);
            background-color: rgb(14, 165, 233) !important;
            border-color: rgb(14, 165, 233) !important;
            box-shadow: 0 20px 40px rgba(14, 165, 233, 0.35) !important;
          }
          /* Force text to white on hover */
          .hover-stat-card:hover h2,
          .hover-stat-card:hover p,
          .hover-stat-card:hover span {
            color: rgb(255, 255, 255) !important;
          }

          /* Bottom Hardware Tiles Lift */
          .hover-tile {
            transition: all 0.3s ease;
          }
          .hover-tile:hover {
            transform: translateY(-6px);
            box-shadow: 0 15px 30px rgba(14, 165, 233, 0.15) !important;
            border-color: rgb(14, 165, 233) !important;
          }
        `}
      </style>

      {/* Catchy Hero Header */}
      <header style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ color: 'rgb(10, 10, 10)', fontSize: '36px', fontWeight: '800', margin: 0 }}>HOD Control Center</h1>
          <p style={{ color: 'rgb(14, 165, 233)', fontSize: '18px', fontWeight: '700', marginTop: '5px' }}>PowerVision AI: Cabin-01 Operations</p>
        </div>
        <div style={{ backgroundColor: 'rgb(255, 255, 255)', padding: '15px 25px', borderRadius: '15px', border: '2px solid rgb(14, 165, 233)', boxShadow: '0 10px 20px rgb(200, 215, 230)' }}>
          <span style={{ color: 'rgb(10, 10, 10)', fontWeight: '800', fontSize: '14px' }}>System Mode: </span>
          <span style={{ color: 'rgb(14, 165, 233)', fontWeight: '800', fontSize: '14px' }}>PROTECTED ALPHA</span>
        </div>
      </header>

      {/* High-Impact Catchy Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px', marginBottom: '40px' }}>
        
        <div className="hover-stat-card" style={{ backgroundColor: 'white', padding: '30px', borderRadius: '20px', border: '2px solid rgb(224, 242, 254)', boxShadow: '0 10px 20px rgb(220, 230, 240)' }}>
          <p style={{ color: 'rgb(80, 90, 100)', fontSize: '14px', fontWeight: '800', textTransform: 'uppercase', marginBottom: '10px' }}>Live Power Load</p>
          <h2 style={{ fontSize: '48px', fontWeight: '800', margin: 0, color: 'rgb(10, 10, 10)' }}>{totalWatts.toFixed(1)} <span style={{ fontSize: '20px' }}>Watts</span></h2>
          <p style={{ marginTop: '15px', color: 'rgb(14, 165, 233)', fontSize: '13px', fontWeight: '800' }}>Active consumption from {activeCount} circuits</p>
        </div>

        <div className="hover-stat-card" style={{ backgroundColor: 'white', padding: '30px', borderRadius: '20px', border: '2px solid rgb(224, 242, 254)', boxShadow: '0 10px 20px rgb(220, 230, 240)' }}>
          <p style={{ color: 'rgb(80, 90, 100)', fontSize: '14px', fontWeight: '800', textTransform: 'uppercase', marginBottom: '10px' }}>Circuit Health</p>
          <h2 style={{ fontSize: '48px', fontWeight: '800', margin: 0, color: 'rgb(10, 10, 10)' }}>100<span style={{ fontSize: '20px' }}>%</span></h2>
          <p style={{ marginTop: '15px', color: 'rgb(34, 197, 94)', fontSize: '13px', fontWeight: '800' }}>● All sensors reporting healthy</p>
        </div>

        <div className="hover-stat-card" style={{ backgroundColor: 'white', padding: '30px', borderRadius: '20px', border: '2px solid rgb(224, 242, 254)', boxShadow: '0 10px 20px rgb(220, 230, 240)' }}>
          <p style={{ color: 'rgb(80, 90, 100)', fontSize: '14px', fontWeight: '800', textTransform: 'uppercase', marginBottom: '10px' }}>Authorized Users</p>
          <h2 style={{ fontSize: '48px', fontWeight: '800', margin: 0, color: 'rgb(10, 10, 10)' }}>{users.filter(u => u.access !== 'Revoked').length}</h2>
          <p style={{ marginTop: '15px', color: 'rgb(14, 165, 233)', fontSize: '13px', fontWeight: '800' }}>Active session in progress</p>
        </div>

      </div>

      {/* User Management Section */}
      <div style={{ backgroundColor: 'white', borderRadius: '20px', padding: '30px', border: '1px solid rgb(224, 242, 254)', boxShadow: '0 10px 20px rgb(220, 230, 240)', marginBottom: '40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
          <h3 style={{ fontSize: '22px', fontWeight: '800', color: 'rgb(10, 10, 10)' }}>User Access & Security</h3>
          <button 
            onClick={() => navigate('/register')}
            style={{ backgroundColor: 'rgb(240, 248, 255)', border: '1px solid rgb(14, 165, 233)', color: 'rgb(14, 165, 233)', padding: '10px 20px', borderRadius: '10px', fontWeight: '800', cursor: 'pointer', transition: 'all 0.2s' }}
          >
            + Add New User
          </button>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '2px solid rgb(240, 248, 255)' }}>
              <th style={{ padding: '15px', color: 'rgb(80, 90, 100)', fontSize: '12px', textTransform: 'uppercase' }}>Full Name</th>
              <th style={{ padding: '15px', color: 'rgb(80, 90, 100)', fontSize: '12px', textTransform: 'uppercase' }}>Designation</th>
              <th style={{ padding: '15px', color: 'rgb(80, 90, 100)', fontSize: '12px', textTransform: 'uppercase' }}>Last Activity</th>
              <th style={{ padding: '15px', color: 'rgb(80, 90, 100)', fontSize: '12px', textTransform: 'uppercase' }}>Current Status</th>
              <th style={{ padding: '15px', color: 'rgb(80, 90, 100)', fontSize: '12px', textTransform: 'uppercase' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {isLoadingUsers ? (
              <tr><td colSpan="5" style={{ padding: '20px', textAlign: 'center', fontWeight: '800', color: 'rgb(14, 165, 233)' }}>Decrypting Analyst Database...</td></tr>
            ) : (
              users.map((user) => (
                <tr key={user.id} style={{ borderBottom: '1px solid rgb(240, 248, 255)' }}>
                  <td style={{ padding: '20px', fontWeight: '800', color: 'rgb(10, 10, 10)' }}>{user.name}</td>
                  <td style={{ padding: '20px', fontWeight: '600', color: 'rgb(80, 90, 100)' }}>{user.role}</td>
                  <td style={{ padding: '20px', fontWeight: '600', color: 'rgb(80, 90, 100)' }}>{user.lastLogin}</td>
                  <td style={{ padding: '20px' }}>
                    <span style={{ 
                      padding: '6px 12px', borderRadius: '10px', fontSize: '11px', fontWeight: '800',
                      backgroundColor: user.access === 'Granted' || user.role === 'HOD (Admin)' ? 'rgb(220, 252, 231)' : 'rgb(254, 242, 242)',
                      color: user.access === 'Granted' || user.role === 'HOD (Admin)' ? 'rgb(21, 128, 61)' : 'rgb(220, 38, 38)'
                    }}>
                      {user.role === 'HOD (Admin)' ? 'Master' : user.access}
                    </span>
                  </td>
                  <td style={{ padding: '20px' }}>
                    {user.role !== 'HOD (Admin)' && (
                      <button 
                        onClick={() => toggleUserAccess(user.id, user.access)}
                        style={{ 
                          border: 'none', backgroundColor: 'transparent', cursor: 'pointer', 
                          color: user.access === 'Granted' ? 'rgb(220, 38, 38)' : 'rgb(34, 197, 94)', 
                          fontWeight: '800', fontSize: '13px', textDecoration: 'underline' 
                        }}
                      >
                        {user.access === 'Granted' ? 'Revoke Access' : 'Restore Access'}
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Catchy Hardware Overview Tiles */}
      <h3 style={{ fontSize: '22px', fontWeight: '800', color: 'rgb(10, 10, 10)', marginBottom: '20px' }}>Hardware Node Diagnostics</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px' }}>
        {appliances?.map(app => (
          <div key={app.id} className="hover-tile" style={{ backgroundColor: 'white', borderRadius: '20px', padding: '25px', border: '2px solid rgb(224, 242, 254)', position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h4 style={{ color: 'rgb(10, 10, 10)', fontSize: '18px', fontWeight: '800', margin: 0 }}>{app.name}</h4>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: app.status === 'ON' ? 'rgb(34, 197, 94)' : 'rgb(239, 68, 68)', boxShadow: `0 0 8px ${app.status === 'ON' ? 'rgb(34, 197, 94)' : 'rgb(239, 68, 68)'}` }}></div>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ display: 'block', fontSize: '11px', fontWeight: '800', color: 'rgb(148, 163, 184)', textTransform: 'uppercase' }}>Line Voltage</span>
                <span style={{ fontSize: '20px', fontWeight: '800', color: 'rgb(10, 10, 10)' }}>{(app.voltage ?? 0).toFixed(1)}V</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ display: 'block', fontSize: '11px', fontWeight: '800', color: 'rgb(148, 163, 184)', textTransform: 'uppercase' }}>Relay Status</span>
                <span style={{ fontSize: '14px', fontWeight: '800', color: app.status === 'ON' ? 'rgb(21, 128, 61)' : 'rgb(220, 38, 38)' }}>
                  {app.status === 'ON' ? 'ACTIVE' : 'CUT-OFF'}
                </span>
              </div>
            </div>

            <div style={{ marginTop: '20px', paddingTop: '15px', borderTop: '1px solid rgb(240, 248, 255)', display: 'flex', gap: '10px' }}>
              <button 
                onClick={() => handleRebootNode(app.id)}
                style={{ flex: 1, padding: '8px', borderRadius: '8px', border: 'none', backgroundColor: 'rgb(240, 248, 255)', color: 'rgb(14, 165, 233)', fontWeight: '800', cursor: 'pointer', fontSize: '11px', transition: 'all 0.2s' }}
              >
                REBOOT NODE
              </button>
              <button 
                onClick={() => handleBypassRelay(app.id)}
                style={{ flex: 1, padding: '8px', borderRadius: '8px', border: 'none', backgroundColor: 'rgb(254, 242, 242)', color: 'rgb(220, 38, 38)', fontWeight: '800', cursor: 'pointer', fontSize: '11px', transition: 'all 0.2s' }}
              >
                BYPASS RELAY
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default AdminDashboard
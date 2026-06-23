import React, { createContext, useState, useContext, useEffect } from 'react'
import axios from 'axios'

let AuthContext = createContext()

function AuthProvider({ children }) {
  let [userSession, setUserSession] = useState({
    isAuthenticated: false,
    user: null, 
    role: 'guest', 
    sessionToken: null,
    isInitializing: true,
    lastAuthError: null
  })

  useEffect(() => {
    let validateExistingSession = async () => {
      let storedToken = localStorage.getItem('pv_auth_token')
      let storedUser = localStorage.getItem('pv_user_data')
      
      if (storedToken && storedUser) {
        try {
          axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`
          let parsedUser = JSON.parse(storedUser)
          
          setUserSession({
            isAuthenticated: true,
            user: parsedUser,
            role: parsedUser.role,
            sessionToken: storedToken,
            isInitializing: false,
            lastAuthError: null
          })
        } catch (error) {
          console.error('PowerVision Security: Session validation failed.', error)
          performLogout() 
        }
      } else {
        setUserSession(prev => ({ ...prev, isInitializing: false }))
      }
    }

    validateExistingSession()
  }, [])

  // CONNECTED TO SPRING BOOT: POST /api/v1/auth/login
  let executeLogin = async (email, password) => {
    try {
      let response = await axios.post('http://localhost:8080/api/v1/auth/login', {
        email: email,
        password: password
      })

      if (response.data.success) {
        let jwtData = response.data.data;
        let actualRole = jwtData.role === 'ROLE_ADMIN' ? 'admin' : 'user';

        let liveUser = {
          id: jwtData.id,
          name: jwtData.fullName,
          email: jwtData.email,
          role: actualRole,
          initials: jwtData.fullName.substring(0, 2).toUpperCase(),
          dept: actualRole === 'admin' ? 'HOD Oversight' : 'Electrical Engineering'
        }

        // Secure Persistence
        localStorage.setItem('pv_auth_token', jwtData.token)
        localStorage.setItem('pv_user_data', JSON.stringify(liveUser))

        // Global Header Injection for all future Axios calls
        axios.defaults.headers.common['Authorization'] = `Bearer ${jwtData.token}`

        setUserSession({
          isAuthenticated: true,
          user: liveUser,
          role: actualRole,
          sessionToken: jwtData.token,
          isInitializing: false,
          lastAuthError: null
        })

        return { success: true, role: actualRole }
      }
    } catch (error) {
      console.error('PowerVision Security: Login Rejected.', error)
      let errorMsg = error.response?.data?.message || 'Identity verification failed. Invalid credentials.'
      return { success: false, message: errorMsg }
    }
  }

  // CONNECTED TO SPRING BOOT: POST /api/v1/auth/register
  let executeRegister = async (registrationData) => {
    try {
      let response = await axios.post('http://localhost:8080/api/v1/auth/register', registrationData)
      console.log('PowerVision Security: New User Registered ->', registrationData.email)
      return { success: true, message: response.data.message }
    } catch (error) {
      console.error('PowerVision Security: Registration Error.', error)
      let errorMsg = error.response?.data?.message || 'Email already exists or invalid data provided.'
      return { success: false, message: errorMsg }
    }
  }

  let performLogout = () => {
    localStorage.removeItem('pv_auth_token')
    localStorage.removeItem('pv_user_data')
    delete axios.defaults.headers.common['Authorization']
    
    setUserSession({
      isAuthenticated: false,
      user: null,
      role: 'guest',
      sessionToken: null,
      isInitializing: false,
      lastAuthError: null
    })
  }

  let providerValue = {
    userSession,
    executeLogin,
    executeRegister,
    performLogout
  }

  return (
    <AuthContext.Provider value={providerValue}>
      {!userSession.isInitializing ? children : (
        <div style={{ height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgb(240, 248, 255)' }}>
          <div style={{ width: '40px', height: '40px', border: '4px solid rgb(186, 230, 253)', borderTopColor: 'rgb(14, 165, 233)', borderRadius: '50%', animation: 'spin 1s linear infinite', marginBottom: '20px' }}></div>
          <p style={{ color: 'rgb(14, 165, 233)', fontWeight: '800', letterSpacing: '1px' }}>INITIALIZING POWERVISION AI...</p>
        </div>
      )}
    </AuthContext.Provider>
  )
}

function useAuth() {
  let context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export { AuthProvider, useAuth }
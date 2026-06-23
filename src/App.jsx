import React from 'react'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'

import { AuthProvider } from './context/AuthContext.jsx'
import { EnergyProvider } from './context/EnergyContext.jsx'
import { VoiceProvider } from './context/VoiceContext.jsx'

import AppLayout from './components/layout/AppLayout.jsx'

import ApplianceMonitoring from './pages/private/ApplianceMonitoring.jsx'
import VoiceControlPage from './pages/private/VoiceControlPage.jsx'
import BillPredictor from './pages/private/BillPredictor.jsx'
import AdminDashboard from './pages/private/AdminDashboard.jsx'

import Login from './pages/auth/Login.jsx'
import Register from './pages/auth/Register.jsx'

import Home from './pages/public/Home.jsx'
import About from './pages/public/About.jsx'
import Contact from './pages/public/Contact.jsx'

import './App.css'


let router = createBrowserRouter([
  {
    path: '/',
    element: <Home />
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/register',
    element: <Register />
  },
  {
    path: '/about',
    element: <About />
  },
  {
    path: '/contact',
    element: <Contact />
  },
  {
    path: '/dashboard',
    element: <AppLayout />,
    children: [
      { 
        index: true, 
        element: <Navigate to="monitoring" replace /> 
      },
      { 
        // Feature 1: Appliance-Wise Load & Individual Bill Calculation
        path: 'monitoring', 
        element: <ApplianceMonitoring /> 
      },
      { 
        // Feature 2: Acoustic NLP Hardware Control Center
        path: 'voice', 
        element: <VoiceControlPage /> 
      },
      { 
        // Feature 3: Java Smile Statistical ML Bill Forecasting
        path: 'predictor', 
        element: <BillPredictor /> 
      },
      { 
        // Feature 4: HOD Departmental Admin & User Management
        path: 'admin', 
        element: <AdminDashboard /> 
      }
    ]
  },
  {
    // 404 Fallback - Redirects lost users back to Home
    path: '*',
    element: <Navigate to="/" replace />
  }
])


function App() {
  return (
    <AuthProvider>
      <EnergyProvider>
        <VoiceProvider>
          <div className="powervision-root-container" style={{ minHeight: '100vh', backgroundColor: 'rgb(240, 248, 255)' }}>
            <RouterProvider router={router} />
          </div>
        </VoiceProvider>
      </EnergyProvider>
    </AuthProvider>
  )
}

export default App
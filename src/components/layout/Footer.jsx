import React from 'react'
import '../../styles/layout.css'

function Footer() {
  let currentYear = new Date().getFullYear()
  
  return (
    <footer className="app-footer">
      <p>&copy; {currentYear} AI Powered Smart Energy Tracker. All rights reserved.</p>
    </footer>
  )
}

export default Footer
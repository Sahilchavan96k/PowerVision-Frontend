import React from 'react'
import { NavLink } from 'react-router-dom'
import '../../styles/layout.css'

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Menu</h2>
      </div>
      <ul className="sidebar-links">
        <li>
          <NavLink 
            to="/dashboard/user" 
            className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
          >
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/dashboard/predictor" 
            className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
          >
            AI Bill Predictor
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/dashboard/admin" 
            className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
          >
            Admin Panel
          </NavLink>
        </li>
      </ul>
    </aside>
  )
}

export default Sidebar
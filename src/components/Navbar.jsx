import React from 'react'
import '../styles/Navbar.css'

/**
 * Navbar Component
 * 
 * A fixed, responsive navigation bar that sits above the 3D canvas.
 * Includes branding and navigation links for portfolio sections.
 */
function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Brand/Logo */}
        <div className="navbar-brand">
          <h1>3D Portfolio</h1>
        </div>

        {/* Navigation Links */}
        <ul className="navbar-links">
          <li><a href="#island">Island</a></li>
          <li><a href="#house">House Entry</a></li>
          <li><a href="#office">2nd Floor Office</a></li>
          <li><a href="#volcano">Volcano Escape</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar

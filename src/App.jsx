import React from 'react'
import { Canvas } from '@react-three/fiber'
import Navbar from './components/Navbar'
import PortfolioWorkspace from './components/PortfolioWorkspace'
import './styles/App.css'

/**
 * App Component
 * 
 * Main application wrapper that combines:
 * - A fixed HTML navbar (above the 3D canvas)
 * - A full-screen Three Fiber Canvas
 * - ScrollControls for scroll-driven animations
 * - PortfolioScene for cinematic camera movements
 */
function App() {
  return (
    <div className="app-container">
      {/* Fixed navigation bar overlaid on canvas */}
      <Navbar />
      
      {/* Full-screen 3D canvas */}
      <Canvas
        className="canvas"
        camera={{ position: [0, 0, 50], fov: 75 }}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#0a0e27']} />
        <PortfolioWorkspace />
      </Canvas>
    </div>
  )
}

export default App

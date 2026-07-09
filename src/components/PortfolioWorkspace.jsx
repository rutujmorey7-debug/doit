import React from 'react'
import { ScrollControls } from '@react-three/drei'
import PortfolioScene from './PortfolioScene'

/**
 * PortfolioWorkspace Component
 * 
 * Wrapper component that sets up ScrollControls for the portfolio.
 * - Pages: 5 (each representing a different cinematic chapter)
 * - Damping: 0.2 for smooth scroll synchronization
 * - Distance: Controls how the scroll travels through the scene
 */
function PortfolioWorkspace() {
  return (
    <ScrollControls pages={5} damping={0.2} distance={1}>
      <PortfolioScene />
    </ScrollControls>
  )
}

export default PortfolioWorkspace

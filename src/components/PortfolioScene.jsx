import React, { useLayoutEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useScroll } from '@react-three/drei'
import gsap from 'gsap'

/**
 * PortfolioScene Component
 * 
 * Core component that orchestrates:
 * 1. GSAP timeline for cinematic camera movements
 * 2. Scroll synchronization via useFrame and scrollData.offset
 * 3. Four distinct cinematic chapters:
 *    - Island (0s - 5s)
 *    - House Entry (5s - 10s)
 *    - 2nd Floor Office (10s - 15s)
 *    - Volcano Escape (15s - 20s)
 * 
 * The timeline plays based on scroll position, creating a seamless
 * scroll-driven narrative experience.
 */
function PortfolioScene() {
  const { camera } = useThree()
  const scrollData = useScroll()
  const timelineRef = useRef(null)
  const dummyCameraRef = useRef({
    position: { x: 0, y: 0, z: 50 },
    rotation: { x: 0, y: 0, z: 0 },
  })

  /**
   * useLayoutEffect: Initialize GSAP Timeline
   * 
   * Runs once on mount to create the timeline that will be
   * controlled by scroll position. The timeline is 20 seconds long
   * and divided into four cinematic chapters.
   */
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Create the main timeline
      const tl = gsap.timeline({ paused: true })

      // ============================================
      // CHAPTER 1: ISLAND (0s - 5s)
      // ============================================
      // Initial establishing shot of the island
      // Camera positioned far back, looking down at the island
      tl.to(
        dummyCameraRef.current.position,
        {
          x: 0,
          y: 20,
          z: 60,
          duration: 5,
          ease: 'power1.inOut',
        },
        0
      )
      tl.to(
        dummyCameraRef.current.rotation,
        {
          x: -0.3,
          y: 0,
          z: 0,
          duration: 5,
          ease: 'power1.inOut',
        },
        0
      )

      // ============================================
      // CHAPTER 2: HOUSE ENTRY (5s - 10s)
      // ============================================
      // Zoom in and approach the house from the side
      tl.to(
        dummyCameraRef.current.position,
        {
          x: 30,
          y: 15,
          z: 30,
          duration: 5,
          ease: 'power1.inOut',
        },
        5
      )
      tl.to(
        dummyCameraRef.current.rotation,
        {
          x: -0.2,
          y: -0.5,
          z: 0,
          duration: 5,
          ease: 'power1.inOut',
        },
        5
      )

      // ============================================
      // CHAPTER 3: 2ND FLOOR OFFICE (10s - 15s)
      // ============================================
      // Move inside and up to the office space
      tl.to(
        dummyCameraRef.current.position,
        {
          x: 10,
          y: 30,
          z: 15,
          duration: 5,
          ease: 'power1.inOut',
        },
        10
      )
      tl.to(
        dummyCameraRef.current.rotation,
        {
          x: -0.1,
          y: 0.3,
          z: 0,
          duration: 5,
          ease: 'power1.inOut',
        },
        10
      )

      // ============================================
      // CHAPTER 4: VOLCANO ESCAPE (15s - 20s)
      // ============================================
      // Dramatic pull back and zoom up for the finale
      tl.to(
        dummyCameraRef.current.position,
        {
          x: 0,
          y: 50,
          z: 80,
          duration: 5,
          ease: 'back.out',
        },
        15
      )
      tl.to(
        dummyCameraRef.current.rotation,
        {
          x: -0.4,
          y: 0,
          z: 0,
          duration: 5,
          ease: 'power1.inOut',
        },
        15
      )

      timelineRef.current = tl
    })

    return () => ctx.revert()
  }, [])

  /**
   * useFrame: Synchronize Scroll with Timeline Playhead
   * 
   * On every frame:
   * 1. Read the scroll offset (0 to 1, representing full scroll)
   * 2. Map it to the timeline duration (20 seconds)
   * 3. Seek the timeline to that time
   * 4. Update the camera to the dummy camera's position/rotation
   * 
   * This creates a smooth, scroll-driven cinematic experience.
   */
  useFrame(() => {
    if (timelineRef.current) {
      // scrollData.offset ranges from 0 to 1
      // Timeline duration is 20 seconds (last animation ends at 20s)
      const scrollProgress = scrollData.offset
      const timelineTime = scrollProgress * 20

      // Update timeline playhead
      timelineRef.current.time(timelineTime)

      // Apply dummy camera position and rotation to actual camera
      camera.position.lerp(dummyCameraRef.current.position, 0.1)
      camera.rotation.x = dummyCameraRef.current.rotation.x
      camera.rotation.y = dummyCameraRef.current.rotation.y
      camera.rotation.z = dummyCameraRef.current.rotation.z
    }
  })

  return (
    <>
      {/* Placeholder geometry to test scene */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[5, 5, 5]} />
        <meshStandardMaterial color="#ff6b6b" />
      </mesh>

      {/* Lighting setup */}
      <ambientLight intensity={0.8} />
      <directionalLight position={[10, 20, 10]} intensity={1} />
      <pointLight position={[-10, 10, 10]} intensity={0.5} />
    </>
  )
}

export default PortfolioScene

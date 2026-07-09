# 3D Scroll-Driven Portfolio Workspace

A production-ready React component for creating immersive, scroll-driven 3D portfolio experiences using React Three Fiber, @react-three/drei, and GSAP.

## 🎬 Features

- **Fixed HTML Navbar**: Navigation bar overlaid on the 3D canvas with smooth styling
- **Full-Screen Canvas**: Responsive Three.js canvas powered by React Three Fiber
- **Scroll Controls**: 5-page scroll system with smooth damping (0.2)
- **GSAP Timeline**: Cinematic camera movements synchronized to scroll position
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Performance Optimized**: Efficient rendering and smooth animations

## 📚 Architecture

### Component Structure

```
App
├── Navbar (Fixed HTML overlay)
└── Canvas (Three Fiber)
    └── PortfolioWorkspace (ScrollControls wrapper)
        └── PortfolioScene (GSAP timeline + scroll sync)
```

### Timeline Chapters

The GSAP timeline is divided into **4 cinematic chapters** (20 seconds total):

1. **Island (0s - 5s)**
   - Establishing shot
   - Camera: Position (0, 20, 60), Rotation (-0.3, 0, 0)
   - Overview of the portfolio world

2. **House Entry (5s - 10s)**
   - Zoom in and approach from the side
   - Camera: Position (30, 15, 30), Rotation (-0.2, -0.5, 0)
   - Transition to indoor space

3. **2nd Floor Office (10s - 15s)**
   - Move inside and up to workspace
   - Camera: Position (10, 30, 15), Rotation (-0.1, 0.3, 0)
   - Portfolio showcase area

4. **Volcano Escape (15s - 20s)**
   - Dramatic finale with pull-back
   - Camera: Position (0, 50, 80), Rotation (-0.4, 0, 0)
   - Epic conclusion and call-to-action

## 🚀 Getting Started

### Installation

```bash
# Clone the repository
git clone https://github.com/rutujmorey7-debug/doit.git
cd doit

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at `http://localhost:3000` with hot-reload enabled.

### Building for Production

```bash
npm run build
npm run preview
```

## 📦 Dependencies

- **React 18.2+**: UI framework
- **Three.js (r156)**: 3D graphics engine
- **@react-three/fiber 8.14+**: React renderer for Three.js
- **@react-three/drei 9.88+**: Useful helpers and components
  - `ScrollControls`: Scroll-driven animation control
  - `useScroll`: Hook to access scroll position
- **GSAP 3.12+**: Animation library
  - Timeline: Orchestrate complex animations
  - Easing functions: Smooth motion control

## 💡 Key Hooks & APIs

### `useFrame` (React Three Fiber)
Executes code on every animation frame. Used to sync scroll position with the timeline playhead.

```jsx
useFrame(() => {
  const scrollProgress = scrollData.offset
  const timelineTime = scrollProgress * 20
  timelineRef.current.time(timelineTime)
  // Update camera...
})
```

### `useScroll` (@react-three/drei)
Provides access to scroll information within ScrollControls context.

```jsx
const scrollData = useScroll()
console.log(scrollData.offset) // 0 to 1
```

### `useLayoutEffect` (React)
Initializes the GSAP timeline before the component renders.

```jsx
useLayoutEffect(() => {
  const tl = gsap.timeline({ paused: true })
  // Set up animations...
  timelineRef.current = tl
}, [])
```

## 🎨 Customization

### Adjusting Timeline Duration
Edit `PortfolioScene.jsx` duration values:

```jsx
// Current: 20 seconds total
const timelineTime = scrollProgress * 20

// To change to 30 seconds:
const timelineTime = scrollProgress * 30
```

### Adding New Camera Positions
Add a new section in the timeline:

```jsx
// CHAPTER 5: Custom Scene (20s - 25s)
tl.to(dummyCameraRef.current.position, {
  x: 100,
  y: 100,
  z: 100,
  duration: 5,
  ease: 'power1.inOut',
}, 20)
```

Then update the timeline duration multiplier:
```jsx
const timelineTime = scrollProgress * 25 // New total duration
```

### Modifying Scroll Pages
Edit `PortfolioWorkspace.jsx`:

```jsx
<ScrollControls pages={7} damping={0.2} distance={1}>
  {/* Now 7 pages instead of 5 */}
</ScrollControls>
```

### Changing Damping
Lower damping = faster response, Higher damping = smoother motion:

```jsx
<ScrollControls pages={5} damping={0.1} distance={1}>
  {/* Faster scroll response */}
</ScrollControls>
```

## 🔧 Scene Setup

### Adding 3D Models
Replace the placeholder mesh in `PortfolioScene.jsx`:

```jsx
// Instead of:
<mesh position={[0, 0, 0]}>
  <boxGeometry args={[5, 5, 5]} />
  <meshStandardMaterial color="#ff6b6b" />
</mesh>

// Use a model loader:
import { useGLTF } from '@react-three/drei'

function Model() {
  const { scene } = useGLTF('./model.glb')
  return <primitive object={scene} />
}
```

### Adjusting Lighting
Modify the lights in `PortfolioScene.jsx`:

```jsx
<ambientLight intensity={0.8} />
<directionalLight position={[10, 20, 10]} intensity={1} />
<pointLight position={[-10, 10, 10]} intensity={0.5} color="#667eea" />
```

### Changing Background Color
Edit `App.jsx`:

```jsx
<color attach="background" args={['#1a1f3a']} />
```

## 📱 Responsive Breakpoints

The design is optimized for:

- **Desktop**: 1400px+ (full navbar with all links)
- **Tablet**: 768px - 1399px (compact layout)
- **Mobile**: < 480px (minimal spacing)

Media queries are in `src/styles/*.css` files.

## ✨ Performance Tips

1. **Use React.memo** for components that don't need frequent updates
2. **Optimize models**: Use compressed GLB format
3. **Limit poly count**: Keep models under 100k triangles for smooth 60fps
4. **Use LOD (Level of Detail)**: Switch models based on distance
5. **Throttle scroll events**: Already handled by ScrollControls

## 🐛 Troubleshooting

### Canvas not showing?
- Check that `#root` div exists in `index.html`
- Ensure canvas size is correct (should fill viewport)
- Check browser console for Three.js errors

### Scroll not working?
- Verify `ScrollControls` wraps the scene component
- Check that `useScroll()` is called inside ScrollControls
- Ensure page height is greater than viewport height

### Camera jumps?
- Reduce lerp amount in `useFrame` (change 0.1 to 0.05)
- Check for conflicting animations
- Verify timeline duration matches scroll calculation

### Low performance?
- Reduce poly count in 3D models
- Lower canvas resolution with `pixelRatio`
- Use InstancedMesh for repeated objects
- Profile with Chrome DevTools

## 📖 Additional Resources

- [React Three Fiber Docs](https://docs.pmnd.rs/react-three-fiber/)
- [@react-three/drei Docs](https://drei.pmnd.rs/)
- [GSAP Documentation](https://gsap.com/docs/)
- [Three.js Documentation](https://threejs.org/docs/)

## 📄 License

MIT License - Feel free to use this boilerplate for your projects!

## 🎯 Next Steps

1. Replace placeholder mesh with your 3D models
2. Customize timeline chapters with your narrative
3. Add interactive elements and clickable hotspots
4. Implement contact form and CTA buttons
5. Deploy to Vercel, Netlify, or your preferred platform

---

**Built with ❤️ for creative developers**

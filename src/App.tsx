import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { ScrollControls } from '@react-three/drei'
import { Experience } from './experience/Experience'
import { Overlay } from './ui/Overlay'
import { InfoPanel } from './ui/InfoPanel'
import { A11yNav } from './ui/A11yNav'
import { JourneyProvider, usePrefersReducedMotion } from './state/JourneyContext'
import { IS_MOBILE } from './experience/uniforms'

export default function App() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <JourneyProvider reducedMotion={reducedMotion}>
      <div className="fixed inset-0">
        <Canvas
          dpr={[1, IS_MOBILE ? 1.5 : 1.75]}
          camera={{ fov: IS_MOBILE ? 60 : 52, near: 0.5, far: 4200, position: [0, 30, 60] }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <ScrollControls pages={14} damping={reducedMotion ? 0 : 0.22}>
              <Experience />
            </ScrollControls>
          </Suspense>
        </Canvas>
      </div>
      <Overlay />
      <InfoPanel />
      <A11yNav />
    </JourneyProvider>
  )
}

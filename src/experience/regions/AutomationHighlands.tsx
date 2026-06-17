import { useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { pathX, terrainHeight } from '../../lib/terrain'
import { worldUniforms } from '../uniforms'
import { useJourney } from '../../state/JourneyContext'
import { makeFlowMaterial } from '../../lib/materials'
import { useMemo } from 'react'
import { DataRiver } from '../Paths'

/** A windmill powered by code — spins faster as the world's energy rises. */
function Windmill({ dx, z, height }: { dx: number; z: number; height: number }) {
  const blades = useRef<THREE.Group>(null)
  const { reducedMotion } = useJourney()
  const x = pathX(z) + dx
  const y = terrainHeight(x, z)

  useFrame((_, dt) => {
    if (blades.current && !reducedMotion) {
      blades.current.rotation.z += dt * (0.4 + worldUniforms.uEnergy.value * 2.2)
    }
  })

  return (
    <group position={[x, y, z]}>
      <mesh position={[0, height / 2, 0]}>
        <cylinderGeometry args={[0.5, 0.9, height, 7]} />
        <meshStandardMaterial color="#5a6a74" flatShading />
      </mesh>
      <mesh position={[0, height, 0.8]}>
        <boxGeometry args={[1.4, 1.4, 2]} />
        <meshStandardMaterial color="#46545e" flatShading />
      </mesh>
      <group ref={blades} position={[0, height, 1.9]}>
        {[0, 1, 2].map((i) => (
          <group key={i} rotation={[0, 0, (i * Math.PI * 2) / 3]}>
            <mesh position={[0, height * 0.31, 0]}>
              <boxGeometry args={[0.5, height * 0.62, 0.12]} />
              <meshStandardMaterial color="#8be8c4" emissive="#8be8c4" emissiveIntensity={0.25} flatShading />
            </mesh>
          </group>
        ))}
        <mesh>
          <sphereGeometry args={[0.6, 8, 8]} />
          <meshStandardMaterial color="#8be8c4" emissive="#aff5d8" emissiveIntensity={1.2} />
        </mesh>
      </group>
    </group>
  )
}

/** A floating dashboard woven from light — production analytics in the air. */
function FloatingDashboard({ dx, z, w = 7, h = 4 }: { dx: number; z: number; w?: number; h?: number }) {
  const ref = useRef<THREE.Mesh>(null)
  const { reducedMotion } = useJourney()
  const material = useMemo(() => makeFlowMaterial('#8be8c4', 9, 0.9, 0.16), [])
  const phase = useMemo(() => Math.random() * Math.PI * 2, [])
  const x = pathX(z) + dx
  const y = terrainHeight(x, z) + 9

  useFrame((state) => {
    if (ref.current && !reducedMotion) {
      ref.current.position.y = y + Math.sin(state.clock.elapsedTime * 0.7 + phase) * 0.7
      ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3 + phase) * 0.25
    }
  })

  return <mesh ref={ref} position={[x, y, z]} geometry={useMemo(() => new THREE.PlaneGeometry(w, h, 1, 1), [w, h])} material={material} />
}

export function AutomationHighlands() {
  return (
    <group>
      <Windmill dx={-30} z={-1135} height={15} />
      <Windmill dx={34} z={-1175} height={18} />
      <Windmill dx={-36} z={-1225} height={16} />
      <Windmill dx={30} z={-1268} height={14} />
      <FloatingDashboard dx={-14} z={-1165} />
      <FloatingDashboard dx={16} z={-1210} w={6} h={3.5} />
      <FloatingDashboard dx={-16} z={-1255} w={5} h={3} />
      {/* Automated workflow streams running between the mills */}
      <DataRiver from={[pathX(-1135) - 30, -1135]} to={[pathX(-1225) - 36, -1225]} color="#8be8c4" density={18} />
      <DataRiver from={[pathX(-1175) + 34, -1175]} to={[pathX(-1268) + 30, -1268]} color="#8be8c4" density={18} />
    </group>
  )
}

import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import type { Poi } from '../journey'
import { REGION_COLORS, SECTIONS } from '../journey'
import { pathX, terrainHeight } from '../lib/terrain'
import { useJourney } from '../state/JourneyContext'

const ANOMALY_RED = new THREE.Color('#c47a5a')
const ANOMALY_HEALED = new THREE.Color('#7ec8a4')

/**
 * A discoverable point of interest: a floating beacon (or, in the canyon, a
 * corrupted crystal cluster). Click to open its story in a glass panel.
 */
export function Landmark({ poi }: { poi: Poi }) {
  const { openPoi, visited, healed, section, reducedMotion } = useJourney()
  const [hovered, setHovered] = useState(false)
  const core = useRef<THREE.Group>(null)
  const coreMat = useRef<THREE.MeshStandardMaterial>(null)
  const phase = useMemo(() => Math.random() * Math.PI * 2, [])

  const x = pathX(poi.z) + poi.dx
  const y = terrainHeight(x, poi.z)
  const isAnomaly = poi.kind === 'anomaly'
  const isHealed = healed.has(poi.id)
  const isVisited = visited.has(poi.id)
  const color = REGION_COLORS[poi.region]

  // Labels show while the visitor is travelling through this landmark's region.
  const sectionId = SECTIONS[section]?.id
  const labelVisible = hovered || sectionId === poi.region

  useFrame((state) => {
    if (!core.current) return
    const t = state.clock.elapsedTime
    if (!reducedMotion) {
      core.current.position.y = 3.4 + Math.sin(t * 0.9 + phase) * 0.45
      core.current.rotation.y = t * 0.45 + phase
    }
    const targetScale = hovered ? 1.3 : 1
    core.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12)

    if (coreMat.current) {
      const pulse = reducedMotion ? 1.1 : 1.1 + Math.sin(t * (isAnomaly && !isHealed ? 4 : 1.6) + phase) * 0.45
      coreMat.current.emissiveIntensity = pulse * (hovered ? 1.8 : 1)
      if (isAnomaly) {
        // Corrupted crystals slowly heal from furious red to calm green.
        coreMat.current.emissive.lerp(isHealed ? ANOMALY_HEALED : ANOMALY_RED, 0.05)
        coreMat.current.color.lerp(isHealed ? ANOMALY_HEALED : ANOMALY_RED, 0.05)
      }
    }
  })

  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    openPoi(poi.id)
  }
  const onOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    setHovered(true)
    document.body.style.cursor = 'pointer'
  }
  const onOut = () => {
    setHovered(false)
    document.body.style.cursor = 'auto'
  }

  return (
    <group position={[x, y, poi.z]}>
      {/* Clickable core: beacon octahedron, or crystal cluster for anomalies */}
      <group ref={core} position={[0, 3.4, 0]} onClick={onClick} onPointerOver={onOver} onPointerOut={onOut}>
        {isAnomaly ? (
          <>
            <mesh rotation={[0.2, 0, 0.15]}>
              <octahedronGeometry args={[1.5, 0]} />
              <meshStandardMaterial
                ref={coreMat}
                color={ANOMALY_RED}
                emissive={ANOMALY_RED}
                emissiveIntensity={1.3}
                flatShading
              />
            </mesh>
            <mesh position={[-1.1, -1.4, 0.4]} rotation={[0, 0.6, -0.45]} scale={[0.5, 1.1, 0.5]}>
              <octahedronGeometry args={[1.2, 0]} />
              <meshStandardMaterial color="#7a2d26" emissive="#c2402f" emissiveIntensity={0.7} flatShading />
            </mesh>
            <mesh position={[1.2, -1.5, -0.3]} rotation={[0.3, -0.4, 0.5]} scale={[0.45, 0.9, 0.45]}>
              <octahedronGeometry args={[1.2, 0]} />
              <meshStandardMaterial color="#7a2d26" emissive="#c2402f" emissiveIntensity={0.7} flatShading />
            </mesh>
          </>
        ) : (
          <mesh>
            <octahedronGeometry args={[1.35, 0]} />
            <meshStandardMaterial
              ref={coreMat}
              color={color}
              emissive={color}
              emissiveIntensity={1.3}
              flatShading
              transparent
              opacity={0.95}
            />
          </mesh>
        )}
      </group>

      {/* Light beam reaching for the sky */}
      <mesh position={[0, 8, 0]}>
        <cylinderGeometry args={[0.1, 0.5, 16, 6, 1, true]} />
        <meshBasicMaterial
          color={isAnomaly ? (isHealed ? '#7ec8a4' : '#c47a5a') : color}
          transparent
          opacity={hovered ? 0.34 : 0.15}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Ground ring — gold once discovered */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.25, 0]}>
        <torusGeometry args={[2.1, 0.09, 8, 32]} />
        <meshBasicMaterial
          color={isVisited ? '#ffd27a' : color}
          transparent
          opacity={isVisited ? 0.9 : 0.45}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {labelVisible && (
        <Html center position={[0, 6.6, 0]} distanceFactor={34} zIndexRange={[5, 0]}>
          <div className="chip" style={{ opacity: hovered ? 1 : 0.78 }}>
            {isHealed ? '✓ ' : ''}
            {poi.title}
          </div>
        </Html>
      )}
    </group>
  )
}

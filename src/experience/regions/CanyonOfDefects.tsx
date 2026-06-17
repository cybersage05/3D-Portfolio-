import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import gsap from 'gsap'
import { pathX, terrainHeight } from '../../lib/terrain'
import { CANYON_POIS } from '../../journey'
import { useJourney } from '../../state/JourneyContext'
import { makeFlowMaterial } from '../../lib/materials'
import { useEffect } from 'react'

/**
 * The Canyon of Defects. Red energy runs through cracks in the ground; as the
 * visitor resolves anomalies, the cracks — and the canyon light — heal to green.
 */
export function CanyonOfDefects() {
  const { healed } = useJourney()
  const light = useRef<THREE.PointLight>(null)

  // Cracks: jagged flow-tubes wandering the trench floor.
  const crackGeometries = useMemo(() => {
    const cracks: THREE.TubeGeometry[] = []
    const starts = [-665, -705, -745, -785]
    for (const z0 of starts) {
      const points: THREE.Vector3[] = []
      let x = pathX(z0) + (Math.random() - 0.5) * 10
      for (let i = 0; i <= 10; i++) {
        const z = z0 - i * 4.5
        x += (Math.random() - 0.5) * 6
        points.push(new THREE.Vector3(x, terrainHeight(x, z) + 0.35, z))
      }
      cracks.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 40, 0.28, 5, false))
    }
    return cracks
  }, [])

  const crackMaterial = useMemo(() => makeFlowMaterial('#c47a5a', 10, 1.8, 0.3), [])

  // Healing: tint cracks and canyon light from terracotta toward sage as anomalies resolve.
  const healFraction = CANYON_POIS.filter((id) => healed.has(id)).length / CANYON_POIS.length
  useEffect(() => {
    const target = new THREE.Color('#c47a5a').lerp(new THREE.Color('#7ec8a4'), healFraction)
    gsap.to(crackMaterial.uniforms.uColor.value, { r: target.r, g: target.g, b: target.b, duration: 2 })
    if (light.current) {
      gsap.to(light.current.color, { r: target.r, g: target.g, b: target.b, duration: 2 })
    }
  }, [healFraction, crackMaterial])

  useFrame((state) => {
    if (light.current) {
      light.current.intensity = 45 + Math.sin(state.clock.elapsedTime * (2.5 - healFraction * 1.5)) * 12 * (1 - healFraction)
    }
  })

  const cx = pathX(-740)
  return (
    <group>
      {crackGeometries.map((geo, i) => (
        <mesh key={i} geometry={geo} material={crackMaterial} frustumCulled={false} />
      ))}
      <pointLight ref={light} position={[cx, terrainHeight(cx, -740) + 8, -740]} color="#c47a5a" intensity={45} distance={120} decay={1.6} />
      {/* Shards of weathered rock jutting from the trench walls */}
      {[
        [-16, -678, 1.4], [14, -700, 1.1], [-15, -732, 1.7], [17, -760, 1.2], [-13, -795, 1.5],
      ].map(([dx, z, s], i) => {
        const x = pathX(z) + dx
        const y = terrainHeight(x, z)
        return (
          <mesh key={i} position={[x, y + s * 1.4, z]} rotation={[0.25 * (i % 2 ? 1 : -1), i, 0.2]} scale={[s * 0.6, s * 2, s * 0.6]}>
            <octahedronGeometry args={[1.4, 0]} />
            <meshStandardMaterial color="#4a3a32" emissive="#8a5a40" emissiveIntensity={0.3 * (1 - healFraction)} flatShading />
          </mesh>
        )
      })}
    </group>
  )
}

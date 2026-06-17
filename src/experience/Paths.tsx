import { useMemo } from 'react'
import * as THREE from 'three'
import { makeFlowMaterial } from '../lib/materials'
import { pathX, terrainHeight, JOURNEY_START_Z, JOURNEY_END_Z } from '../lib/terrain'

/** The glowing golden path that guides visitors through the entire journey. */
export function GuidingPath() {
  const { tube, halo } = useMemo(() => {
    const points: THREE.Vector3[] = []
    for (let z = JOURNEY_START_Z + 20; z >= JOURNEY_END_Z - 60; z -= 24) {
      const x = pathX(z)
      points.push(new THREE.Vector3(x, terrainHeight(x, z) + 0.55, z))
    }
    const curve = new THREE.CatmullRomCurve3(points)
    return {
      tube: new THREE.TubeGeometry(curve, 320, 0.42, 6, false),
      halo: new THREE.TubeGeometry(curve, 320, 1.25, 6, false),
    }
  }, [])

  const flowMat = useMemo(() => makeFlowMaterial('#ffd27a', 70, 1.1, 0.3), [])
  const haloMat = useMemo(() => makeFlowMaterial('#caa050', 70, 1.1, 0.07), [])

  return (
    <group>
      <mesh geometry={tube} material={flowMat} frustumCulled={false} />
      <mesh geometry={halo} material={haloMat} frustumCulled={false} />
    </group>
  )
}

/** A river of light hugging the terrain between two points. */
export function DataRiver({
  from,
  to,
  color,
  density = 16,
  radius = 0.35,
}: {
  from: [number, number]
  to: [number, number]
  color: string
  density?: number
  radius?: number
}) {
  const geometry = useMemo(() => {
    const points: THREE.Vector3[] = []
    const steps = 22
    for (let i = 0; i <= steps; i++) {
      const t = i / steps
      const x = THREE.MathUtils.lerp(from[0], to[0], t) + Math.sin(t * Math.PI * 2.4) * 4
      const z = THREE.MathUtils.lerp(from[1], to[1], t)
      points.push(new THREE.Vector3(x, terrainHeight(x, z) + 0.8, z))
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 64, radius, 5, false)
  }, [from, to, radius])

  const material = useMemo(() => makeFlowMaterial(color, density, 1.4, 0.18), [color, density])
  return <mesh geometry={geometry} material={material} frustumCulled={false} />
}

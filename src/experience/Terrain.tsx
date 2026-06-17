import { useMemo } from 'react'
import * as THREE from 'three'
import { fbm } from '../lib/noise'
import { terrainHeight, baseElevation, bell, pathX } from '../lib/terrain'
import { IS_MOBILE } from './uniforms'

const GRASS = new THREE.Color('#2f7048')
const FOREST = new THREE.Color('#1c4a33')
const ROCK = new THREE.Color('#5d6a76')
const SNOW = new THREE.Color('#e9f1f5')
const REDROCK = new THREE.Color('#5a2a24')
const GOLDPATH = new THREE.Color('#8a6f3c')

export function Terrain() {
  const geometry = useMemo(() => {
    const width = 1100
    const depth = 2700
    const segX = IS_MOBILE ? 140 : 210
    const segZ = IS_MOBILE ? 280 : 420

    const geo = new THREE.PlaneGeometry(width, depth, segX, segZ)
    geo.rotateX(-Math.PI / 2)
    // After rotation the plane spans z in [-depth/2, depth/2]; shift so it
    // covers z from +140 (behind the hero camera) to -2560 (beyond the city).
    geo.translate(0, 0, 140 - depth / 2)

    const pos = geo.attributes.position as THREE.BufferAttribute
    const colors = new Float32Array(pos.count * 3)
    const c = new THREE.Color()

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const z = pos.getZ(i)
      const h = terrainHeight(x, z)
      pos.setY(i, h)

      const base = baseElevation(z)
      const rel = h - base
      const n = 0.5 + 0.5 * fbm(x * 0.03 + 7, z * 0.03 - 3, 3)

      // Greens in the lowlands, rock as the relief climbs, snow on the peaks.
      c.copy(GRASS).lerp(FOREST, n)
      const rockMix = THREE.MathUtils.smoothstep(rel, 3.5, 15)
      c.lerp(ROCK, rockMix)
      const snowMix = THREE.MathUtils.smoothstep(h, 44 + n * 14, 62 + n * 14)
      c.lerp(SNOW, snowMix)

      // The Canyon of Defects is scarred, darker, red-tinged near the trench.
      const canyon = bell(z, -650, -830)
      const nearPath = 1 - THREE.MathUtils.smoothstep(Math.abs(x - pathX(z)), 6, 46)
      c.lerp(REDROCK, canyon * nearPath * 0.55)

      // A faint warm stain where the guiding path crosses the land.
      const onPath = 1 - THREE.MathUtils.smoothstep(Math.abs(x - pathX(z)), 1.5, 7)
      c.lerp(GOLDPATH, onPath * 0.35 * (1 - canyon))

      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geo.computeVertexNormals()
    return geo
  }, [])

  return (
    <mesh geometry={geometry} receiveShadow={false}>
      <meshStandardMaterial vertexColors flatShading roughness={1} metalness={0} />
    </mesh>
  )
}

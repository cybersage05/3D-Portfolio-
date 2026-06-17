import { useMemo } from 'react'
import * as THREE from 'three'
import { pathX, terrainHeight } from '../lib/terrain'
import { worldUniforms, IS_MOBILE } from './uniforms'

/**
 * Wind-blown grass in the Valley of Origins. All blades are merged into one
 * geometry (a single draw call); a vertex shader sways the tips.
 */
export function GrassField() {
  const { geometry, material } = useMemo(() => {
    const count = IS_MOBILE ? 350 : 800
    const positions: number[] = []
    const colors: number[] = []
    const sway: number[] = [] // x = random phase, y = bend weight (0 root, 1 tip)

    const root = new THREE.Color('#1e5236')
    const tip = new THREE.Color('#7fc26b')
    const gold = new THREE.Color('#d8c873')

    for (let i = 0; i < count; i++) {
      const z = -125 - Math.random() * 200
      const x = pathX(z) + (Math.random() - 0.5) * 56
      const y = terrainHeight(x, z)
      const h = 0.9 + Math.random() * 1.3
      const w = 0.1 + Math.random() * 0.08
      const phase = Math.random()
      const lean = (Math.random() - 0.5) * 0.4
      const tipColor = Math.random() < 0.18 ? gold : tip

      // One triangle per blade: two roots + a tip.
      positions.push(x - w, y, z, x + w, y, z, x + lean, y + h, z)
      colors.push(root.r, root.g, root.b, root.r, root.g, root.b, tipColor.r, tipColor.g, tipColor.b)
      sway.push(phase, 0, phase, 0, phase, 1)
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3))
    geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(colors), 3))
    geo.setAttribute('aSway', new THREE.BufferAttribute(new Float32Array(sway), 2))

    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: worldUniforms.uTime },
      vertexShader: /* glsl */ `
        uniform float uTime;
        attribute vec2 aSway;
        varying vec3 vColor;
        void main() {
          vColor = color;
          vec3 p = position;
          float wind = sin(uTime * 1.5 + aSway.x * 6.2831 + position.z * 0.08);
          p.x += wind * 0.3 * aSway.y;
          p.z += cos(uTime * 1.1 + aSway.x * 9.0) * 0.12 * aSway.y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor;
        void main() { gl_FragColor = vec4(vColor, 1.0); }
      `,
      vertexColors: true,
      side: THREE.DoubleSide,
    })
    return { geometry: geo, material: mat }
  }, [])

  return <mesh geometry={geometry} material={material} frustumCulled={false} />
}

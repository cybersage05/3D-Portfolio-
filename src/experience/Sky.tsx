import { useMemo } from 'react'
import * as THREE from 'three'
import { makeGlowTexture } from '../lib/materials'

/** Gradient sky dome + sunrise glow on the horizon (visible from the very first frame). */
export function Sky() {
  const skyMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTop: { value: new THREE.Color('#3a6880') },
          uMid: { value: new THREE.Color('#a8ccd8') },
          uBottom: { value: new THREE.Color('#c8dde8') },
          uSunDir: { value: new THREE.Vector3(0.05, 0.1, -1).normalize() },
          uSunColor: { value: new THREE.Color('#ddeef8') },
        },
        vertexShader: /* glsl */ `
          varying vec3 vDir;
          void main() {
            vDir = position;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uTop, uMid, uBottom, uSunColor;
          uniform vec3 uSunDir;
          varying vec3 vDir;
          void main() {
            vec3 d = normalize(vDir);
            vec3 col = mix(uMid, uTop, smoothstep(0.06, 0.55, d.y));
            col = mix(uBottom, col, smoothstep(-0.06, 0.14, d.y));
            float sun = pow(max(dot(d, uSunDir), 0.0), 8.0);
            col += uSunColor * sun * 0.9;
            gl_FragColor = vec4(col, 1.0);
          }
        `,
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
      }),
    [],
  )

  const sunTexture = useMemo(() => makeGlowTexture('rgba(220,238,250,0.95)', 'rgba(180,215,235,0)'), [])
  const cityGlowTexture = useMemo(() => makeGlowTexture('rgba(160,210,230,0.55)', 'rgba(120,185,210,0)'), [])

  return (
    <group>
      <mesh material={skyMaterial} frustumCulled={false}>
        <sphereGeometry args={[3200, 24, 16]} />
      </mesh>
      {/* The sun, low over the future. */}
      <sprite position={[120, 220, -2600]} scale={[750, 750, 1]}>
        <spriteMaterial map={sunTexture} transparent opacity={0.72} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
      </sprite>
      {/* Distant city glow on the horizon — soft teal rather than warm orange. */}
      <sprite position={[0, 60, -2400]} scale={[1100, 320, 1]}>
        <spriteMaterial
          map={cityGlowTexture}
          transparent
          opacity={0.55}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          fog={false}
        />
      </sprite>
    </group>
  )
}

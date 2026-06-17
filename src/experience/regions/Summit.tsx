import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Motes } from '../Atmosphere'
import { IS_MOBILE } from '../uniforms'

/** The futuristic city on the far horizon — the future beyond the mountains. */
export function DistantCity() {
  const buildings = useRef<THREE.InstancedMesh>(null)
  const count = IS_MOBILE ? 90 : 170

  const { matrices } = useMemo(() => {
    const dummy = new THREE.Object3D()
    const mats: THREE.Matrix4[] = []
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 620
      const z = -1850 - Math.random() * 300
      // Taller towers cluster toward the center.
      const central = 1 - Math.min(1, Math.abs(x) / 320)
      const h = 8 + Math.random() * 30 + central * 55
      const w = 5 + Math.random() * 9
      dummy.position.set(x, h / 2 + 2, z)
      dummy.scale.set(w, h, w)
      dummy.rotation.y = Math.random() * 0.4
      dummy.updateMatrix()
      mats.push(dummy.matrix.clone())
    }
    return { matrices: mats }
  }, [count])

  return (
    <group>
      <instancedMesh
        ref={(mesh) => {
          if (mesh && buildings.current !== mesh) {
            matrices.forEach((m, i) => mesh.setMatrixAt(i, m))
            mesh.instanceMatrix.needsUpdate = true
          }
          buildings.current = mesh
        }}
        args={[undefined, undefined, count]}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#3d4d66" emissive="#ffb169" emissiveIntensity={0.28} flatShading />
      </instancedMesh>
      {/* City lights twinkling above the skyline */}
      <Motes
        count={IS_MOBILE ? 150 : 350}
        color="#ffc98a"
        size={2.2}
        drift={0.25}
        generate={() => [
          (Math.random() - 0.5) * 640,
          4 + Math.random() * 80,
          -1850 - Math.random() * 300,
        ]}
      />
    </group>
  )
}

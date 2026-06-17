import { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { useScroll } from '@react-three/drei'
import { damp3 } from 'maath/easing'
import { pathX, terrainHeight, JOURNEY_START_Z, JOURNEY_END_Z } from '../lib/terrain'
import { SECTIONS } from '../journey'
import { useJourney } from '../state/JourneyContext'
import { worldUniforms } from './uniforms'

// Camera altitude above the terrain along the journey (piecewise-linear keys).
const HOVER_KEYS: Array<[number, number]> = [
  [60, 26],
  [-60, 14],
  [-200, 10],
  [-340, 17],
  [-480, 14],
  [-620, 11],
  [-740, 8],
  [-860, 13],
  [-980, 13],
  [-1080, 15],
  [-1200, 15],
  [-1320, 21],
  [-1430, 46],
  [-1500, 78],
]

function hoverAt(z: number): number {
  if (z >= HOVER_KEYS[0][0]) return HOVER_KEYS[0][1]
  for (let i = 0; i < HOVER_KEYS.length - 1; i++) {
    const [z0, h0] = HOVER_KEYS[i]
    const [z1, h1] = HOVER_KEYS[i + 1]
    if (z <= z0 && z >= z1) {
      const t = (z0 - z) / (z0 - z1)
      return h0 + (h1 - h0) * t
    }
  }
  return HOVER_KEYS[HOVER_KEYS.length - 1][1]
}

function buildCurves() {
  const posPoints: THREE.Vector3[] = []
  const lookPoints: THREE.Vector3[] = []
  const CITY = new THREE.Vector3(0, 60, -2050)

  for (let z = JOURNEY_START_Z; z >= JOURNEY_END_Z; z -= 40) {
    const px = pathX(z)
    posPoints.push(new THREE.Vector3(px, terrainHeight(px, z) + hoverAt(z), z))

    // Look a little way down the path; near the summit, lift the gaze to the city.
    const lz = z - 95
    const lx = pathX(lz)
    const look = new THREE.Vector3(lx, terrainHeight(lx, lz) + hoverAt(lz) * 0.45 + 2, lz)
    const cityBlend = THREE.MathUtils.smoothstep(-z, 1300, 1500)
    look.lerp(CITY, cityBlend)
    lookPoints.push(look)
  }
  return {
    posCurve: new THREE.CatmullRomCurve3(posPoints),
    lookCurve: new THREE.CatmullRomCurve3(lookPoints),
  }
}

export function CameraRig() {
  const scroll = useScroll()
  const camera = useThree((s) => s.camera)
  const { setSection, setScrollEl, reducedMotion } = useJourney()
  const { posCurve, lookCurve } = useMemo(buildCurves, [])

  const vPos = useRef(new THREE.Vector3())
  const vLook = useRef(new THREE.Vector3())
  const lookCurrent = useRef(new THREE.Vector3())
  const sectionRef = useRef(-1)
  const initialized = useRef(false)

  useEffect(() => {
    setScrollEl(scroll.el)
  }, [scroll.el, setScrollEl])

  useFrame((state, dt) => {
    const t = THREE.MathUtils.clamp(scroll.offset, 0, 0.9999)
    worldUniforms.uTime.value = state.clock.elapsedTime

    posCurve.getPointAt(t, vPos.current)
    lookCurve.getPointAt(t, vLook.current)

    if (!reducedMotion) {
      // Gentle breathing so the world never feels frozen.
      vLook.current.y += Math.sin(state.clock.elapsedTime * 0.3) * 0.5
    }

    if (!initialized.current || reducedMotion) {
      camera.position.copy(vPos.current)
      lookCurrent.current.copy(vLook.current)
      initialized.current = true
    } else {
      damp3(camera.position, vPos.current, 0.18, Math.min(dt, 0.05))
      damp3(lookCurrent.current, vLook.current, 0.16, Math.min(dt, 0.05))
    }
    camera.lookAt(lookCurrent.current)

    // Section detection — only re-render React when crossing a boundary.
    let idx = 0
    for (let i = SECTIONS.length - 1; i >= 0; i--) {
      if (t >= SECTIONS[i].at - 0.015) {
        idx = i
        break
      }
    }
    if (idx !== sectionRef.current) {
      sectionRef.current = idx
      setSection(idx)
    }
  })

  return null
}

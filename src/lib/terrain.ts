import { fbm, smoothstep, clamp01 } from './noise'

// The journey travels from z = +60 (hero overlook) to z = -1500 (summit),
// with a distant city near z = -1950. The walkable corridor follows pathX(z).

export const JOURNEY_START_Z = 60
export const JOURNEY_END_Z = -1500

export function pathX(z: number): number {
  return Math.sin(z * 0.0045) * 26
}

/** Progress 0→1 as z descends from z0 to z1 (z0 > z1), smoothed. */
function rise(z: number, z0: number, z1: number): number {
  return smoothstep(0, 1, clamp01((z0 - z) / (z0 - z1)))
}

/** Smooth bell that is 1 midway between z0 and z1 (z0 > z1), 0 outside. */
export function bell(z: number, z0: number, z1: number): number {
  const t = clamp01((z0 - z) / (z0 - z1))
  const s = Math.sin(Math.PI * t)
  return s * s
}

/** Base elevation of each region — the world climbs as the career advances. */
export function baseElevation(z: number): number {
  let e = 2
  e += 14 * rise(z, -320, -470) // rise onto the Telecom Plateau
  e += 8 * rise(z, -830, -930) // climb toward the Quality Citadel
  e += 10 * rise(z, -1060, -1180) // up into the Automation Highlands
  e += 20 * rise(z, -1320, -1500) // final ascent to the Summit
  return e
}

function mountainAmp(z: number): number {
  let a = 7
  a += 6 * rise(z, -320, -470) // bigger relief on the plateau
  a += 10 * bell(z, -600, -880) // canyon walls
  a += 12 * rise(z, -830, -1000) // citadel mountains
  a += 8 * rise(z, -1280, -1480) // summit peaks
  return a
}

/** Full terrain height. Must stay cheap — it is sampled ~100k times at startup. */
export function terrainHeight(x: number, z: number): number {
  const px = pathX(z)
  const d = Math.abs(x - px)
  // Carve a travel corridor along the path so the camera glides through open land.
  const corridor = smoothstep(7, 42, d)

  let h = baseElevation(z)
  const ridge = fbm(x * 0.012, z * 0.012, 4)
  h += mountainAmp(z) * Math.max(0, ridge + 0.25) * (0.18 + 0.82 * corridor)
  h += 2.4 * fbm(x * 0.05, z * 0.05, 3) * (0.3 + 0.7 * corridor)

  // Massive distant ranges framing the world on both sides.
  const flank = smoothstep(130, 420, Math.abs(x))
  h += flank * 70 * (0.45 + 0.55 * (0.5 + 0.5 * fbm(x * 0.0045, z * 0.0045, 3)))

  // The Canyon of Defects: a trench cut along the path, walls thrown upward.
  const canyon = bell(z, -650, -830)
  h -= canyon * 11 * (1 - smoothstep(5, 28, d))
  h += canyon * 13 * smoothstep(20, 64, d) * (0.55 + 0.45 * fbm(x * 0.03, z * 0.03, 2))

  return h
}

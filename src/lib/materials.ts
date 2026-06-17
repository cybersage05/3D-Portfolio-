import * as THREE from 'three'
import { worldUniforms } from '../experience/uniforms'

/**
 * Glowing "data flow" material — pulses of light travelling along a tube's
 * length (uv.x). Used for rivers of light, the guiding path, and dashboards.
 */
export function makeFlowMaterial(color: string, density = 24, speed = 1, baseGlow = 0.22): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: worldUniforms.uTime,
      uEnergy: worldUniforms.uEnergy,
      uColor: { value: new THREE.Color(color) },
      uDensity: { value: density },
      uSpeed: { value: speed },
      uBase: { value: baseGlow },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime, uEnergy, uDensity, uSpeed, uBase;
      uniform vec3 uColor;
      varying vec2 vUv;
      void main() {
        float f = fract(vUv.x * uDensity - uTime * uSpeed * (0.35 + uEnergy * 1.4));
        float pulse = smoothstep(0.0, 0.5, f) * smoothstep(1.0, 0.5, f);
        pulse = pow(pulse, 3.0);
        float glow = uBase + 1.7 * pulse;
        gl_FragColor = vec4(uColor * glow, uBase + (1.0 - uBase) * pulse);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  })
}

/**
 * Soft drifting point-particles ("motes"). Each point twinkles and sways on
 * its own seed; size attenuates with distance.
 */
export function makeMotesMaterial(color: string, size = 1.6, drift = 1): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: worldUniforms.uTime,
      uColor: { value: new THREE.Color(color) },
      uSize: { value: size },
      uDrift: { value: drift },
    },
    vertexShader: /* glsl */ `
      uniform float uTime, uSize, uDrift;
      attribute float aSeed;
      varying float vTw;
      void main() {
        vec3 p = position;
        p.y += sin(uTime * 0.4 + aSeed * 40.0) * 1.6 * uDrift;
        p.x += cos(uTime * 0.27 + aSeed * 71.0) * 1.1 * uDrift;
        vTw = 0.5 + 0.5 * sin(uTime * (0.8 + aSeed * 1.6) + aSeed * 90.0);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = uSize * (240.0 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      varying float vTw;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.08, d) * (0.25 + 0.75 * vTw);
        gl_FragColor = vec4(uColor, a);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })
}

/** Soft radial-gradient sprite texture, generated once (clouds, sun glow). */
export function makeGlowTexture(inner = 'rgba(255,255,255,0.9)', outer = 'rgba(255,255,255,0)'): THREE.CanvasTexture {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 64)
  g.addColorStop(0, inner)
  g.addColorStop(1, outer)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
  const tex = new THREE.CanvasTexture(c)
  tex.needsUpdate = true
  return tex
}

// Shared uniforms: every flow/particle material references these same objects,
// so a single update per frame drives the whole world.
export const worldUniforms = {
  uTime: { value: 0 },
  // "Energy" rises as the visitor discovers more of the world — streams flow
  // faster, windmills spin harder, the world responds to exploration.
  uEnergy: { value: 0.35 },
}

export const IS_MOBILE = typeof window !== 'undefined' && window.innerWidth < 768

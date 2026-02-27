
// B"H
/**
 * @file ripples.js
 * @brief Dynamic LOD Surface Ripples for the Great Sea.
 */

export const FS_OCEAN_RIPPLES = `
vec3 applyRipples(vec3 baseN, vec2 p, float d) {
    // Distance LOD: Detail grows as we approach
    float detailFade = 1.0 - smoothstep(20.0, 1500.0, d);
    if (detailFade <= 0.001) return baseN; 
    
    // Extreme frequency close up
    float freq = mix(0.05, 0.45, detailFade);
    vec2 st = p * freq;
    float t = uTime * 0.4;
    
    // Multi-octave ripples for non-pixelated zoom
    float n1 = snoise(vec3(st, t));
    float n2 = snoise(vec3(st * 3.1 + vec2(10.0), t * 1.4));
    float n3 = snoise(vec3(st * 9.5, t * 2.0)) * detailFade;

    vec3 micro = normalize(vec3(n1 * 0.03 + n3 * 0.01, 1.0, n2 * 0.03 + n3 * 0.01));
    
    vec3 mixed = normalize(mix(baseN, micro, detailFade * 0.8));
    
    if(!gl_FrontFacing) mixed = -mixed;
    return mixed;
}
`;

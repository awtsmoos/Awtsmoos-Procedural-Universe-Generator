
// B"H
/**
 * @file foam.js
 * @brief The Lace of the Breakers, disciplined by the Law of Transparency.
 */

export const FS_OCEAN_FOAM = `
vec3 getFoam(float h, float jacobian, vec2 p, float d) {
    // 1. Distance Fade to prevent distant pixel-shimmering
    float distFade = 1.0 - smoothstep(100.0, 800.0, d);
    if (distFade <= 0.001) return vec3(0.0);
    
    // 2. The Sea Lace Noise (Procedural network of bubbles)
    vec2 st = p * 0.25 + vec2(uTime * 0.1);
    float n1 = snoise(vec3(st, uTime * 0.05));
    float n2 = snoise(vec3(st * 3.5, uTime * 0.15));
    float lace = smoothstep(0.45, 0.5, abs(n1 * 0.7 + n2 * 0.3));
    
    // 3. JACOBIAN PEAK MASKING
    // Only spawn foam where the wave is literally folding (Jacobian < 0.6)
    // or where the height is extreme.
    float fold = 1.0 - smoothstep(0.3, 0.7, jacobian);
    float peak = smoothstep(2.5, 5.0, h);
    
    float foamMask = max(fold, peak) * lace * distFade;
    
    // 4. COLOR DISCIPLINE
    // No more 1.0 white. We use a blue-shifted pearl and clamp the brightness.
    vec3 foamColor = vec3(0.8, 0.9, 1.0) * mix(0.4, 0.8, uSunIntensity);
    
    return foamColor * foamMask;
}
`;

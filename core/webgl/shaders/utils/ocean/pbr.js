
// B"H
/**
 * @file pbr.js
 * @brief Physicall-Based Reflections for the great mirror of creation.
 */

export const FS_OCEAN_PBR = `
float getFresnel(vec3 n, vec3 v) {
    float nv = max(dot(n, v), 0.0);
    // B"H - Enhanced Fresnel power (5.0) and baseline (0.04) 
    // to capture sky colors more vividly at grazing angles.
    return 0.04 + 0.96 * pow(1.0 - nv, 5.0);
}

vec3 getSpecular(vec3 n, vec3 v, vec3 l, vec3 r) {
    vec3 h = normalize(l + v);
    
    float nh = max(dot(n, h), 0.0);
    
    // Core solar reflection
    float sCore = pow(nh, 1024.0) * 2.0; 
    
    // Spread for a wider "Sun path" look
    float sSpread = pow(nh, 32.0) * 0.2;  
    
    // Sharp water glints mapped to microscopic surface noise
    float glint = pow(max(0.0, dot(r, l)), 4096.0) * 4.0; 
    
    // Specular Occlusion: ensure shadowed wave sides don't glow unnaturally
    float occ = smoothstep(-0.1, 0.4, dot(n, l));
    
    float sunControl = max(uSunIntensity, 0.1);
    float total = clamp(sCore + sSpread + glint, 0.0, 12.0) * sunControl;
    
    return uDirectionalLightColor * total * occ;
}
`;

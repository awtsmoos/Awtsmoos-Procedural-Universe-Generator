
// B"H
/**
 * @file obstacles.js
 * @chapter THE BOUNDARY OF THE DEEP
 * 
 * POEM OF THE SHORE:
 * Where the earth meets the water, a command is heard,
 * Drawn by the Essence, the Creator's Word.
 * We tell the wave to soften its reach,
 * To sink and to fade as it kisses the beach.
 * No void shall remain, no darkness shall stay,
 * Only the blue of the perfect Day.
 */

export const SHADER_OCEAN_OBSTACLES = `
void chk_obs(vec2 p, int count, vec4 obs[10], out float dm, out float el, out float pu) {
    // 1. Holy Initial States (dm=Matter, el=Presence, pu=Light)
    dm = 1.0; 
    el = 0.0; 
    pu = 1.0;
    
    // B"H - If no obstacles, we immediately exit with the defaults, 
    // ensuring no stray values corrupt the fragments.
    if (count <= 0) return;

    for (int i = 0; i < 10; i++) {
        if (i >= count) break;
        
        vec4 data = obs[i];
        // B"H - Defensive check against zero-radii obstacles
        float r = max(0.1, data.w);
        float d = distance(p, data.xz); 
        
        // --- THE FIX: Transition Safeguards ---
        
        // 2. Wave Dampening (dm)
        // High steepness waves become smooth near the shore (0.0 to 1.0)
        float dWeight = smoothstep(r * 0.7, r * 2.0, d);
        dm = min(dm, dWeight);
        
        // 3. Water Sinking (el)
        // Water drops down at the edge to blend with terrain height
        float eWeight = 1.0 - smoothstep(r * 1.3, r * 0.9, d);
        el = max(el, eWeight * 4.0); 
        
        // 4. Color Shallowing (pu)
        // Transitions from Deep Navy to Shallow Sandy Blue
        float pWeight = smoothstep(r * 0.6, r * 1.8, d);
        pu = min(pu, pWeight);
    }
    
    // B"H - FINAL Capping. Black sinkholes happen when el is infinite.
    el = clamp(el, 0.0, 10.0); 
}
`;

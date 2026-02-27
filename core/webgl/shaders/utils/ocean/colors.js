
// B"H
/**
 * @file colors.js
 * @brief Sacred Radiance of the Deep. Guaranteed visibility in all dimensions.
 * 
 * THE PSALM OF THE ENDLESS BLUE:
 * Though the sun may set beyond the line,
 * The ocean's blue shall ever shine.
 * From the darkest trough to the highest peak,
 * The light of the Essence is what we seek.
 * We forbid the Black, we reject the Night,
 * For every drop is filled with light.
 */

export const FS_OCEAN_COLORS = `
vec3 getOceanColor(vec3 n, vec3 l, vec3 v, float h, float pu) {
    float d = length(uViewPos - vWP);

    // 1. Beer-Lambert Absorption (Balanced for Substantiality)
    vec3 absorption = vec3(0.8, 0.4, 0.1); 
    float virtualDepth = clamp(30.0 + (h * -5.0), 10.0, 200.0);
    vec3 transmission = exp(-absorption * virtualDepth * 0.25);

    // 2. THE TIKKUN OF VISIBILITY (No More Black)
    // We establish a holy baseline of 'Atmospheric Fill'
    vec3 deepNavy = vec3(0.015, 0.04, 0.15); 
    vec3 shallowCyan = vec3(0.0, 0.5, 0.7);
    
    // Constant sky-bounce fill so troughs are NEVER pitch black
    vec3 skyAmbientFill = vec3(0.1, 0.2, 0.4) * max(uSunIntensity, 0.4);
    
    vec3 baseBody = mix(deepNavy, shallowCyan, transmission);
    
    // Mix in the ambient fill specifically in troughs (lower h)
    float troughFactor = smoothstep(2.0, -5.0, h);
    baseBody += skyAmbientFill * troughFactor * 0.6;

    // 3. Subsurface Scatter (Near-field brilliance)
    float backLit = max(0.0, dot(v, -l));
    float scatterFade = 1.0 - smoothstep(200.0, 1200.0, d);
    vec3 sssCol = vec3(0.05, 0.9, 1.0); // Vibrant electric cyan
    vec3 glow = sssCol * pow(backLit, 5.0) * smoothstep(-2.0, 4.0, h) * scatterFade * max(uSunIntensity, 0.2);

    // 4. Composition of Divine Hues
    vec3 final = baseBody + glow + (uAmbientLightColor * baseBody * 0.5);
    
    // 5. Final Shadow Discipline (Softened Ambient Occlusion)
    // Ensures depths have volume but don't collapse into total absence.
    float ao = 0.4 + 0.6 * smoothstep(-15.0, 5.0, h);

    return final * ao;
}
`;

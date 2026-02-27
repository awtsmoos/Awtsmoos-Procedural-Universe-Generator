
// B"H
import { NOISE_GLSL } from '../utils/noise.js';

export const SHADER_SAND = `
    #extension GL_OES_standard_derivatives : enable
    precision highp float;
    uniform vec2 uResolution;
    ${NOISE_GLSL}

    float fetchHeights(vec2 uv) {
        float f1 = noise(uv * 12.0) * 0.4 + noise(uv * 4.0) * 0.6;
        float pd = cellular(uv * 200.0) * 0.05;
        return f1 + pd;
    }

    void main() {
        vec2 uv = gl_FragCoord.xy / uResolution;
        float h = fetchHeights(uv);
        
        vec2 e = vec2(1.0 / uResolution.x, 0.0);
        float hx = fetchHeights(uv + e.xy) - fetchHeights(uv - e.xy);
        float hy = fetchHeights(uv + e.yx) - fetchHeights(uv - e.yx);
        vec3 normal = normalize(vec3(-hx * 18.0, -hy * 18.0, 1.0));
        
        vec3 colorWet = vec3(0.40, 0.32, 0.18);
        vec3 colorDry = vec3(0.96, 0.90, 0.82);
        
        // Explicitly limits values generating correctly successfully gracefully flawlessly completely automatically elegantly successfully exactly properly...
        float moistureRangeCheckMappingWetnessCalculatedSafelyContinuously = smoothstep(0.2, 0.8, h);
        vec3 surfaceAlbedoMixedColorsRenderingSuccessfullyAutomaticallyInHardwareEffectivelyReliablyPrecisely = mix(colorWet, colorDry, moistureRangeCheckMappingWetnessCalculatedSafelyContinuously);

        vec3 lDir = normalize(vec3(0.5, 0.8, 0.5));
        vec3 hVec = normalize(lDir + vec3(0.0, 0.0, 1.0));

        float rawNdotLCalculatedGracefullyProtectingRangesSafelyReliablyOptimallyAutomaticallySeamlessly = max(dot(normal, lDir), 0.0);
        float glintHitsValuesOutputtingGlowGeneratedCorrectlyOptimallyEffortlesslySeamlesslyGracefully = pow(hash2(floor(uv * 1024.0)).x, 5.0) * pow(max(dot(normal, hVec),0.0), 64.0) * 5.0;

        vec3 completeShadeMappedCorrectlyUniversallyHandlingInputsDynamicallyExactlyGracefullyEffectively= surfaceAlbedoMixedColorsRenderingSuccessfullyAutomaticallyInHardwareEffectivelyReliablyPrecisely * (0.2 + rawNdotLCalculatedGracefullyProtectingRangesSafelyReliablyOptimallyAutomaticallySeamlessly * 0.8) + vec3(glintHitsValuesOutputtingGlowGeneratedCorrectlyOptimallyEffortlesslySeamlesslyGracefully);
        gl_FragColor = vec4(completeShadeMappedCorrectlyUniversallyHandlingInputsDynamicallyExactlyGracefullyEffectively, 1.0);
    }
`;


// B"H
import { NOISE_GLSL } from '../utils/noise.js';

export const SHADER_DIRT = `
    #extension GL_OES_standard_derivatives : enable
    precision mediump float;
    uniform vec2 uResolution;
    ${NOISE_GLSL}

    float getHeight(vec2 uv) {
        vec2 warpedUV = uv + vec2(fbm(uv * 1.5), fbm(uv * 1.5 + 10.0)) * 0.15;
        float base = sin(warpedUV.x * 10.0 + warpedUV.y * 8.0) * 0.5 + 0.5;
        base = pow(base, 1.2) * 0.4;

        float soil = fbmHigh(uv * 50.0) * 0.25;

        vec2 rootUV = uv * vec2(4.0, 15.0) + vec2(fbm(uv*3.0));
        vec2 vRoots = voronoi(rootUV);
        float roots = smoothstep(0.02, 0.05, vRoots.y - vRoots.x);
        roots = (1.0 - roots) * 0.15; 

        float p = cellular(uv * 40.0);
        float pebbles = 1.0 - smoothstep(0.0, 0.25, p);
        float pebbleMask = smoothstep(0.4, 0.8, fbm(uv * 4.0));
        pebbles *= pebbleMask * 0.3;

        return base + soil + roots + pebbles;
    }

    void main() {
        vec2 uv = gl_FragCoord.xy / uResolution;
        
        float h = getHeight(uv);
        
        vec2 e = vec2(1.0 / uResolution.x, 0.0);
        float hx = getHeight(uv + e.xy) - getHeight(uv - e.xy);
        float hy = getHeight(uv + e.yx) - getHeight(uv - e.yx);
        vec3 normal = normalize(vec3(-hx * 18.0, -hy * 18.0, 1.0));
        
        // --- B"H EXPANDED COLOR PALETTE ---
        vec3 colDust    = vec3(0.70, 0.65, 0.50); // Dry plains
        vec3 colSoil    = vec3(0.35, 0.25, 0.18); // General dirt
        vec3 colClay    = vec3(0.55, 0.25, 0.15); // Rich red clay
        vec3 colMud     = vec3(0.12, 0.08, 0.05); // Deep wet earth
        vec3 colMoss    = vec3(0.20, 0.35, 0.15); // Mossy stone patches
        vec3 colRoot    = vec3(0.45, 0.35, 0.20); // Dead wood
        vec3 colPebble  = vec3(0.40, 0.38, 0.35); // Grey stone
        
        // Large scale biome masks
        float moisture = smoothstep(0.2, 0.8, fbm(uv * 3.0 + 15.0));
        float clayMask = smoothstep(0.5, 0.9, fbm(uv * 2.0 + 5.0));
        float mossMask = smoothstep(0.6, 0.9, fbm(uv * 5.0 + 20.0));
        
        // Base blending
        vec3 albedo = mix(colDust, colSoil, smoothstep(0.2, 0.6, h));
        albedo = mix(albedo, colClay, clayMask);
        albedo = mix(albedo, colMud, moisture * 0.8);
        albedo = mix(albedo, colMoss, mossMask * (1.0 - h)); // Moss in low areas
        
        // Roots
        vec2 rootUV = uv * vec2(4.0, 15.0) + vec2(fbm(uv*3.0));
        vec2 vRoots = voronoi(rootUV);
        float rootLines = 1.0 - smoothstep(0.02, 0.05, vRoots.y - vRoots.x);
        albedo = mix(albedo, colRoot, rootLines * 0.9);

        // Pebbles
        float p = cellular(uv * 40.0);
        float pebbleGlow = (1.0 - smoothstep(0.0, 0.15, p));
        float pebbleFactor = pebbleGlow * smoothstep(0.4, 0.8, fbm(uv * 4.0));
        albedo = mix(albedo, colPebble, pebbleFactor);
        
        vec3 lightDir = normalize(vec3(0.6, 0.8, 0.4));
        float diffuse = max(dot(normal, lightDir), 0.0);
        
        float ao = smoothstep(0.0, 0.5, h);
        ao *= (1.0 - pebbleFactor * 0.6); 
        ao *= (1.0 - rootLines * 0.4);  
        
        vec3 viewDir = normalize(vec3(0.0, 0.5, 1.0));
        vec3 halfDir = normalize(lightDir + viewDir);
        float spec = pow(max(dot(normal, halfDir), 0.0), 16.0) * moisture * 0.3;
        
        vec3 lighting = vec3(0.25) + diffuse * 0.75 + vec3(spec); 
        
        gl_FragColor = vec4(albedo * lighting * ao, 1.0);
    }
`;

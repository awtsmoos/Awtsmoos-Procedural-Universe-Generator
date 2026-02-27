
// B"H
import { NOISE_GLSL } from '../utils/noise.js';

export const SHADER_BRICK = `
    precision mediump float;
    uniform vec2 uResolution;
    ${NOISE_GLSL}
    
    void main() {
        vec2 uv = gl_FragCoord.xy / uResolution;
        vec2 st = uv * vec2(6.0, 16.0); // 6 columns, 16 rows
        
        // Offset every other row
        float row = floor(st.y);
        if (mod(row, 2.0) > 0.5) st.x += 0.5;
        
        vec2 f = fract(st);
        vec2 i = floor(st);
        
        // Mortar lines (smooth)
        float mortarX = smoothstep(0.04, 0.06, f.x) * smoothstep(0.96, 0.94, f.x);
        float mortarY = smoothstep(0.04, 0.08, f.y) * smoothstep(0.96, 0.92, f.y);
        float brickMask = mortarX * mortarY;
        
        // Brick Color Variation based on cell ID
        float id = hash(i.x + i.y * 12.34);
        vec3 colA = vec3(0.7, 0.3, 0.2); // Reddish
        vec3 colB = vec3(0.5, 0.25, 0.2); // Brownish
        vec3 colC = vec3(0.6, 0.2, 0.15); // Darker
        
        vec3 brickCol = mix(colA, colB, id);
        if (id > 0.7) brickCol = mix(brickCol, colC, 0.5);
        
        // Surface Detail (Grain)
        float grain = fbm(uv * 40.0);
        brickCol *= (0.8 + 0.4 * grain);
        
        // Mortar Color
        vec3 mortarCol = vec3(0.75, 0.73, 0.7);
        mortarCol *= (0.9 + 0.2 * noise(uv * 100.0)); // Gritty mortar
        
        // Height blending for fake depth
        vec3 finalCol = mix(mortarCol, brickCol, brickMask);
        
        // Add fake ambient occlusion / shadow at edges
        float edgeShadow = smoothstep(0.0, 0.2, brickMask);
        finalCol *= (0.8 + 0.2 * edgeShadow);

        gl_FragColor = vec4(finalCol, 1.0);
    }
`;

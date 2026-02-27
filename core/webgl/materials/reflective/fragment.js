
// B"H
/**
 * @file fragment.js
 * @brief Matte Procedural Ground Shader with Extreme LOD Micro-Detail.
 */
export const FS_SOURCE_REFLECTIVE = `
    #extension GL_OES_standard_derivatives : enable
    precision highp float;
    
    #include <toneMapping>
    #include <noise>

    varying vec3 vNormal;
    varying vec3 vWorldPos;
    varying vec4 vColor;
    varying highp vec4 vShadowCoord;

    uniform vec3 uViewPos; 
    uniform vec3 uBaseColor;
    uniform float uMetallic;
    uniform float uRoughness;
    uniform highp float uTime;
    
    uniform highp vec3 uLightDirection;
    uniform highp vec3 uDirectionalLightColor;
    uniform highp vec3 uAmbientLightColor;

    uniform sampler2D uShadowMap;
    uniform vec2 uShadowMapSize;
    uniform float uShadowsEnabled;

    // B"H - Fractal Noise for Infinite Detail
    float multiOctave(vec3 p, float d) {
        float f = 0.0;
        float amp = 0.5;
        // B"H - Detail increases as distance decreases
        float zoomFactor = smoothstep(100.0, 5.0, d);
        float octaves = 3.0 + floor(zoomFactor * 4.0);
        
        vec3 q = p;
        for(int i = 0; i < 7; i++) {
            if(float(i) >= octaves) break;
            f += amp * snoise(q);
            q *= 2.01;
            amp *= 0.5;
        }
        return f;
    }

    vec3 getMatteGround(vec3 n, vec3 pos) {
        float d = distance(pos, uViewPos);
        float slope = 1.0 - n.y;
        float h = pos.y;
        
        vec3 sand  = vec3(0.92, 0.88, 0.75);
        vec3 grass = vec3(0.15, 0.45, 0.1);
        vec3 dirt  = vec3(0.3, 0.2, 0.15);

        float sandWeight = 1.0 - smoothstep(14.0, 18.0, h);
        float dirtWeight = smoothstep(0.2, 0.6, slope);
        
        vec3 albedo = mix(grass, dirt, dirtWeight);
        albedo = mix(albedo, sand, sandWeight);
        
        // B"H - Extreme Detail Pass
        float noise = multiOctave(pos * 0.1, d);
        
        // Micro-grain for up-close sharpness
        if (d < 15.0) {
            float grain = snoise(pos * 50.0) * 0.05 * (1.0 - d/15.0);
            albedo += grain;
        }

        return albedo + noise * 0.1;
    }

    float calculateShadow(vec4 shadowCoord, vec3 normal, vec3 lightDir) {
        vec3 projCoords = shadowCoord.xyz / shadowCoord.w;
        if(projCoords.z > 1.0 || projCoords.x < 0.0 || projCoords.x > 1.0 || projCoords.y < 0.0 || projCoords.y > 1.0) return 0.0;
        float currentDepth = projCoords.z;
        float bias = max(0.005 * (1.0 - dot(normal, lightDir)), 0.001);
        float shadow = 0.0;
        vec2 texelSize = 1.0 / uShadowMapSize;
        for(int x = -1; x <= 1; ++x) {
            for(int y = -1; y <= 1; ++y) {
                float pcfDepth = texture2D(uShadowMap, projCoords.xy + vec2(x,y) * texelSize).r; 
                shadow += (currentDepth - bias > pcfDepth) ? 1.0 : 0.0;        
            }    
        }
        return shadow / 9.0;
    }

    void main(void) {
        vec3 N = normalize(vNormal);
        vec3 V = normalize(uViewPos - vWorldPos);
        vec3 L = normalize(uLightDirection);

        vec3 albedo = getMatteGround(N, vWorldPos);
        
        // B"H - Forced MATTE logic for ground
        float shadow = (uShadowsEnabled > 0.5) ? calculateShadow(vShadowCoord, N, L) : 0.0;
        float shadowFactor = mix(1.0 - shadow, 0.1, shadow);

        float diff = max(dot(N, L), 0.0);
        
        // Ambient fill derived from sky to prevent black shadows
        vec3 skyColor = vec3(0.5, 0.7, 0.9);
        vec3 groundColor = vec3(0.2, 0.15, 0.1);
        vec3 ambient = mix(groundColor, skyColor, N.y * 0.5 + 0.5) * albedo * uAmbientLightColor;

        vec3 finalColor = ambient + (albedo * uDirectionalLightColor * diff) * shadowFactor;
        
        gl_FragColor = vec4(pow(aces(finalColor * 0.9), vec3(0.4545)), 1.0);
    }
`;

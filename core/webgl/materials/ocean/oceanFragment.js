
// B"H
export const FS_SOURCE_OCEAN = `
    #extension GL_OES_standard_derivatives : enable
    precision highp float;

    varying highp vec3 vWP;
    varying highp vec3 vN; // B"H - Corrected name to match Vertex Shader
    varying highp float vH;
    varying highp float vD; 
    varying highp float vJacobian;

    uniform highp vec3 uViewPos;
    uniform highp vec3 uLightDirection;
    uniform highp vec3 uDirectionalLightColor;
    uniform highp vec3 uAmbientLightColor;
    uniform highp float uSunIntensity;
    uniform highp float uTime;
    
    uniform highp vec4 uObstacles[10];      
    uniform highp int uObstacleCount;

    #include <noise>
    #include <toneMapping>
    #include <ocean_obstacles>
    #include <ocean_sky_color>
    #include <ocean_ripples>
    #include <ocean_pbr>
    #include <ocean_colors>
    #include <ocean_foam>
    
    void main() {
        // 1. Surface Physics
        vec3 n = applyRipples(vN, vWP.xz, vD); // B"H - Using vN
        vec3 v = normalize(uViewPos - vWP);
        vec3 l = normalize(uLightDirection);
        vec3 r = reflect(-v, n);

        // 2. Environmental Masks
        float dm = 1.0, el = 0.0, pu = 1.0;
        chk_obs(vWP.xz, uObstacleCount, uObstacles, dm, el, pu);
        
        // 3. Volumetric & Surface Light
        vec3 bc = getOceanColor(n, l, v, vH, pu);
        vec3 sp = getSpecular(n, v, l, r);
        float fr = getFresnel(n, v);
        
        // Use Jacobian for foam
        vec3 fm = getFoam(vH, vJacobian, vWP.xz, vD);

        // 4. Composition
        vec3 surf = mix(bc, sp, fr) + fm;

        // 5. Atmospheric Extinction (Fog)
        float fz = smoothstep(20000.0, 160000.0, vD);
        vec3 sk = getSkyColor(normalize(vec3(v.x, 0.05, v.z)));
        vec3 fn = mix(surf, sk, fz);

        // 6. HDR Tonemapping
        gl_FragColor = vec4(pow(aces(fn * 0.95), vec3(0.4545)), 1.0);
    }
`;

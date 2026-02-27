
// B"H
export const VS_SOURCE_OCEAN = `
    attribute vec3 aVertexPosition; 
    
    uniform mat4 uProjectionMatrix;
    uniform mat4 uModelViewMatrix;
    uniform highp vec3 uCameraPos;
    uniform highp float uTime;
    
    varying highp vec3 vWP;
    varying highp vec3 vN;
    varying highp float vH;
    varying highp float vJacobian; // B"H - The measure of folding
    varying highp float vD; 

    #include <noise>
    #include <ocean_gerstner>
    
    void main() {
        vec3 pB = aVertexPosition;
        
        // Grid Snapping for infinite ocean illusion
        float gSpace = 8.0; 
        pB.x += floor(uCameraPos.x / gSpace) * gSpace;
        pB.z += floor(uCameraPos.z / gSpace) * gSpace;

        float cDist = length(pB.xz - uCameraPos.xz);
        
        // LOD fade
        float wLOD = 1.0 - smoothstep(1000.0, 4000.0, cDist);

        float eS = snoise(vec3(pB.xz * 0.005, uTime * 0.05));
        float pS = snoise(vec3(pB.xz * 0.015, uTime * 0.12));
        
        float mAmp = mix(0.6, 1.4, smoothstep(-0.8, 0.8, eS)) * wLOD;
        
        vec3 tg = vec3(1.0, 0.0, 0.0);
        vec3 bi = vec3(0.0, 0.0, 1.0);
        vec3 off = vec3(0.0);
        
        // B"H - Initialize Jacobian determinant approximation (starts at 1.0 = flat)
        float J = 1.0;

        // Sweeping majestic gerstner combinations
        off += applyWave(Wave(vec2(1.0, 0.4), 0.25, 160.0), pB, tg, bi, mAmp, pS * 1.1, J);
        off += applyWave(Wave(vec2(0.7, 0.8), 0.20, 80.0), pB, tg, bi, mAmp, pS * 1.4, J);
        off += applyWave(Wave(vec2(-0.3, 1.0), 0.15, 35.0), pB, tg, bi, mAmp * 0.8, pS * 1.8, J);
        
        // Pass Jacobian to fragment for foam calculation
        vJacobian = J;

        vec3 oP = pB + off;
        
        vD = distance(uCameraPos, oP);
        oP.y -= pow(max(0.0, vD), 2.0) * 0.000001; // Earth curvature
        
        vH = off.y;
        vWP = oP;
        
        vN = mix(vec3(0.0, 1.0, 0.0), normalize(cross(bi, tg)), wLOD);

        gl_Position = uProjectionMatrix * uModelViewMatrix * vec4(oP, 1.0);
    }
`;

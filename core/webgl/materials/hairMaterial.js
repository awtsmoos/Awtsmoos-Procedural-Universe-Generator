
// B"H
/**
 * @file hairMaterial.js
 * @brief Shader for Realistic Volumetric Hair.
 */

export const VS_SOURCE_HAIR = `
    attribute vec3 aVertexPosition; 
    attribute vec3 aInstanceOffset; 
    attribute vec3 aInstanceNormal; 
    attribute float aInstanceRandom; 

    uniform mat4 uProjectionMatrix;
    uniform mat4 uModelViewMatrix;
    uniform mat4 uModelMatrix; 
    uniform highp float uTime; 
    
    uniform float uStrandLength;
    uniform float uStrandWidth;
    uniform vec3 uCombDirection;   
    uniform float uCombStrength;   

    varying vec3 vNormal;
    varying vec3 vTangent;
    varying vec3 vWorldPos;
    varying float vHeight;

    void main(void) {
        float h = aVertexPosition.y; 
        vHeight = h;
        float taper = smoothstep(1.05, 0.3, h); 
        float individualWidth = uStrandWidth * (0.7 + aInstanceRandom * 0.6);
        float w = individualWidth * taper; 
        float l = uStrandLength * (0.7 + aInstanceRandom * 0.6);
        vec3 normal = normalize(aInstanceNormal);
        vec3 messyVec = (vec3(aInstanceRandom, fract(aInstanceRandom * 12.3), fract(aInstanceRandom * 45.6)) - 0.5) * 0.35;
        vec3 growDir = normalize(normal + messyVec);
        vec3 straightPos = growDir * h * l;
        vec3 sag = uCombDirection * (h * h * l * uCombStrength);
        vec3 curvePos = straightPos + sag;
        vec3 tangentDir = normalize(mix(growDir, uCombDirection, h * uCombStrength * 0.8));
        float windFreq = 5.0 + aInstanceRandom * 10.0;
        vec3 wind = vec3(sin(uTime * windFreq), 0.0, cos(uTime * windFreq)) * 0.02 * h * h;
        curvePos += wind;
        vec3 refUp = abs(tangentDir.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
        vec3 binormal = normalize(cross(tangentDir, refUp)); 
        vec3 tubeNormal = normalize(cross(binormal, tangentDir)); 
        vec3 localOffset = binormal * aVertexPosition.x * w + tubeNormal * aVertexPosition.z * w;
        vec3 finalLocalPos = aInstanceOffset + curvePos + localOffset;
        vec4 worldPos4 = uModelMatrix * vec4(finalLocalPos, 1.0);
        vWorldPos = worldPos4.xyz;
        gl_Position = uProjectionMatrix * uModelViewMatrix * vec4(finalLocalPos, 1.0);
        mat3 worldMat3 = mat3(uModelMatrix);
        vTangent = normalize(worldMat3 * tangentDir);
        vec3 localFaceNormal = normalize(binormal * aVertexPosition.x + tubeNormal * aVertexPosition.z);
        vNormal = normalize(worldMat3 * localFaceNormal);
    }
`;

export const FS_SOURCE_HAIR = `
    precision mediump float;
    
    varying vec3 vNormal;
    varying vec3 vTangent;
    varying vec3 vWorldPos;
    varying float vHeight;
    
    uniform vec3 uBaseColor;
    uniform vec3 uTipColor;
    
    uniform highp vec3 uLightDirection;
    uniform highp vec3 uDirectionalLightColor;
    uniform highp vec3 uAmbientLightColor;
    uniform highp vec3 uViewPos;

    void main(void) {
        vec3 N = normalize(vNormal);
        vec3 T = normalize(vTangent);
        vec3 L = normalize(uLightDirection);
        vec3 V = normalize(uViewPos - vWorldPos);
        vec3 H = normalize(L + V);

        // Hemispheric Ambient for Hair
        float hemi = N.y * 0.5 + 0.5;
        vec3 skyAmb = uAmbientLightColor * 1.6;
        vec3 groundAmb = uAmbientLightColor * 0.7;
        vec3 ambientBase = mix(groundAmb, skyAmb, hemi);

        float dotTH = dot(T, H);
        float sinTH = sqrt(max(0.0, 1.0 - dotTH * dotTH));
        float spec1 = pow(sinTH, 80.0); 
        float spec2 = pow(sinTH, 40.0); 

        float diff = max(0.0, dot(N, L));
        diff = diff * 0.7 + 0.3;

        vec3 hairColor = mix(uBaseColor, uTipColor, vHeight);
        float ao = smoothstep(0.0, 0.2, vHeight);
        
        vec3 ambient = ambientBase * hairColor * (0.6 + 0.4 * ao);
        vec3 diffuse = uDirectionalLightColor * diff * hairColor;
        vec3 specular = uDirectionalLightColor * (spec1 + spec2 * 0.5) * 0.3 * (0.6 + 0.4 * ao); 
        
        vec3 finalColor = ambient + diffuse + specular;
        gl_FragColor = vec4(finalColor, 1.0);
    }
`;

export class HairMaterial {
    program = null; gl = null;
    constructor(gl) { this.gl = gl; }
    setProgram(program) { this.program = program; }

    bind(matrices, globalVars, hairParams, cameraPos) {
        const gl = this.gl;
        gl.useProgram(this.program);
        gl.uniformMatrix4fv(gl.getUniformLocation(this.program, 'uProjectionMatrix'), false, matrices.projection);
        gl.uniformMatrix4fv(gl.getUniformLocation(this.program, 'uModelViewMatrix'), false, matrices.modelView);
        gl.uniformMatrix4fv(gl.getUniformLocation(this.program, 'uModelMatrix'), false, matrices.worldModel);
        gl.uniform1f(gl.getUniformLocation(this.program, 'uTime'), performance.now() / 1000);
        gl.uniform1f(gl.getUniformLocation(this.program, 'uStrandLength'), hairParams.length || 0.8);
        gl.uniform1f(gl.getUniformLocation(this.program, 'uStrandWidth'), hairParams.width || 0.12);
        gl.uniform3fv(gl.getUniformLocation(this.program, 'uCombDirection'), hairParams.combDir || [0, -1, 0]);
        gl.uniform1f(gl.getUniformLocation(this.program, 'uCombStrength'), hairParams.combStrength !== undefined ? hairParams.combStrength : 0.5);
        gl.uniform3fv(gl.getUniformLocation(this.program, 'uBaseColor'), hairParams.colorBase || [0.1, 0.05, 0.02]);
        gl.uniform3fv(gl.getUniformLocation(this.program, 'uTipColor'), hairParams.colorTip || [0.2, 0.15, 0.1]);
        gl.uniform3fv(gl.getUniformLocation(this.program, 'uLightDirection'), globalVars.uLightDirection || [0.5, 1, 0.5]);
        gl.uniform3fv(gl.getUniformLocation(this.program, 'uDirectionalLightColor'), globalVars.uDirectionalLightColor || [1, 1, 1]);
        gl.uniform3fv(gl.getUniformLocation(this.program, 'uAmbientLightColor'), globalVars.uAmbientLightColor || [0.2, 0.2, 0.2]);
        gl.uniform3fv(gl.getUniformLocation(this.program, 'uViewPos'), cameraPos || [0, 0, 10]);
    }
}

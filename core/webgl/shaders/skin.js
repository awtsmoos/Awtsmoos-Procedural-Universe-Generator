
// B"H
/**
 * @file skin.js
 * @brief Enhanced organic skin shaders. Tone mapped locally to ensure safety on low-precision FBOs.
 */

export const VS_SOURCE_SKIN = `
    attribute vec4 aVertexPosition;
    attribute vec3 aVertexNormal;
    attribute vec4 aVertexColor;

    uniform mat4 uProjectionMatrix;
    uniform mat4 uModelViewMatrix;
    uniform mat4 uNormalMatrix;
    uniform mat4 uModelMatrix;

    varying vec3 vNormal;
    varying vec3 vWorldPos;
    varying vec4 vColor;

    void main(void) {
        vec4 worldPos = uModelMatrix * aVertexPosition;
        vWorldPos = worldPos.xyz;
        vNormal = normalize(mat3(uNormalMatrix) * aVertexNormal);
        vColor = aVertexColor;
        gl_Position = uProjectionMatrix * uModelViewMatrix * aVertexPosition;
    }
`;

export const FS_SOURCE_SKIN = `
    precision mediump float;
    
    #include <toneMapping>

    varying vec3 vNormal;
    varying vec3 vWorldPos;
    varying vec4 vColor;

    uniform vec3 uViewPos;
    uniform vec3 uBaseColor;
    uniform highp vec3 uLightDirection; 
    uniform highp vec3 uDirectionalLightColor; 
    uniform highp vec3 uAmbientLightColor; 

    float hash(vec3 p) {
        float h = dot(p, vec3(127.1, 311.7, 74.7));
        return fract(sin(h) * 43758.5453123);
    }

    void main(void) {
        vec3 N = normalize(vNormal);
        vec3 V = normalize(uViewPos - vWorldPos);
        vec3 L = normalize(uLightDirection);

        float noise = (hash(vWorldPos * 120.0) * 0.6 + hash(vWorldPos * 300.0) * 0.4) * 0.08;
        vec3 skinBase = uBaseColor - noise;

        float diff = max(dot(N, L), 0.0);
        
        float wrap = 0.35;
        float sss = max(0.0, (dot(N, L) + wrap) * (1.0 / (1.0 + wrap)));
        vec3 sssColor = vec3(0.9, 0.15, 0.05) * pow(sss, 2.0) * 0.25;

        float hemi = N.y * 0.5 + 0.5;
        vec3 skyAmb = uAmbientLightColor * 1.5;
        vec3 groundAmb = uAmbientLightColor * 0.8;
        vec3 ambient = mix(groundAmb, skyAmb, hemi) * skinBase;

        vec3 diffuse = diff * uDirectionalLightColor * skinBase;

        vec3 H = normalize(L + V);
        float spec = pow(max(dot(N, H), 0.0), 32.0);
        vec3 specular = vec3(1.0, 0.95, 0.9) * spec * 0.15;

        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 4.0);
        vec3 rim = vec3(1.0, 0.9, 0.8) * fresnel * 0.3; 

        vec3 finalColor = ambient + diffuse + sssColor + rim + specular;
        
        float exposure = 0.9;
        vec3 tm = aces(finalColor * exposure);
        gl_FragColor = vec4(pow(tm, vec3(0.4545)), 1.0);
    }
`;

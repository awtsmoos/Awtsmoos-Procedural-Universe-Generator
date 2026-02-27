

// B"H
/**
 * @file waterMaterial.js
 * @brief A shader for flowing, undulating water.
 */

export const VS_SOURCE_WATER = `
    attribute vec3 aVertexPosition;
    attribute vec3 aVertexNormal;
    attribute vec4 aVertexColor;

    uniform mat4 uProjectionMatrix;
    uniform mat4 uModelViewMatrix;
    uniform mat4 uModelMatrix;
    uniform highp float uTime; // B"H - Ensuring consistent precision

    varying highp vec3 vWorldPos;
    varying highp vec3 vNormal;
    varying mediump vec4 vColor;

    void main(void) {
        vec3 pos = aVertexPosition;
        
        // B"H - Large Scale Wave Displacement
        // Lower frequency for massive world scale (0.02 instead of 0.2)
        float wave1 = sin(pos.x * 0.02 + uTime * 0.8);
        float wave2 = cos(pos.z * 0.03 + uTime * 0.6);
        float wave3 = sin((pos.x + pos.z) * 0.01 + uTime * 0.4);
        
        // Amplitude
        float height = (wave1 + wave2 + wave3) * 2.5; 
        pos.y += height;

        // Calc new normal approximation
        vec3 offsetNormal = normalize(vec3(-wave1*0.05, 1.0, -wave2*0.05));

        vWorldPos = (uModelMatrix * vec4(pos, 1.0)).xyz;
        vNormal = normalize(mat3(uModelMatrix) * offsetNormal);
        
        // Foam on crests
        // B"H - Corrected: scalar to vec4 addition
        vColor = aVertexColor + vec4(height * 0.05);

        gl_Position = uProjectionMatrix * uModelViewMatrix * vec4(pos, 1.0);
    }
`;

export const FS_SOURCE_WATER = `
    precision mediump float;

    varying highp vec3 vWorldPos;
    varying highp vec3 vNormal;
    varying mediump vec4 vColor;

    uniform highp vec3 uLightDirection; // B"H - Ensuring consistent precision
    uniform highp vec3 uCameraPos; // B"H - Ensuring consistent precision
    uniform highp vec3 uAmbientLightColor; // B"H - Ensuring consistent precision
    uniform highp vec3 uDirectionalLightColor; // B"H - Ensuring consistent precision
    uniform highp float uTime; // B"H - Ensuring consistent precision

    void main(void) {
        vec3 normal = normalize(vNormal);
        vec3 viewDir = normalize(uCameraPos - vWorldPos);
        vec3 lightDir = normalize(uLightDirection);
        vec3 reflectDir = reflect(-lightDir, normal);

        // Specular (Sun reflection)
        float spec = pow(max(dot(viewDir, reflectDir), 0.0), 128.0);
        vec3 specular = uDirectionalLightColor * spec * 1.5;

        // Diffuse
        float diff = max(dot(normal, lightDir), 0.0);
        vec3 diffuse = uDirectionalLightColor * diff * vColor.rgb * 0.5;

        // Ambient (Deep Ocean Blue)
        vec3 deepBlue = vec3(0.0, 0.1, 0.3);
        vec3 ambient = uAmbientLightColor * deepBlue;

        // Flow Texture (Projected Noise)
        float flowScale = 0.05;
        float flow = sin(vWorldPos.x * flowScale + uTime) * sin(vWorldPos.z * flowScale + uTime * 0.9);
        vec3 flowColor = vec3(0.0, 0.3, 0.6) * (0.8 + flow * 0.2);

        // Fresnel
        float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 4.0);
        vec3 rim = vec3(0.4, 0.7, 0.9) * fresnel;

        vec3 finalColor = ambient + diffuse + specular + rim;
        finalColor = mix(finalColor, flowColor, 0.4);

        gl_FragColor = vec4(finalColor, 0.9); 
    }
`;

export class WaterMaterial {
    program = null;
    gl = null;

    constructor(gl) {
        this.gl = gl;
    }

    setProgram(program) {
        this.program = program;
    }

    bind(projectionMatrix, modelViewMatrix, worldModelMatrix, cameraPos, lightVars) {
        const gl = this.gl;
        gl.useProgram(this.program);
        
        gl.uniformMatrix4fv(gl.getUniformLocation(this.program, 'uProjectionMatrix'), false, projectionMatrix);
        gl.uniformMatrix4fv(gl.getUniformLocation(this.program, 'uModelViewMatrix'), false, modelViewMatrix);
        gl.uniformMatrix4fv(gl.getUniformLocation(this.program, 'uModelMatrix'), false, worldModelMatrix);
        
        gl.uniform1f(gl.getUniformLocation(this.program, 'uTime'), performance.now() / 1000);
        gl.uniform3fv(gl.getUniformLocation(this.program, 'uCameraPos'), cameraPos);
        gl.uniform3fv(gl.getUniformLocation(this.program, 'uLightDirection'), lightVars.uLightDirection || [0,1,0]);
        gl.uniform3fv(gl.getUniformLocation(this.program, 'uDirectionalLightColor'), lightVars.uDirectionalLightColor || [1,1,1]);
        gl.uniform3fv(gl.getUniformLocation(this.program, 'uAmbientLightColor'), lightVars.uAmbientLightColor || [0.2,0.2,0.2]);
    }
}
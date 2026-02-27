
// B"H
import { loadShaderSource } from './shaders/utils/shaderModuleLoader.js';

function loadShader(gl, type, source) {
    const fullSource = loadShaderSource(source);
    const shader = gl.createShader(type);
    gl.shaderSource(shader, fullSource);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('B"H - Shader Error:', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
    }
    return shader;
}

export function compileShaderProgram(gl, vsSource, fsSource) {
    const vertexShader = loadShader(gl, gl.VERTEX_SHADER, vsSource);
    const fragmentShader = loadShader(gl, gl.FRAGMENT_SHADER, fsSource);
    if (!vertexShader || !fragmentShader) return null;

    const shaderProgram = gl.createProgram();
    gl.attachShader(shaderProgram, vertexShader);
    gl.attachShader(shaderProgram, fragmentShader);
    gl.linkProgram(shaderProgram);

    if (!gl.getProgramParameter(shaderProgram, gl.LINK_STATUS)) {
        console.error('B"H - Program Error:', gl.getProgramInfoLog(shaderProgram));
        return null;
    }

    const attribLocations = {
        vertexPosition: gl.getAttribLocation(shaderProgram, 'aVertexPosition'),
        vertexColor: gl.getAttribLocation(shaderProgram, 'aVertexColor'),
        vertexNormal: gl.getAttribLocation(shaderProgram, 'aVertexNormal'),
        boneIndices: gl.getAttribLocation(shaderProgram, 'aBoneIndices'),
        boneWeights: gl.getAttribLocation(shaderProgram, 'aBoneWeights'),
    };
    
    return {
        program: shaderProgram,
        attribLocations: attribLocations,
        uniformLocations: {
            projectionMatrix: gl.getUniformLocation(shaderProgram, 'uProjectionMatrix'),
            modelViewMatrix: gl.getUniformLocation(shaderProgram, 'uModelViewMatrix'),
            normalMatrix: gl.getUniformLocation(shaderProgram, 'uNormalMatrix'),
            ambientLightColor: gl.getUniformLocation(shaderProgram, 'uAmbientLightColor'),
            directionalLightColor: gl.getUniformLocation(shaderProgram, 'uDirectionalLightColor'),
            lightDirection: gl.getUniformLocation(shaderProgram, 'uLightDirection'),
        },
    };
}

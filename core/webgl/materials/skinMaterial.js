
// B"H
/**
 * @file skinMaterial.js
 * @brief Manages uniforms for the procedural skin shader.
 */

export class SkinMaterial {
    program = null; gl = null;
    constructor(gl) { this.gl = gl; }
    setProgram(program) { this.program = program; }

    bind(projectionMatrix, modelViewMatrix, worldModelMatrix, normalMatrix, cameraPos, lightVars, materialVars) {
        const gl = this.gl;
        gl.useProgram(this.program);
        gl.uniformMatrix4fv(gl.getUniformLocation(this.program, 'uProjectionMatrix'), false, projectionMatrix);
        gl.uniformMatrix4fv(gl.getUniformLocation(this.program, 'uModelViewMatrix'), false, modelViewMatrix);
        gl.uniformMatrix4fv(gl.getUniformLocation(this.program, 'uModelMatrix'), false, worldModelMatrix);
        gl.uniformMatrix4fv(gl.getUniformLocation(this.program, 'uNormalMatrix'), false, normalMatrix);
        
        gl.uniform3fv(gl.getUniformLocation(this.program, 'uViewPos'), cameraPos);
        gl.uniform3fv(gl.getUniformLocation(this.program, 'uLightDirection'), lightVars.uLightDirection || [0.5, 1.0, 0.5]);
        gl.uniform3fv(gl.getUniformLocation(this.program, 'uDirectionalLightColor'), lightVars.uDirectionalLightColor || [1,1,1]);
        gl.uniform3fv(gl.getUniformLocation(this.program, 'uAmbientLightColor'), lightVars.uAmbientLightColor || [0.1,0.1,0.1]);
        
        gl.uniform3fv(gl.getUniformLocation(this.program, 'uBaseColor'), materialVars.uBaseColor || [0.94, 0.76, 0.64]);
    }
}

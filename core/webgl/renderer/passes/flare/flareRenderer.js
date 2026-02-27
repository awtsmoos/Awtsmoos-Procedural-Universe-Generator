
// B"H
import { mat4_core } from '../../../../math/mat4/core.js';
import { compileShaderProgram } from '../../../shaderCompiler.js';
import { VS_FLARE, FS_FLARE } from './flareShaders.js';

export class FlareRenderer {
    constructor(gl) {
        this.gl = gl;
        this.program = null;
        this.buffer = null;
        this.renderer = null; 
    }

    init(renderer) {
        this.renderer = renderer;
        const gl = this.gl;
        const progInfo = compileShaderProgram(gl, VS_FLARE, FS_FLARE);
        if (progInfo) this.program = progInfo.program;

        const verts = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
        this.buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
        gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);
    }

    draw(viewMatrix, projectionMatrix, lightDir, globalVars) {
        if (!this.program || !this.renderer) return;
        const gl = this.gl;

        const viewProj = mat4_core.identity();
        mat4_core.multiply(viewProj, projectionMatrix, viewMatrix);
        
        const sunWorldPos = [lightDir[0] * 1e5, lightDir[1] * 1e5, lightDir[2] * 1e5];
        
        const m = viewProj;
        const x = sunWorldPos[0], y = sunWorldPos[1], z = sunWorldPos[2];
        let w = m[3] * x + m[7] * y + m[11] * z + m[15];
        w = w || 1.0;

        const onScreen = w > 0.0 ? 1.0 : 0.0;
        
        const screenPos = [
            ((m[0] * x + m[4] * y + m[8] * z + m[12]) / w) * 0.5 + 0.5,
            ((m[1] * x + m[5] * y + m[9] * z + m[13]) / w) * 0.5 + 0.5,
            onScreen
        ];

        gl.useProgram(this.program);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE);
        gl.disable(gl.DEPTH_TEST);

        gl.uniform3fv(gl.getUniformLocation(this.program, 'uSunScreenPos'), screenPos);
        gl.uniform3fv(gl.getUniformLocation(this.program, 'uSunDir'), lightDir);
        gl.uniform2fv(gl.getUniformLocation(this.program, 'uResolution'),[gl.canvas.width, gl.canvas.height]);
        gl.uniform1f(gl.getUniformLocation(this.program, 'uTime'), performance.now() / 1000);
        gl.uniform1f(gl.getUniformLocation(this.program, 'uSunIntensity'), globalVars.uSunIntensity ?? 1.0);

        gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
        const loc = gl.getAttribLocation(this.program, 'aVertexPosition');
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        gl.enableVertexAttribArray(loc);

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        gl.enable(gl.DEPTH_TEST);
        gl.disable(gl.BLEND);
    }
}

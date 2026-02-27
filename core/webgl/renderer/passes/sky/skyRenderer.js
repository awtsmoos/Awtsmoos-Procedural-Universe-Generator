
// B"H
/**
 * @file skyRenderer.js
 * @brief High-precision celestial assembler. Atmosphere first, then Stars.
 */
import { SkyProgram } from './skyProgram.js';
import { SkyBuffer } from './skyBuffer.js';
import { SkyMath } from './skyMath.js';
import { mat4_core } from '../../../../math/mat4/core.js';
import { CelestialSphere } from './celestialSphere.js';

export class SkyRenderer {
    constructor(gl) {
        this.gl = gl;
        this.program = null;
        this.buffer = null;
        this.stars = new CelestialSphere(gl);
    }

    init() {
        this.program = SkyProgram.init(this.gl);
        this.buffer = SkyBuffer.create(this.gl);
        this.stars.init();
    }

    draw(viewMatrix, projectionMatrix, lightDir, globalVars, cameraPos) {
        if (!this.program || !this.buffer) return;
        const gl = this.gl;

        const rotView =[...viewMatrix];
        rotView[12] = 0; rotView[13] = 0; rotView[14] = 0;
        
        const viewProj = mat4_core.identity();
        mat4_core.multiply(viewProj, projectionMatrix, rotView);

        // --- 1. ATMOSPHERE PASS ---
        // B"H - CRITICAL: Disable depth test so the sky doesn't get clipped by the void!
        gl.disable(gl.DEPTH_TEST); 
        gl.depthMask(false);
        gl.disable(gl.CULL_FACE);
        gl.disable(gl.BLEND); 

        gl.useProgram(this.program);
        const { invProj, invView } = SkyMath.getInverseMatrices(projectionMatrix, viewMatrix);
        
        gl.uniformMatrix4fv(gl.getUniformLocation(this.program, 'uInvProj'), false, invProj);
        gl.uniformMatrix4fv(gl.getUniformLocation(this.program, 'uInvView'), false, invView);
        gl.uniform3fv(gl.getUniformLocation(this.program, 'uSunDir'), lightDir);
        gl.uniform3fv(gl.getUniformLocation(this.program, 'uCameraPos'), cameraPos);
        gl.uniform3fv(gl.getUniformLocation(this.program, 'uMoonDir'), globalVars.uMoonDirection || [0,1,0]);
        gl.uniform1f(gl.getUniformLocation(this.program, 'uTime'), performance.now() / 1000);
        gl.uniform1f(gl.getUniformLocation(this.program, 'uCloudDensity'), globalVars.uCloudDensity ?? 0.2);

        SkyBuffer.bind(gl, this.buffer, this.program);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        // --- 2. CELESTIAL PASS (STARS) ---
        this.stars.draw(viewProj, lightDir[1], globalVars.uNinthSphereRot, globalVars.uEighthSphereRot);

        // --- 3. RESTORE PHYSICAL LAWS ---
        // Restore standard rendering laws so solid objects don't turn into glowing ghosts
        gl.disable(gl.BLEND); 
        gl.enable(gl.DEPTH_TEST);
        gl.depthMask(true);
        gl.enable(gl.CULL_FACE);
    }
}


// B"H
/**
 * @file shadows.js
 * @brief Manages the Shadow Map Framebuffer and Light Matrices.
 *        Fortified with a color attachment for strict mobile GPU drivers.
 */

import { mat4_core } from '../../math/mat4/core.js';
import { mat4_projections } from '../../math/mat4/projections.js';

export class ShadowSystem {
    gl;
    framebuffer = null;
    depthTexture = null;
    colorDummyTexture = null; // B"H - Required for mobile FBO completeness
    resolution = 2048; 
    lightSpaceMatrix = mat4_core.identity();
    shadowProgramInfo = null;
    isReady = false;

    constructor(gl) {
        this.gl = gl;
    }

    init(shadowProgramInfo) {
        this.shadowProgramInfo = shadowProgramInfo;
        const gl = this.gl;

        // Cleanup
        if (this.depthTexture) gl.deleteTexture(this.depthTexture);
        if (this.colorDummyTexture) gl.deleteTexture(this.colorDummyTexture);
        if (this.framebuffer) gl.deleteFramebuffer(this.framebuffer);
        this.isReady = false;

        // 1. Create Depth Texture
        this.depthTexture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, this.depthTexture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT, this.resolution, this.resolution, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_SHORT, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

        // 2. Create Dummy Color Texture (Many mobile drivers require this for COMPLETE FBO)
        this.colorDummyTexture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, this.colorDummyTexture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, this.resolution, this.resolution, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);

        // 3. Create Framebuffer
        this.framebuffer = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.framebuffer);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.depthTexture, 0);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.colorDummyTexture, 0);

        const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
        if (status !== gl.FRAMEBUFFER_COMPLETE) {
            console.error('B"H - ShadowSystem Error: Framebuffer incomplete! Status:', status);
            return;
        }

        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        this.isReady = true;
        console.log('B"H - ShadowSystem initialized with Mobile-Safe FBO.');
    }

    updateLightMatrix(lightDir) {
        const lX = lightDir[0], lY = lightDir[1], lZ = lightDir[2];
        const len = Math.sqrt(lX*lX + lY*lY + lZ*lZ) || 1;
        const nL = [lX/len, lY/len, lZ/len];

        const dist = 70.0;
        const lightPos = [nL[0] * dist, nL[1] * dist, nL[2] * dist];
        
        const lightView = mat4_core.identity();
        const up = Math.abs(nL[1]) > 0.99 ? [1, 0, 0] : [0, 1, 0];
        mat4_projections.lookAt(lightView, lightPos, [0,0,0], up);

        // Orthographic projection - Generous bounds for the hall
        const size = 60.0; 
        const lightProjection = mat4_projections.ortho(-size, size, -size, size, 1.0, 180.0);

        mat4_core.multiply(this.lightSpaceMatrix, lightProjection, lightView);
    }

    bindForWriting() {
        if (!this.isReady || !this.framebuffer) return;
        const gl = this.gl;
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.framebuffer);
        gl.viewport(0, 0, this.resolution, this.resolution);
        gl.clearColor(1, 1, 1, 1);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        
        gl.enable(gl.CULL_FACE);
        gl.cullFace(gl.FRONT); // B"H - Standard trick: render front faces for better shadow bias
        gl.enable(gl.POLYGON_OFFSET_FILL);
        gl.polygonOffset(2.5, 6.0); 
    }

    unbind() {
        if (!this.isReady) return;
        const gl = this.gl;
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.disable(gl.POLYGON_OFFSET_FILL);
        gl.cullFace(gl.BACK);
    }
}


// B"H
/**
 * @file drawHair.js
 * @brief Logic for rendering instanced hair.
 *        Now fortified against GL State Errors (1282).
 */
import { mat4_core } from '../../../math/mat4/core.js';

let errorLogged = false;

export function drawHairObject(context, obj, hairMaterialInstance) {
    const { renderer, projectionMatrix, viewMatrix, worldModelMatrix, globalShaderVars, cameraPos } = context;
    const { gl } = renderer;
    const ext = gl.extInstanced;

    if (!hairMaterialInstance || !ext) return;
    if (!obj.buffers || obj.buffers.instanceCount <= 0) return;

    gl.useProgram(hairMaterialInstance.program);

    let modelViewMatrix = mat4_core.identity();
    mat4_core.multiply(modelViewMatrix, viewMatrix, worldModelMatrix);
    
    // B"H - Pass cameraPos for view-dependent lighting
    hairMaterialInstance.bind(
        { projection: projectionMatrix, modelView: modelViewMatrix, worldModel: worldModelMatrix },
        globalShaderVars,
        obj.hairParams || {},
        cameraPos
    );
    
    const p = hairMaterialInstance.program;
    const posLoc = gl.getAttribLocation(p, 'aVertexPosition');
    const offsetLoc = gl.getAttribLocation(p, 'aInstanceOffset');
    const instNormLoc = gl.getAttribLocation(p, 'aInstanceNormal');
    const randLoc = gl.getAttribLocation(p, 'aInstanceRandom');

    // --- 1. Bind Strand Geometry (The Mesh) ---
    if (posLoc === -1) {
        if(!errorLogged) { console.error("B\"H - Hair Shader missing aVertexPosition"); errorLogged=true; }
        return;
    }
    
    gl.bindBuffer(gl.ARRAY_BUFFER, obj.buffers.position);
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 3, gl.FLOAT, false, 0, 0);
    ext.vertexAttribDivisorANGLE(posLoc, 0); // Always 0 for geometry

    // --- 2. Bind Instance Data ---
    // Helper to safely bind instanced attributes
    const bindInstanced = (loc, buffer, size) => {
        if (loc !== -1 && buffer) {
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            gl.enableVertexAttribArray(loc);
            gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
            ext.vertexAttribDivisorANGLE(loc, 1); // Advance once per instance
            return true;
        } else if (loc !== -1) {
            gl.disableVertexAttribArray(loc); // Safety: disable if no buffer
            return false;
        }
        return false;
    };

    const hasOffset = bindInstanced(offsetLoc, obj.buffers.instanceOffset, 3);
    const hasNorm   = bindInstanced(instNormLoc, obj.buffers.instanceNormal, 3);
    const hasRand   = bindInstanced(randLoc, obj.buffers.instanceRandom, 1);

    if (!hasOffset) {
        // If we can't position the strands, don't draw. This prevents 1282 on some drivers.
        if(!errorLogged) { console.warn("B\"H - Hair Drawer: Missing instance offsets."); errorLogged=true; }
        return;
    }

    // --- 3. Draw ---
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, obj.buffers.indices);
    const indexType = obj.buffers.indexType || gl.UNSIGNED_SHORT;
    
    // Check for buffer integrity before draw
    if (gl.getBufferParameter(gl.ELEMENT_ARRAY_BUFFER, gl.BUFFER_SIZE) > 0) {
        ext.drawElementsInstancedANGLE(gl.TRIANGLES, obj.indicesCount, indexType, 0, obj.buffers.instanceCount);
    }

    // --- 4. Cleanup Divisors (CRITICAL for Error 1282) ---
    // If we don't reset these, the next draw call (e.g. standard object) might use them 
    // and fail because it doesn't have instanced data bound.
    if (offsetLoc !== -1) ext.vertexAttribDivisorANGLE(offsetLoc, 0);
    if (instNormLoc !== -1) ext.vertexAttribDivisorANGLE(instNormLoc, 0);
    if (randLoc !== -1) ext.vertexAttribDivisorANGLE(randLoc, 0);
}

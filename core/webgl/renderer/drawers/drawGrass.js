
// B"H
/**
 * @file drawGrass.js
 * @brief Logic for rendering instanced grass. Now fortified against GL state corruption.
 * 
 * THE HYMN OF THE RESET DIVISOR:
 * When the grass has been drawn, and its blades have all swayed,
 * A trace of its nature in memory stayed.
 * The Divisor, forgotten, brought chaos and night,
 * And shattered the Golem, extinguishing light.
 * Now the state is restored, every attribute cleaned,
 * The void is banished, the renderer redeemed.
 */
import { mat4_core } from '../../../math/mat4/core.js';

export function drawGrassObject(context, obj, grassMaterialInstance, interactors) {
    const { renderer, projectionMatrix, viewMatrix, worldModelMatrix, globalShaderVars } = context;
    const { gl } = renderer;
    const extInstanced = gl.extInstanced;

    if (!grassMaterialInstance || !extInstanced) return;
    if (!obj.buffers || obj.buffers.instanceCount <= 0) return;

    let modelViewMatrix = mat4_core.identity();
    mat4_core.multiply(modelViewMatrix, viewMatrix, worldModelMatrix);
    
    grassMaterialInstance.bind(projectionMatrix, modelViewMatrix, globalShaderVars, interactors);
    
    const grassProg = grassMaterialInstance.program;
    const posLoc = gl.getAttribLocation(grassProg, 'aVertexPosition');
    const offsetLoc = gl.getAttribLocation(grassProg, 'aInstanceOffset');
    const scaleLoc = gl.getAttribLocation(grassProg, 'aInstanceScale');
    const rotLoc = gl.getAttribLocation(grassProg, 'aInstanceRotation');

    gl.bindBuffer(gl.ARRAY_BUFFER, obj.buffers.position);
    gl.vertexAttribPointer(posLoc, 3, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(posLoc);

    const bindInstanced = (loc, buffer, size) => {
        if (loc !== -1 && buffer) {
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            gl.enableVertexAttribArray(loc);
            gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
            extInstanced.vertexAttribDivisorANGLE(loc, 1);
            return true;
        } else if (loc !== -1) {
            gl.disableVertexAttribArray(loc); 
            if (size === 1) gl.vertexAttrib1f(loc, 1.0);
            else if (size === 3) gl.vertexAttrib3f(loc, 0,0,0);
            return false;
        }
        return false;
    };

    const hasOffsets = bindInstanced(offsetLoc, obj.buffers.instanceOffset, 3);
    bindInstanced(scaleLoc, obj.buffers.instanceScale, 1);
    bindInstanced(rotLoc, obj.buffers.instanceRotation, 1);

    if (!hasOffsets) {
        return; 
    }

    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, obj.buffers.indices);

    const indexType = obj.buffers.indexType || gl.UNSIGNED_SHORT;
    extInstanced.drawElementsInstancedANGLE(gl.TRIANGLES, obj.indicesCount, indexType, 0, obj.buffers.instanceCount);
    
    // B"H - CRITICAL TIKKUN: Reset all divisors to 0 to prevent state leaks.
    if (posLoc !== -1) extInstanced.vertexAttribDivisorANGLE(posLoc, 0);
    if (offsetLoc !== -1) extInstanced.vertexAttribDivisorANGLE(offsetLoc, 0);
    if (scaleLoc !== -1) extInstanced.vertexAttribDivisorANGLE(scaleLoc, 0);
    if (rotLoc !== -1) extInstanced.vertexAttribDivisorANGLE(rotLoc, 0);
}

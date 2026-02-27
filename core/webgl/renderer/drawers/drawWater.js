
// B"H
import { mat4_core } from '../../../math/mat4/core.js';

export function drawWaterObject(context, obj, waterMaterialInstance) {
    const { renderer, projectionMatrix, viewMatrix, worldModelMatrix, cameraPos, globalShaderVars } = context;
    const { gl } = renderer;

    if (!waterMaterialInstance) return;

    let modelViewMatrix = mat4_core.identity();
    mat4_core.multiply(modelViewMatrix, viewMatrix, worldModelMatrix);
    
    waterMaterialInstance.bind(projectionMatrix, modelViewMatrix, worldModelMatrix, cameraPos, globalShaderVars);
     
    const waterProg = waterMaterialInstance.program;
    const posLoc = gl.getAttribLocation(waterProg, 'aVertexPosition');
    gl.bindBuffer(gl.ARRAY_BUFFER, obj.buffers.position);
    gl.vertexAttribPointer(posLoc, 3, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(posLoc);

    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, obj.buffers.indices);
    
    // B"H - Respect Index Depth
    const indexType = obj.buffers.indexType || gl.UNSIGNED_SHORT;
    gl.drawElements(gl.TRIANGLES, obj.indicesCount, indexType, 0);
}

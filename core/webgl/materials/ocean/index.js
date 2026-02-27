
// B"H
/**
 * @file index.js (Ocean Material)
 * @chapter THE CONDUCTOR OF THE DEEP
 */

import { mat4_core } from '../../../math/mat4/core.js';
import { Drawer } from '../../renderer/utils/drawer.js';
import { ProjectedGrid } from './geometry/projectedGrid.js';
import { setupObjectBuffers } from '../../bufferCreator.js';

export { VS_SOURCE_OCEAN } from './oceanVertex.js';
export { FS_SOURCE_OCEAN } from './oceanFragment.js';

export class OceanMaterial {
    constructor(gl) {
        this.gl = gl;
        this.program = null;
        this.programInfo = null;
        this.drawer = new Drawer(this.gl, this.program);
        this.gridData = ProjectedGrid.create(250); 
    }

    setProgram(programInfo) {
        this.program = programInfo.program;
        this.programInfo = programInfo;
        this.drawer = new Drawer(this.gl, this.program);
    }

    draw(obj, context) {
        const { renderer, projectionMatrix, viewMatrix, cameraPos, globalShaderVars } = context;
        const gl = this.gl;

        if (!this.program) return;
        gl.useProgram(this.program);

        if (!obj.buffers || !obj.buffers.isProjectedGrid) {
            obj.buffers = setupObjectBuffers(gl, this.gridData, 'ocean_infinite_vessel');
            obj.buffers.isProjectedGrid = true;
            obj.indicesCount = this.gridData.indices.length;
        }

        const u = this.programInfo.uniformLocations;
        if (u.projectionMatrix) gl.uniformMatrix4fv(u.projectionMatrix, false, projectionMatrix);
        if (u.modelViewMatrix) gl.uniformMatrix4fv(u.modelViewMatrix, false, viewMatrix);
        
        gl.uniform1f(gl.getUniformLocation(this.program, 'uTime'), performance.now() / 1000);
        gl.uniform3fv(gl.getUniformLocation(this.program, 'uCameraPos'), cameraPos);
        gl.uniform3fv(gl.getUniformLocation(this.program, 'uViewPos'), cameraPos);
        
        const intensity = globalShaderVars.uSunIntensity !== undefined ? globalShaderVars.uSunIntensity : 0.6;
        gl.uniform1f(gl.getUniformLocation(this.program, 'uSunIntensity'), intensity);
        
        if (u.ambientLightColor) gl.uniform3fv(u.ambientLightColor, globalShaderVars.uAmbientLightColor || [0.15, 0.15, 0.2]);
        if (u.directionalLightColor) gl.uniform3fv(u.directionalLightColor, globalShaderVars.uDirectionalLightColor || [1.0, 0.95, 0.9]);
        if (u.lightDirection) gl.uniform3fv(u.lightDirection, globalShaderVars.uLightDirection || [0.5, 1.0, 0.5]);

        let obsData = [], colData = [], count = 0;
        const colliders = renderer.systemManager.physicsSystems.rigidBody.staticColliders || [];
        
        for (let i = 0; i < colliders.length && count < 10; i++) {
            const coll = colliders[i];
            if (coll.octree?.root?.bounds) {
                const b = coll.octree.root.bounds;
                const center = [(b.min[0] + b.max[0]) * 0.5, (b.min[1] + b.max[1]) * 0.5, (b.min[2] + b.max[2]) * 0.5];
                const radius = Math.max(b.max[0] - b.min[0], b.max[2] - b.min[2]) * 0.5;
                let baseColor = [0.65, 0.55, 0.45]; 
                if (coll.mesh?.shaderVars?.uBaseColor) baseColor = coll.mesh.shaderVars.uBaseColor;
                else if (coll.mesh?.parameters?.color) baseColor = coll.mesh.parameters.color;

                obsData.push(...center, radius);
                colData.push(...baseColor, 1.0);
                count++;
            }
        }
        
        while (obsData.length < 40) { obsData.push(0,0,0,0); colData.push(0,0,0,0); }
        
        gl.uniform1i(gl.getUniformLocation(this.program, 'uObstacleCount'), count);
        gl.uniform4fv(gl.getUniformLocation(this.program, 'uObstacles'), new Float32Array(obsData));
        gl.uniform4fv(gl.getUniformLocation(this.program, 'uObstacleColors'), new Float32Array(colData));

        gl.bindBuffer(gl.ARRAY_BUFFER, obj.buffers.position);
        const posLoc = gl.getAttribLocation(this.program, 'aVertexPosition');
        if (posLoc !== -1) {
            gl.vertexAttribPointer(posLoc, 3, gl.FLOAT, false, 0, 0);
            gl.enableVertexAttribArray(posLoc);
        }

        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, obj.buffers.indices);
        // B"H - CRITICAL FIX: Respect the decision of the BufferCreator.
        gl.drawElements(gl.TRIANGLES, obj.indicesCount, obj.buffers.indexType, 0);
    }
}

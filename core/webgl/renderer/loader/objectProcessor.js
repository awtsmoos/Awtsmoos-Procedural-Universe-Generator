
// B"H
import { setupObjectBuffers } from '../../bufferCreator.js';
import { Skeleton } from '../../../animation/skeleton.js';

/**
 * @file objectProcessor.js
 * @brief Processes scene objects into WebGL-ready formats.
 * 
 * THE GATEKEEPER:
 * It receives the parsed object.
 * It must NOT drop the sacred keys (wireframeIndices).
 * It passes them to the Buffer Creator to be inscribed in VRAM.
 */
export function processSceneObject(renderer, obj) {
    if (obj.buffers) {
        return obj; 
    }
    
    if (obj.skeleton) {
        obj.skeletonInstance = new Skeleton(obj.skeleton.bones);
        console.log(`B"H - ObjectProcessor: Instantiated Skeleton for '${obj.id}' with ${obj.skeleton.bones.length} bones.`);
    }

    // B"H - CRITICAL FIX: Explicitly include wireframeIndices in the transfer object
    const meshData = {
        positions: obj.positions || [],
        colors: obj.colors || [],
        normals: obj.normals || [],
        indices: obj.indices || [],
        wireframeIndices: obj.wireframeIndices || [], // <--- THE RESTORATION
        boneIndices: obj.boneIndices || null,
        boneWeights: obj.boneWeights || null,
    };

    // B"H - Auto-generate colors if missing (Invisible object fix)
    if (meshData.positions.length > 0 && meshData.colors.length === 0) {
        const vertCount = meshData.positions.length / 3;
        // console.log(`B"H - ObjectProcessor: '${obj.id}' missing colors. Generating white for ${vertCount} vertices.`);
        meshData.colors = new Float32Array(vertCount * 4).fill(1.0);
    }

    // B"H - Intense Diagnostic Log
    if (meshData.wireframeIndices.length > 0) {
        console.log(`B"H - ObjectProcessor: '${obj.id}' carrying ${meshData.wireframeIndices.length} wireframe indices to BufferCreator.`);
    } else {
        console.warn(`B"H - ObjectProcessor WARNING: '${obj.id}' has 0 wireframe indices.`);
    }

    const instanceData = (obj.instanceCount > 0) ? {
        count: obj.instanceCount,
        offsets: obj.instanceOffsets,
        scales: obj.instanceScales,
        rotations: obj.instanceRotations,
        normals: obj.instanceNormals, 
        randoms: obj.instanceRandoms  
    } : null;

    const isMetaballSurface = obj.isMetaballSurface || false;
    const isDynamic = (obj.simulation && obj.simulation.type === 'cloth') || isMetaballSurface;

    // Pass the COMPLETE meshData to setupObjectBuffers
    const buffers = setupObjectBuffers(renderer.gl, meshData, obj.id, instanceData, isDynamic);
    
    if (buffers) {
        obj.buffers = buffers;
        obj.indicesCount = meshData.indices.length;
        
        if (renderer.animationManager) {
            renderer.animationManager.registerObject(obj.id, obj.animations);
        }
        
        if (isDynamic && renderer.clothSystem && !isMetaballSurface) {
             renderer.clothSystem.addClothObject(obj, obj.simulation.config || {});
        }
    } else {
        console.error(`B"H - ObjectProcessor: Failed to create buffers for '${obj.id}'`);
    }
    
    if (obj.children && Array.isArray(obj.children)) {
        obj.children = obj.children.map(child => processSceneObject(renderer, child)).filter(Boolean); 
    }
    return obj;
}

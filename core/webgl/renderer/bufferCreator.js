
// B"H
/**
 * @file bufferCreator.js
 * @brief Allocates and populates GPU memory.
 */

function createBuffer(gl, target, data, usage) {
    const buffer = gl.createBuffer();
    if (!buffer) return null;
    gl.bindBuffer(target, buffer);
    gl.bufferData(target, data, usage);
    return buffer;
}

export function setupObjectBuffers(gl, meshData, objectId, instanceData = null, isDynamic = false) {
    const { positions, colors, normals, indices, wireframeIndices, boneIndices, boneWeights } = meshData;

    const usage = isDynamic ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW;
    const vertCount = positions.length / 3;
    
    // B"H - Support 32-bit indices for massive Ocean grids
    const use32Bit = vertCount > 65535 || isDynamic || objectId.includes('ocean'); 
    const IndexArrayType = use32Bit ? Uint32Array : Uint16Array;

    const pb = createBuffer(gl, gl.ARRAY_BUFFER, new Float32Array(positions), usage);
    
    // Colors and Normals might be procedurally generated in the shader for the Ocean
    const cb = colors && colors.length > 0 ? createBuffer(gl, gl.ARRAY_BUFFER, new Float32Array(colors), usage) : null;
    const nb = normals && normals.length > 0 ? createBuffer(gl, gl.ARRAY_BUFFER, new Float32Array(normals), usage) : null;
    const ib = createBuffer(gl, gl.ELEMENT_ARRAY_BUFFER, new IndexArrayType(indices), usage);
    
    let wb = null;
    let wireCount = 0;
    
    if (wireframeIndices && wireframeIndices.length > 0) {
        wb = createBuffer(gl, gl.ELEMENT_ARRAY_BUFFER, new IndexArrayType(wireframeIndices), gl.STATIC_DRAW);
        wireCount = wireframeIndices.length;
    }

    const result = { 
        position: pb, color: cb, normal: nb, indices: ib, 
        wireframeIndices: wb, wireframeIndicesCount: wireCount,
        isDynamic: isDynamic, indexType: use32Bit ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT
    };

    // ... (rest of instance/bone logic remains same)

    return result;
}

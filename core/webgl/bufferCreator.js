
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
    
    // B"H - Pure logic: Use 32-bit indices ONLY if absolutely necessary AND supported.
    const use32Bit = vertCount > 65535 && gl.getExtension('OES_element_index_uint');
    const IndexArrayType = use32Bit ? Uint32Array : Uint16Array;

    const pb = createBuffer(gl, gl.ARRAY_BUFFER, new Float32Array(positions), usage);
    const cb = createBuffer(gl, gl.ARRAY_BUFFER, new Float32Array(colors), usage);
    const nb = createBuffer(gl, gl.ARRAY_BUFFER, new Float32Array(normals), usage);
    const ib = createBuffer(gl, gl.ELEMENT_ARRAY_BUFFER, new IndexArrayType(indices), usage);
    
    let wb = null;
    let wireCount = 0;
    
    if (wireframeIndices && wireframeIndices.length > 0) {
        // Wireframe indices use the same data type for consistency
        wb = createBuffer(gl, gl.ELEMENT_ARRAY_BUFFER, new IndexArrayType(wireframeIndices), gl.STATIC_DRAW);
        wireCount = wireframeIndices.length;
    } else {
        console.warn(`B"H - BufferCreator WARNING: '${objectId}' has NO wireframe indices.`);
    }

    if (!pb || !cb || !nb || !ib) return null;

    const result = { 
        position: pb, color: cb, normal: nb, indices: ib, 
        wireframeIndices: wb, wireframeIndicesCount: wireCount,
        isDynamic: isDynamic, indexType: use32Bit ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT
    };

    if (boneIndices && boneWeights) {
        result.boneIndices = createBuffer(gl, gl.ARRAY_BUFFER, new Float32Array(boneIndices), usage);
        result.boneWeights = createBuffer(gl, gl.ARRAY_BUFFER, new Float32Array(boneWeights), usage);
    }

    if (instanceData) {
        if (instanceData.offsets) result.instanceOffset = createBuffer(gl, gl.ARRAY_BUFFER, instanceData.offsets, gl.STATIC_DRAW);
        if (instanceData.scales) result.instanceScale = createBuffer(gl, gl.ARRAY_BUFFER, instanceData.scales, gl.STATIC_DRAW);
        if (instanceData.rotations) result.instanceRotation = createBuffer(gl, gl.ARRAY_BUFFER, instanceData.rotations, gl.STATIC_DRAW);
        if (instanceData.normals) result.instanceNormal = createBuffer(gl, gl.ARRAY_BUFFER, instanceData.normals, gl.STATIC_DRAW);
        if (instanceData.randoms) result.instanceRandom = createBuffer(gl, gl.ARRAY_BUFFER, instanceData.randoms, gl.STATIC_DRAW);
        result.instanceCount = instanceData.count;
    }

    return result;
}

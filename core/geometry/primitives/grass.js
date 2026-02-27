// B"H
export function createGrassFieldMesh(params) {
    const count = params.count || 1000;
    const width = params.width || 20;
    const bladeW = params.bladeWidth || 0.1;
    const bladeH = params.bladeHeight || 1.0;
    
    // B"H - Support multiple exclusion zones
    // params.exclusions = [ { minX, maxX, minZ, maxZ }, ... ]
    let exclusions = params.exclusions || [];
    if (params.exclusion) exclusions.push(params.exclusion); // Backwards compatibility

    const hw = bladeW / 2;
    const positions = [ -hw, 0, 0, hw, 0, 0, 0, bladeH, 0 ];
    const indices = [0, 1, 2];
    const normals = [ 0, 0, 1, 0, 0, 1, 0, 0, 1 ];
    const colors = [ 0,1,0,1, 0,1,0,1, 0,1,0,1 ];

    const instanceOffsets = [];
    const instanceScales = [];
    const instanceRotations = [];
    
    let generated = 0;
    let attempts = 0;
    
    while (generated < count && attempts < count * 2) {
        attempts++;
        const x = (Math.random() - 0.5) * width;
        const z = (Math.random() - 0.5) * width;
        
        // Check exclusions
        let excluded = false;
        for (const ex of exclusions) {
            if (x >= ex.minX && x <= ex.maxX && z >= ex.minZ && z <= ex.maxZ) {
                excluded = true;
                break;
            }
        }
        
        if (excluded) continue;
        
        const y = 0; 
        
        instanceOffsets.push(x, y, z);
        instanceScales.push(0.8 + Math.random() * 0.7);
        instanceRotations.push(Math.random() * Math.PI * 2);
        generated++;
    }

    return {
        positions,
        indices,
        normals,
        colors,
        instanceOffsets: new Float32Array(instanceOffsets),
        instanceScales: new Float32Array(instanceScales),
        instanceRotations: new Float32Array(instanceRotations),
        instanceCount: generated,
        drawMode: 'TRIANGLES'
    };
}
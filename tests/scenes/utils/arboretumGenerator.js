// B"H
import { TreeGenerator } from '../../../core/geometry/generators/tree/treeGenerator.js';
import { TREE_PRESETS } from '../../../core/geometry/generators/tree/presets/index.js';

/**
 * Creates a grass field definition.
 */
function createGrass(id, count, width, colorBottom, colorTop) {
    return {
        id: id,
        primitive: 'grass',
        parameters: { 
            count: count || 10000, 
            width: width || 50, 
            bladeWidth: 0.12,
            bladeHeight: 1.2,
            colorBottom: colorBottom || [0.1, 0.3, 0.1],
            colorTop: colorTop || [0.4, 0.8, 0.2]
        },
        keyframes: [{ time: 0, position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] }]
    };
}

/**
 * Generates the arboretum objects.
 */
export function generateArboretumObjects() {
    console.log("B\"H - Arboretum Generator: Pre-generating objects...");
    
    const objects = [];
    const presetKeys = Object.keys(TREE_PRESETS);
    const gridWidth = 5;
    const spacingX = 25;
    const spacingZ = 25;
    
    for (let i = 0; i < 10; i++) {
        const presetName = presetKeys[i % presetKeys.length];
        const basePreset = TREE_PRESETS[presetName];
        
        const config = JSON.parse(JSON.stringify(basePreset));
        if (i >= 5) {
            config.seed += (i * 937); 
            config.name = `${config.name} (Variant)`;
        }

        const generator = new TreeGenerator(config);
        const data = generator.generate();
        
        const row = Math.floor(i / gridWidth);
        const col = i % gridWidth;
        const x = (col - (gridWidth - 1) / 2) * spacingX;
        const z = (row - 0.5) * spacingZ;

        // B"H - Sanitizing ID without regex
        const idBase = presetName.split(' ').join('');

        // Bark Mesh
        const barkMesh = {
            id: `tree_${i}_${idBase}_bark`,
            primitive: 'none', 
            positions: new Float32Array(data.branches.verts),
            normals: new Float32Array(data.branches.normals),
            indices: new Uint16Array(data.branches.indices),
            colors: new Float32Array((data.branches.verts.length / 3) * 4),
            shaderVars: { uTexture: config.bark.type, uTextureScale: 1.0, uUseTriplanar: 1.0, uAmbientLightColor: [0.6, 0.6, 0.6] },
            keyframes: [{ time: 0, position: [x, 0, z] }]
        };
        for(let k=0; k<data.branches.uvs.length; k+=2) {
            barkMesh.colors[k*2] = data.branches.uvs[k]; barkMesh.colors[k*2+1] = data.branches.uvs[k+1];
            barkMesh.colors[k*2+2] = 0.0; barkMesh.colors[k*2+3] = 1.0;
        }
        objects.push(barkMesh);
        
        // Leaf Mesh
        if (data.leaves.verts.length > 0) {
            const leafMesh = {
                id: `tree_${i}_${idBase}_leaves`,
                primitive: 'none',
                positions: new Float32Array(data.leaves.verts),
                normals: new Float32Array(data.leaves.normals),
                indices: new Uint16Array(data.leaves.indices),
                colors: new Float32Array(data.leaves.colors), 
                shaderVars: { uMaterialType: 'leaf', uTexture: config.leaves.type, uTextureScale: 1.0, uAlphaTest: 0.35, uDoubleSided: 1.0, uWindEnabled: 1.0 },
                doubleSided: true,
                keyframes: [{ time: 0, position: [x, 0, z] }]
            };
            const leafCount = data.leaves.verts.length / 3;
            for(let k=0; k<leafCount; k++) {
                leafMesh.colors[k*4] = data.leaves.uvs[k*2]; leafMesh.colors[k*4+1] = data.leaves.uvs[k*2+1];
                leafMesh.colors[k*4+2] = 1.0; leafMesh.colors[k*4+3] = 1.0;
            }
            objects.push(leafMesh);
        }
    }
    
    objects.push(createGrass('lush_meadow', 250000, 200, [0.1, 0.25, 0.05], [0.4, 0.8, 0.2]));
    objects.push({
        id: 'ground', primitive: 'plane', parameters: { size: 300, color: [0.55, 0.48, 0.42, 1.0] },
        shaderVars: { uTexture: 'dirt', uTextureScale: 40.0, uUseTriplanar: 1.0 }, 
        keyframes: [{ time: 0, position: [0, -0.05, 0] }]
    });

    return objects;
}

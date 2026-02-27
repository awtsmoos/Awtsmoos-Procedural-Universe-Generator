
// B"H
import { generateProceduralGeometry } from '../../geometry/geometryGenerator.js';
import { CSG } from '../../geometry/csg/index.js';
import { meshToRenderData } from '../../geometry/utils/meshData.js';
import { computeSmoothNormalsModifier } from '../../geometry/utils/index.js';

/**
 * @file houseGenerator.js
 * @brief Manifests a dwelling place.
 */

export function createCSGHouse(id, position) {
    const wallThickness = 1.0;
    const houseSize = [20, 12, 20]; // Big enough to be seen!
    
    // 1. Outer Shell
    const shellData = generateProceduralGeometry('cube', { size: 1.0 });
    scaleMesh(shellData, houseSize);
    // Sit on ground: Y = height/2
    translateMesh(shellData, [0, houseSize[1]/2, 0]); 

    // 2. Inner Void
    const innerSize = [
        houseSize[0] - wallThickness*2,
        houseSize[1] - wallThickness, 
        houseSize[2] - wallThickness*2
    ];
    const voidData = generateProceduralGeometry('cube', { size: 1.0 });
    scaleMesh(voidData, innerSize);
    // Lift floor
    translateMesh(voidData, [0, (houseSize[1]/2) + wallThickness, 0]);

    // 3. Door
    const doorDims = [5, 8, 4]; // Big open door
    const doorData = generateProceduralGeometry('cube', { size: 1.0 });
    scaleMesh(doorData, doorDims);
    // Position at front center Z
    translateMesh(doorData, [0, doorDims[1]/2, houseSize[2]/2]);

    // 4. CSG
    const shellCSG = CSG.fromMesh(shellData);
    const voidCSG = CSG.fromMesh(voidData);
    const doorCSG = CSG.fromMesh(doorData);

    let result = shellCSG.subtract(voidCSG).subtract(doorCSG).toMesh();
    result = computeSmoothNormalsModifier(result); 
    
    const vertCount = result.positions.length / 3;
    result.colors = new Float32Array(vertCount * 4).fill(1.0);

    return {
        id: id,
        primitive: 'none',
        ...meshToRenderData(result),
        shaderVars: { 
            uMaterialType: 'reflective',
            uBaseColor: [0.9, 0.4, 0.3], // Distinct Red Clay
            uRoughness: 0.9,
            uMetallic: 0.0
        },
        simulation: { type: 'static_collider' },
        keyframes: [{ time: 0, position: position }]
    };
}

function scaleMesh(mesh, s) {
    if(mesh.faces) {
        mesh.faces.forEach(f => f.vertices.forEach(v => {
            v.pos[0] *= s[0]; v.pos[1] *= s[1]; v.pos[2] *= s[2];
        }));
    }
}

function translateMesh(mesh, t) {
    if(mesh.faces) {
        mesh.faces.forEach(f => f.vertices.forEach(v => {
            v.pos[0] += t[0]; v.pos[1] += t[1]; v.pos[2] += t[2];
        }));
    }
}


// B"H
/** 
 * @file geometryGenerator.js 
 * @brief Manifests absolute primitives and routes them through the divine macro system.
 */
import {
    createCubeMesh,
    createPlaneMesh,
    createGridMesh,
    createSphereMesh,
    createCylinderMesh,
    createTorusMesh,
    createIcosphereMesh,
    createTubeMesh,
    createExtrudedShapeMesh,
    createGrassFieldMesh,
    createUvSphereMesh
} from './primitives.js';

import { applySingleModifier } from './modifiers/router.js';
import { computeFlatNormalsModifier } from './modifiers/flatNormals.js';
import { meshToRenderData } from './utils/meshData.js';

function processModifiers(mesh, modifiers, objectData) {
    if (!modifiers || !Array.isArray(modifiers)) return mesh;
    let currentMesh = mesh;
    for (const mod of modifiers) {
        if (mod.type === 'loop' || mod.type === 'macro') {
            const iters = mod.iterations || mod.count || 1;
            const subMods = mod.modifiers || [];
            for (let i = 0; i < iters; i++) {
                currentMesh = processModifiers(currentMesh, subMods, objectData);
            }
        } else {
            currentMesh = applySingleModifier(currentMesh, mod, objectData);
        }
    }
    return currentMesh;
}

export function generateProceduralGeometry(primitive, params, modifiers, objectData) {
    if (primitive === 'none') return { faces: [] };
    if (primitive === 'grid') return createGridMesh(params);
    if (primitive === 'grass') return createGrassFieldMesh(params);

    let mesh;
    if (primitive === 'cube') mesh = createCubeMesh(params);
    else if (primitive === 'plane') mesh = createPlaneMesh(params);
    else if (primitive === 'sphere') mesh = createSphereMesh(params);
    else if (primitive === 'cylinder') mesh = createCylinderMesh(params);
    else if (primitive === 'torus') mesh = createTorusMesh(params);
    else if (primitive === 'icosphere') mesh = createIcosphereMesh(params);
    else if (primitive === 'uvSphere') mesh = createUvSphereMesh(params);
    else if (primitive === 'tube') mesh = createTubeMesh(params);
    else if (primitive === 'extrudedShape') mesh = createExtrudedShapeMesh(params);
    else mesh = createCubeMesh(params);

    mesh = processModifiers(mesh, modifiers, objectData);
    
    // B"H - Apply the decree of strict form (Flat Shading) if loving-kindness (Smooth Shading) was not explicitly invoked.
    if (mesh.faces && !mesh.hasSmoothNormals) {
        mesh = computeFlatNormalsModifier(mesh);
    }
    
    return meshToRenderData(mesh);
}

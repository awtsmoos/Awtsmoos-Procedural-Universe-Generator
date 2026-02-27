// B"H
import { generateProceduralGeometry } from '../../../core/geometry/geometryGenerator.js';
import { CSG } from '../../../core/geometry/csg/index.js';
import { computeSmoothNormalsModifier } from '../../../core/geometry/modifiers/computeNormals.js';

/**
 * @file oilLamp.js
 * @brief This module contains the blueprint for the 'Oil Lamp', a bowl-like vessel
 *        for the top of the Menorah, created through CSG.
 */

/**
 * B"H - Generates the complete scene object data for an Oil Lamp.
 * @returns {object} A scene object definition.
 */
export function createOilLamp() {
    const goldMaterial = { uMaterialType: 'reflective', uBaseColor: [0.83, 0.68, 0.21], uMetallic: 1.0, uRoughness: 0.1 };
    const thickness = 0.05;
    const radius = 0.5;

    // 1. A hollow sphere is our base
    const outerSphere = generateProceduralGeometry('icosphere', { radius: radius, subdivisions: 2, smooth: true });
    const innerSphere = generateProceduralGeometry('icosphere', { radius: radius - thickness, subdivisions: 2, smooth: true });
    
    const hollowSphereCSG = CSG.fromMesh(outerSphere).subtract(CSG.fromMesh(innerSphere));

    // 2. A large box to cut the top off
    const cutterBox = generateProceduralGeometry('cube', { size: 4.0 }, [
        { type: 'translateMesh', translation: [0, 1.8, 0] } // Positioned to cut above y=-0.2
    ]);
    const cutterCSG = CSG.fromMesh(cutterBox);
    
    // 3. Final CSG operation
    let finalMesh = hollowSphereCSG.subtract(cutterCSG).toMesh();

    finalMesh = computeSmoothNormalsModifier(finalMesh);

    const vertCount = finalMesh.positions.length / 3;
    finalMesh.colors = new Float32Array(vertCount * 4).fill(1.0);

    return {
        id: 'oil_lamp_component',
        primitive: 'none',
        ...finalMesh,
        shaderVars: goldMaterial,
    };
}
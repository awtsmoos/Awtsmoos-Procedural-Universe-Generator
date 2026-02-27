// B"H
import { generateProceduralGeometry } from '../../../core/geometry/geometryGenerator.js';
import { CSG } from '../../../core/geometry/csg/index.js';
import { computeSmoothNormalsModifier } from '../../../core/geometry/modifiers/computeNormals.js';

/**
 * @file gavia.js
 * @brief This module contains the blueprint for the 'Gavia', the simple tapered cup
 *        of the Menorah, manifested through the sacred art of Constructive Solid Geometry.
 */

/**
 * B"H - Generates the complete scene object data for a Gavia (tapered cup).
 * @returns {object} A scene object definition.
 */
export function createGavia() {
    const thickness = 0.04; // Halved
    const goldMaterial = { uMaterialType: 'reflective', uBaseColor: [0.83, 0.68, 0.21], uMetallic: 1.0, uRoughness: 0.1 };
    
    const outerShellData = generateProceduralGeometry(
        'cylinder',
        { radiusTop: 0.5, radiusBottom: 0.3, height: 0.75, radialSegments: 24, smooth: true } // Halved/Adjusted
    );
    
    const innerCutterData = generateProceduralGeometry(
        'cylinder',
        { radiusTop: 0.5 - thickness, radiusBottom: 0.3 - thickness, height: 0.8, radialSegments: 24, smooth: true }, // Halved/Adjusted
        [ { type: 'translateMesh', translation: [0, thickness, 0] } ]
    );

    const outerCSG = CSG.fromMesh(outerShellData);
    const innerCSG = CSG.fromMesh(innerCutterData);
    let finalMesh = outerCSG.subtract(innerCSG).toMesh();
    
    finalMesh = computeSmoothNormalsModifier(finalMesh);
    
    const vertCount = finalMesh.positions.length / 3;
    finalMesh.colors = new Float32Array(vertCount * 4).fill(1.0);

    return {
        id: 'gavia_component',
        primitive: 'none',
        ...finalMesh,
        shaderVars: goldMaterial,
    };
}
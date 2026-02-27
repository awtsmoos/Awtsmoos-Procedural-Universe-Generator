// B"H
import { generateProceduralGeometry } from '../../../core/geometry/geometryGenerator.js';
import { CSG } from '../../../core/geometry/csg/index.js';
import { computeSmoothNormalsModifier } from '../../../core/geometry/modifiers/computeNormals.js';

/**
 * @file kaftor.js
 * @brief This module contains the blueprint for the 'Kaftor', the sculpted flower-cup
 *        of the Menorah, manifested through the sacred art of Constructive Solid Geometry.
 */

/**
 * B"H - Generates the complete scene object data for a Kaftor (flower-cup).
 * @returns {object} A scene object definition.
 */
export function createKaftor() {
    const thickness = 0.04; // Halved
    const goldMaterial = { uMaterialType: 'reflective', uBaseColor: [0.83, 0.68, 0.21], uMetallic: 1.0, uRoughness: 0.1 };

    const sculptModifiers = [
        { type: 'sculpt', params: { center: [0.55, 0.3, 0], radius: 0.45, amount: [0.15, -0.1, 0], falloff: 'smooth' } },
        { type: 'sculpt', params: { center: [-0.55, 0.3, 0], radius: 0.45, amount: [-0.15, -0.1, 0], falloff: 'smooth' } },
        { type: 'sculpt', params: { center: [0, 0.3, 0.55], radius: 0.45, amount: [0, -0.1, 0.15], falloff: 'smooth' } },
        { type: 'sculpt', params: { center: [0, 0.3, -0.55], radius: 0.45, amount: [0, -0.1, -0.15], falloff: 'smooth' } },
    ];
    
    const outerShellData = generateProceduralGeometry(
        'cylinder',
        { radiusTop: 0.5, radiusBottom: 0.3, height: 0.6, radialSegments: 24, smooth: true },
        [{ type: 'subdivide', levels: 1 }, ...sculptModifiers]
    );
    
    const innerCutterData = generateProceduralGeometry(
        'cylinder',
        { radiusTop: 0.5 - thickness, radiusBottom: 0.3 - thickness, height: 0.65, radialSegments: 24, smooth: true },
        [
            { type: 'translateMesh', translation: [0, thickness, 0] },
            { type: 'subdivide', levels: 1 },
            ...sculptModifiers
        ]
    );

    const outerCSG = CSG.fromMesh(outerShellData);
    const innerCSG = CSG.fromMesh(innerCutterData);
    let finalCupMesh = outerCSG.subtract(innerCSG).toMesh();
    
    finalCupMesh = computeSmoothNormalsModifier(finalCupMesh);
    
    const vertCount = finalCupMesh.positions.length / 3;
    finalCupMesh.colors = new Float32Array(vertCount * 4).fill(1.0);

    return {
        id: 'kaftor_component',
        primitive: 'none',
        ...finalCupMesh,
        shaderVars: goldMaterial,
    };
}
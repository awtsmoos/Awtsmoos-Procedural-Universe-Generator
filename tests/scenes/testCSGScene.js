
// B"H
import { generateSpinTrack } from '../../core/animation/keyframeUtils.js';
import { createCubeMesh } from '../../core/geometry/primitives/cube.js';
import { createIcosphereMesh } from '../../core/geometry/primitives/icosphere.js';
import { createCylinderMesh } from '../../core/geometry/primitives/cylinder.js';
import { CSG } from '../../core/geometry/csg/index.js';
import { meshToRenderData } from '../../core/geometry/utils/meshData.js';

/**
 * @file testCSGScene.js
 * @brief Demonstrates efficient mesh duplication and stable CSG logic.
 *        Includes a corner-cut cube (Subtract), half-spheres (Subtract), 
 *        and welded pipes (Union).
 */

/**
 * B"H - Applies a solid color to a render-ready mesh data object.
 * Returns a new object to ensure data isolation.
 */
function colorize(meshData, color) {
    const vertCount = meshData.positions.length / 3;
    const colors = new Float32Array(vertCount * 4);
    for (let i = 0; i < vertCount; i++) {
        colors[i * 4] = color[0];
        colors[i * 4 + 1] = color[1];
        colors[i * 4 + 2] = color[2];
        colors[i * 4 + 3] = color[3];
    }
    return { ...meshData, colors };
}

/**
 * B"H - Generates the geometric soul of the corner-cut cube.
 */
function getBoxCutCubeMesh() {
    const boxA = meshToRenderData(createCubeMesh({ size: 4.0 }));
    const boxB = meshToRenderData(createCubeMesh({ size: 2.5 }));
    // Offset the carving cube manually
    for (let i = 0; i < boxB.positions.length; i += 3) {
        boxB.positions[i] += 1.8;
        boxB.positions[i + 1] += 1.8;
        boxB.positions[i + 2] += 1.8;
    }
    const csgA = CSG.fromMesh(boxA);
    const csgB = CSG.fromMesh(boxB);
    return csgA.subtract(csgB).toMesh();
}

/**
 * B"H - Generates the geometric soul of the half-icosphere.
 */
function getHalfSphereMesh() {
    const sphereA = meshToRenderData(createIcosphereMesh({ radius: 2.5, subdivisions: 2, smooth: true }));
    const boxB = meshToRenderData(createCubeMesh({ size: 6.0 }));
    // Move cube to bisect sphere along X
    for (let i = 0; i < boxB.positions.length; i += 3) {
        boxB.positions[i] += 3.0; 
    }
    const csgA = CSG.fromMesh(sphereA);
    const csgB = CSG.fromMesh(boxB);
    return csgA.subtract(csgB).toMesh();
}

/**
 * B"H - Generates a unified structure from two intersecting cylinders.
 *        Demonstrates internal geometry cleanup via Union.
 */
function getWeldedPipesMesh() {
    // 1. Vertical Pipe
    const pipeVertical = meshToRenderData(createCylinderMesh({ 
        radiusTop: 1.2, radiusBottom: 1.2, height: 6.0, radialSegments: 16, smooth: true 
    }));
    
    // 2. Horizontal Pipe (Base mesh, then rotated)
    const pipeHorizontal = meshToRenderData(createCylinderMesh({ 
        radiusTop: 1.0, radiusBottom: 1.0, height: 6.0, radialSegments: 16, smooth: true
    }));
    
    // Rotate horizontal pipe 90 deg on Z to align with X axis
    // Transformation: x' = -y, y' = x
    for(let i=0; i<pipeHorizontal.positions.length; i+=3) {
        const x = pipeHorizontal.positions[i];
        const y = pipeHorizontal.positions[i+1];
        pipeHorizontal.positions[i] = -y;
        pipeHorizontal.positions[i+1] = x;
        
        const nx = pipeHorizontal.normals[i];
        const ny = pipeHorizontal.normals[i+1];
        pipeHorizontal.normals[i] = -ny;
        pipeHorizontal.normals[i+1] = nx;
    }

    const csgA = CSG.fromMesh(pipeVertical);
    const csgB = CSG.fromMesh(pipeHorizontal);
    
    // The Union: A + B (removing inside parts)
    return csgA.union(csgB).toMesh();
}

export const SCENE_DATA = {
    tracks: { 
        "slowSpin": generateSpinTrack(15, 'y'),
        "reverseSpin": generateSpinTrack(12, 'y'),
        "tumble": {
            keyframes: [
                { time: 0, rotation: [0, 0, 0] },
                { time: 5, rotation: [Math.PI, Math.PI, 0] },
                { time: 10, rotation: [Math.PI*2, Math.PI*2, 0] }
            ]
        }
    },
    camera: { initialPosition: [0, 20, 45], target: [0, 0, 0] },
    globalShaderVars: {
        uAmbientLightColor: [0.3, 0.3, 0.35],
        uDirectionalLightColor: [1.0, 1.0, 0.9],
        uLightDirection: [0.5, 1.0, 0.5]
    },
    objects: function() {
        // 1. Calculate base meshes once for efficiency
        const boxCutMesh = getBoxCutCubeMesh();
        const halfSphereMesh = getHalfSphereMesh();
        const weldedPipesMesh = getWeldedPipesMesh();

        return [
            // A. The original corner-cut cube (Far Left)
            {
                id: 'corner_cut_cube',
                ...colorize(boxCutMesh, [1.0, 0.6, 0.0, 1.0]), // Gold
                keyframes: [{ time: 0, position: [-12, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] }],
                animations: [{ track: "slowSpin", speed: 1.0 }]
            },
            
            // B. The first half-icosphere (Mid Left)
            {
                id: 'half_sphere_alpha',
                ...colorize(halfSphereMesh, [0.0, 0.8, 0.5, 1.0]), // Emerald
                keyframes: [{ time: 0, position: [-4, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] }],
                animations: [{ track: "reverseSpin", speed: 1.0 }]
            },

            // C. The second half-icosphere (Mid Right - Duplicated)
            {
                id: 'half_sphere_beta',
                ...colorize(halfSphereMesh, [0.6, 0.3, 1.0, 1.0]), // Amethyst
                keyframes: [{ time: 0, position: [4, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] }],
                animations: [{ track: "slowSpin", speed: 1.2 }] 
            },

            // D. The Welded Pipes (Far Right - Union)
            {
                id: 'welded_pipes',
                ...colorize(weldedPipesMesh, [0.2, 0.6, 1.0, 1.0]), // Industrial Blue
                keyframes: [{ time: 0, position: [12, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] }],
                animations: [{ track: "tumble", speed: 0.8 }] 
            },

            // E. The grounding foundation
            {
                id: 'csg_ground', 
                primitive: 'grid', 
                parameters: { size: 80, divisions: 40, color: [0.4, 0.4, 0.4, 1.0] },
                keyframes: [{ time: 0, position: [0, -3.0, 0], rotation: [0,0,0], scale: [1,1,1] }]
            }
        ];
    }
};

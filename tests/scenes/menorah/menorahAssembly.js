// B"H
import { createSphere } from './sphere.js';
import { createKaftor } from './kaftor.js';
import { createGavia } from './gavia.js';
import { createOilLamp } from './oilLamp.js';
import { generateProceduralGeometry } from '../../../core/geometry/geometryGenerator.js';
import { mat4_core } from '../../../core/math/mat4/core.js';
import { mat4_transformations } from '../../../core/math/mat4/transformations.js';
import { computeSmoothNormalsModifier } from '../../../core/geometry/utils/index.js';

/**
 * @file menorahAssembly.js
 * @brief This holy scroll contains the divine instructions for manifesting the Menorah,
 *        not as a collection of parts, but as a single, unified vessel, its many
 *        forms merged into one geometric soul.
 */

/**
 * B"H - Traverses a scene graph hierarchy, calculating world matrices and collecting
 * all renderable geometry into a flat list for merging.
 * @param {object} object - The current scene object node.
 * @param {Array} parentMatrix - The world matrix of the parent object.
 * @param {Array} collection - The array to push results into.
 */
function flattenHierarchy(object, parentMatrix, collection) {
    let localMatrix = mat4_core.identity();
    if (object.keyframes && object.keyframes[0]) {
        const kf = object.keyframes[0];
        if(kf.position) mat4_transformations.translate(localMatrix, kf.position);
        if(kf.rotation) {
            mat4_transformations.rotateX(localMatrix, kf.rotation[0]);
            mat4_transformations.rotateY(localMatrix, kf.rotation[1]);
            mat4_transformations.rotateZ(localMatrix, kf.rotation[2]);
        }
        if(kf.scale) mat4_transformations.scale(localMatrix, kf.scale);
    }
    
    const worldMatrix = mat4_core.identity();
    mat4_core.multiply(worldMatrix, parentMatrix, localMatrix);

    let geometry = null;
    if (object.primitive && object.primitive !== 'none') {
        geometry = generateProceduralGeometry(object.primitive, object.parameters || {}, object.modifiers || []);
    } else if (object.positions) {
        geometry = {
            positions: object.positions, normals: object.normals, 
            indices: object.indices, colors: object.colors
        };
    }

    if (geometry) {
        collection.push({ geometry, matrix: worldMatrix, shaderVars: object.shaderVars });
    }

    if (object.children) {
        object.children.forEach(child => flattenHierarchy(child, worldMatrix, collection));
    }
}


/**
 * B"H - The sacred act of unification. Takes many geometries and merges them into one.
 * @param {Array} parts - An array of { geometry, matrix, shaderVars } objects.
 * @returns {object} A single, unified geometry object.
 */
function mergeGeometries(parts, finalMaterial) {
    const final = { positions: [], normals: [], colors: [], indices: [] };
    let vertexOffset = 0;

    for (const part of parts) {
        const { geometry, matrix } = part;
        if (!geometry || !geometry.positions || !geometry.indices) continue;

        const normalMatrix = mat4_core.identity();
        const invMat = mat4_core.inverse(mat4_core.identity(), matrix);
        if (invMat) mat4_core.transpose(normalMatrix, invMat);

        const pos = geometry.positions;
        const norm = geometry.normals;
        const col = geometry.colors || [];

        // Transform and add vertices
        for (let i = 0; i < pos.length; i += 3) {
            const pIn = [pos[i], pos[i+1], pos[i+2]];
            const pOut = mat4_core.transformPoint([], pIn, matrix);
            final.positions.push(...pOut);

            const nIn = [norm[i], norm[i+1], norm[i+2]];
            const nOut = mat4_core.transformPoint([], nIn, normalMatrix); // Normals transform w/ inv transpose
            final.normals.push(...nOut);

            final.colors.push(col[ (i/3)*4 ] || 1.0, col[ (i/3)*4 + 1] || 1.0, col[ (i/3)*4 + 2] || 1.0, col[ (i/3)*4 + 3] || 1.0);
        }

        // Add and offset indices
        for (let i = 0; i < geometry.indices.length; i++) {
            final.indices.push(geometry.indices[i] + vertexOffset);
        }
        
        vertexOffset += pos.length / 3;
    }

    // B"H - We do not smooth the final normals, to preserve the distinct forms of the components.
    // const mergedMesh = computeSmoothNormalsModifier(final);

    return {
        id: 'menorah_merged_assembly',
        primitive: 'none',
        ...final,
        shaderVars: finalMaterial
    };
}


/**
 * B"H - Assembles the complete Menorah, returning a single, unified mesh.
 * @returns {object} A scene object containing the merged Menorah geometry.
 */
export function createMenorahAssembly() {
    const goldMaterial = { uMaterialType: 'reflective', uBaseColor: [0.83, 0.68, 0.21], uMetallic: 1.0, uRoughness: 0.1 };
    const TEFACH = 1.0;
    
    const branchRadius = TEFACH / 4;
    const angle = Math.PI / 4;
    const cos45 = Math.cos(angle);

    const createBranchPair = (yPos, idPrefix) => {
        const verticalHeight = (18 * TEFACH) - yPos;
        const totalLength = verticalHeight / cos45;
        const cylinderHeight = totalLength;

        const branchCylinder = {
            primitive: 'cylinder',
            parameters: { radiusTop: branchRadius, radiusBottom: branchRadius, height: cylinderHeight, radialSegments: 16, smooth: true },
            shaderVars: goldMaterial,
            keyframes: [{ time: 0, position: [0, cylinderHeight / 2, 0] }]
        };
        
        const cupYOffset = 0.15; // The divine elevation

        const kaftor = { ...createKaftor(), id: `${idPrefix}_kaftor`, keyframes: [{ time: 0, position: [0, cylinderHeight - 0.3, 0] }] };
        const sphere = createSphere({ id: `${idPrefix}_sphere`, radius: TEFACH / 2, position: [0, cylinderHeight - 1.1, 0] });
        const gvia1 = { ...createGavia(), id: `${idPrefix}_gvia1`, keyframes: [{ time: 0, position: [0, cylinderHeight - 1.975 + cupYOffset, 0], rotation: [0, 0, Math.PI] }] };
        const gvia2 = { ...createGavia(), id: `${idPrefix}_gvia2`, keyframes: [{ time: 0, position: [0, cylinderHeight - 2.525 + cupYOffset, 0], rotation: [0, 0, Math.PI] }] };
        const gvia3 = { ...createGavia(), id: `${idPrefix}_gvia3`, keyframes: [{ time: 0, position: [0, cylinderHeight - 3.075 + cupYOffset, 0], rotation: [0, 0, Math.PI] }] };

        const createGroup = (side, rotation) => ({
            id: `${idPrefix}_${side}_group`, primitive: 'none',
            keyframes: [{ time: 0, position: [0, yPos, 0], rotation: [0, 0, rotation] }],
            children: [ branchCylinder, kaftor, sphere, gvia1, gvia2, gvia3 ]
        });
        return [ createGroup('left', angle), createGroup('right', -angle) ];
    };

    const cupYOffset = 0.15; // The divine elevation

    const base = { id: 'base', primitive: 'cube', shaderVars: goldMaterial, keyframes: [{ time: 0, position: [0, 1 * TEFACH, 0], scale: [8 * TEFACH, 2 * TEFACH, 8 * TEFACH] }] };
    const flower3 = { ...createKaftor(), id: 'flower_3', keyframes: [{ time: 0, position: [0, 2.3 * TEFACH, 0] }] };
    const cluster6 = {
        id: 'cluster_6', primitive: 'none', keyframes: [{ time: 0, position: [0, 6 * TEFACH, 0] }],
        children: [
            { ...createGavia(), id: 'gavia_6', keyframes: [{ time: 0, rotation: [0, 0, Math.PI], position: [0.5, 0, 0] }] },
            createSphere({ id: 'sphere_6', radius: TEFACH / 2, position: [-0.25, 0, 0.433] }),
            { ...createKaftor(), id: 'kaftor_6', keyframes: [{ time: 0, position: [-0.25, 0, -0.433] }] }
        ]
    };
    const centralBranch = {
        id: 'central_branch', primitive: 'cylinder',
        parameters: { radiusTop: branchRadius, radiusBottom: branchRadius, height: 18 * TEFACH, radialSegments: 24, smooth: true },
        shaderVars: goldMaterial, keyframes: [{ time: 0, position: [0, (18 * TEFACH) / 2, 0] }]
    };
    const centralKaftor = { ...createKaftor(), id: `central_kaftor`, keyframes: [{ time: 0, position: [0, 17.7, 0] }] };
    const centralSphere = createSphere({ id: `central_sphere`, radius: TEFACH / 2, position: [0, 16.9, 0] });
    const centralGvia1 = { ...createGavia(), id: `central_gvia1`, keyframes: [{ time: 0, position: [0, 16.025 + cupYOffset, 0], rotation: [0, 0, Math.PI] }] };
    const centralGvia2 = { ...createGavia(), id: `central_gvia2`, keyframes: [{ time: 0, position: [0, 15.475 + cupYOffset, 0], rotation: [0, 0, Math.PI] }] };
    const centralGvia3 = { ...createGavia(), id: `central_gvia3`, keyframes: [{ time: 0, position: [0, 14.925 + cupYOffset, 0], rotation: [0, 0, Math.PI] }] };
    
    const sphere9 = createSphere({ id: 'sphere_9', position: [0, 9 * TEFACH, 0], radius: TEFACH / 2 });
    const sphere11 = createSphere({ id: 'sphere_11', position: [0, 11 * TEFACH, 0], radius: TEFACH / 2 });
    const sphere13 = createSphere({ id: 'sphere_13', position: [0, 13 * TEFACH, 0], radius: TEFACH / 2 });
    
    const [branch_9_left, branch_9_right] = createBranchPair(9 * TEFACH, 'branch_9');
    const [branch_11_left, branch_11_right] = createBranchPair(11 * TEFACH, 'branch_11');
    const [branch_13_left, branch_13_right] = createBranchPair(13 * TEFACH, 'branch_13');

    const lampY = 18.5; // B"H - Elevated to perfection.
    const lamps = [
        { ...createOilLamp(), id: 'lamp_center', keyframes: [{ time: 0, position: [0, lampY, 0] }] },
        { ...createOilLamp(), id: 'lamp_right_1', keyframes: [{ time: 0, position: [5, lampY, 0] }] },
        { ...createOilLamp(), id: 'lamp_right_2', keyframes: [{ time: 0, position: [7, lampY, 0] }] },
        { ...createOilLamp(), id: 'lamp_right_3', keyframes: [{ time: 0, position: [9, lampY, 0] }] },
        { ...createOilLamp(), id: 'lamp_left_1', keyframes: [{ time: 0, position: [-5, lampY, 0] }] },
        { ...createOilLamp(), id: 'lamp_left_2', keyframes: [{ time: 0, position: [-7, lampY, 0] }] },
        { ...createOilLamp(), id: 'lamp_left_3', keyframes: [{ time: 0, position: [-9, lampY, 0] }] },
    ];

    const rootHierarchy = {
        id: 'menorah_hierarchy_root', primitive: 'none', keyframes: [{ time: 0, position: [0, 0, 0] }],
        children: [ base, flower3, cluster6, centralBranch, sphere9, sphere11, sphere13,
                    branch_9_left, branch_9_right, branch_11_left, branch_11_right, branch_13_left, branch_13_right,
                    centralKaftor, centralSphere, centralGvia1, centralGvia2, centralGvia3, ...lamps ]
    };

    const partsToMerge = [];
    flattenHierarchy(rootHierarchy, mat4_core.identity(), partsToMerge);
    return mergeGeometries(partsToMerge, goldMaterial);
}
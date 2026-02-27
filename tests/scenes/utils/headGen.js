
// B"H
/**
 * @file headGen.js
 * @brief Stable procedural humanoid geometry.
 *        The nose is now an autonomous entity, preserving the peace of the CSG engine.
 */
import { CSG } from '../../../core/geometry/csg/index.js';
import { createIcosphereMesh } from '../../../core/geometry/primitives/icosphere.js';
import { createCubeMesh } from '../../../core/geometry/primitives/cube.js';
import { createCylinderMesh } from '../../../core/geometry/primitives/cylinder.js';
import { meshToRenderData } from '../../../core/geometry/utils/meshData.js';
import { computeSmoothNormalsModifier } from '../../../core/geometry/modifiers/computeNormals.js';

const SUBDIVISIONS = 0; 
export const CUT_LEVEL_Y = -0.7; 
export const HINGE_Z = -1.2;      
export const EYE_X = 1.1;

function translateFlatMesh(mesh, x, y, z) {
    const p = mesh.positions;
    for (let i = 0; i < p.length; i += 3) {
        p[i] += x; p[i + 1] += y; p[i + 2] += z;
    }
}

function applyGlobalHeadShape(mesh) {
    const p = mesh.positions;
    for (let i = 0; i < p.length; i += 3) {
        let x = p[i], y = p[i+1], z = p[i+2];
        y *= 1.35; z *= 1.1; x *= 0.92;
        p[i] = x; p[i+1] = y; p[i+2] = z;
    }
}

export function createSplitHeadGeometry() {
    // 1. The Cranium Source
    const headRaw = meshToRenderData(createIcosphereMesh({ radius: 4.0, subdivisions: SUBDIVISIONS, smooth: true }));
    applyGlobalHeadShape(headRaw);

    // 2. The Isolated Nose (Standalone)
    // No union modifiers - pure primitive displacement
    const noseRaw = meshToRenderData(createCylinderMesh({ 
        radiusTop: 0.1, radiusBottom: 0.8, height: 1.8, radialSegments: 4 
    }));
    for(let i=0; i<noseRaw.positions.length; i+=3) {
        let x = noseRaw.positions[i], y = noseRaw.positions[i+1], z = noseRaw.positions[i+2];
        // Rotate and position for a noble profile
        noseRaw.positions[i] = x; 
        noseRaw.positions[i+1] = -z + 0.5; 
        noseRaw.positions[i+2] = y + 3.8;
    }

    // 3. The Skull/Jaw Split
    const headCSG = CSG.fromMesh(headRaw);
    const cutterRaw = meshToRenderData(createCubeMesh({ size: 1.0 })); 
    for(let i=0; i<cutterRaw.positions.length; i+=3) {
        cutterRaw.positions[i]*=12; cutterRaw.positions[i+1]*=12; cutterRaw.positions[i+2]*=15;
        cutterRaw.positions[i+1]+=CUT_LEVEL_Y-6; cutterRaw.positions[i+2]+=HINGE_Z+7.5;
    }
    const splitterCSG = CSG.fromMesh(cutterRaw);

    let skullMesh = headCSG.subtract(splitterCSG).toMesh();
    let jawMesh = headCSG.intersect(splitterCSG).toMesh();

    translateFlatMesh(jawMesh, 0, -CUT_LEVEL_Y, -HINGE_Z);

    const colorize = (m, c) => {
        const count = m.positions.length/3; m.colors = new Float32Array(count*4);
        for(let i=0; i<count*4; i+=4) { m.colors[i]=c[0]; m.colors[i+1]=c[1]; m.colors[i+2]=c[2]; m.colors[i+3]=c[3]; }
    };
    
    const skinTone = [0.94, 0.76, 0.64, 1.0];
    colorize(skullMesh, skinTone); 
    colorize(jawMesh, skinTone); 
    colorize(noseRaw, [0.9, 0.72, 0.6, 1.0]);

    return { 
        skullMesh: computeSmoothNormalsModifier(skullMesh), 
        jawMesh: computeSmoothNormalsModifier(jawMesh),
        noseMesh: computeSmoothNormalsModifier(noseRaw)
    };
}

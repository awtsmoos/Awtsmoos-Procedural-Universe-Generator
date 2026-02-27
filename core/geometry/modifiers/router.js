
// B"H
/**
 * @file router.js
 * @brief Routes specific geometric intentions to their respective artisans.
 */
import { subdivideMesh } from './subdivide.js';
import { extrudeFace } from './extrude.js';
import { extrudeFaces } from './extrudeFaces.js';
import { translateFaceModifier } from './translate.js';
import { scaleFaceModifier } from './scale.js';
import { rotateFaceModifier } from './rotate.js';
import { setFaceColorModifier, colorByHeightModifier } from './color.js';
import { translateEdgeModifier, scaleEdgeModifier, rotateEdgeModifier } from './edge.js';
import { translateVertexModifier } from './vertex.js';
import { scaleMeshModifier, rotateMeshModifier, translateMeshModifier } from './global.js';
import { addThicknessModifier } from './thickness.js';
import { sculptMeshModifier } from './sculpt.js';
import { computeSmoothNormalsModifier } from './computeNormals.js';
import { computeFlatNormalsModifier } from './flatNormals.js';
import { insetFaceModifier } from './inset.js';
import { deleteFaceModifier } from './delete.js';
import { makeDoubleSidedModifier } from './doubleSided.js';
import { extrudeBorderModifier } from './extrudeBorder.js';
import { skinningModifier } from './skinning.js';
import { headSculptModifier } from './headSculpt.js';
import { tagFacesModifier } from './tag.js';
import { arrayModifier } from './array.js';
import { queryFaces } from '../selection/faceQuery.js';
import {
    scaleRingsModifier,
    translateRingsModifier,
    frontalDisplaceRingsModifier,
    rotateRingsModifier,
    colorRingsModifier,
    weightRingsModifier,
    subdivideRingsModifier
} from './ringModifiers.js';

/**
 * B"H - Maps modifier types to their execution functions.
 */
export function applySingleModifier(mesh, mod, objectData) {
    const p = mod.params || {};
    
    const modifierMap = {
        'tagFaces': (m, params) => tagFacesModifier(m, params),
        'array': (m, params) => arrayModifier(m, params),
        'scaleRings': (m, params) => scaleRingsModifier(m, params),
        'translateRings': (m, params) => translateRingsModifier(m, params),
        'frontalDisplaceRings': (m, params) => frontalDisplaceRingsModifier(m, params),
        'rotateRings': (m, params) => rotateRingsModifier(m, params),
        'colorRings': (m, params) => colorRingsModifier(m, params),
        'weightRings': (m, params) => weightRingsModifier(m, params),
        'subdivideRings': (m, params) => subdivideRingsModifier(m, params),
        'headSculpt': (m, params) => headSculptModifier(m, params),
        'skinning': (m) => (objectData && objectData.skeleton) ? skinningModifier(m, objectData.skeleton) : m,
        'scaleMesh': (m) => scaleMeshModifier(m, mod.scale),
        'rotateMesh': (m) => rotateMeshModifier(m, mod.axis, mod.angle),
        'translateMesh': (m) => translateMeshModifier(m, mod.translation),
        'thickness': (m) => addThicknessModifier(m, mod.amount),
        'makeDoubleSidedGeometry': (m) => makeDoubleSidedModifier(m),
        'extrudeBorder': (m) => extrudeBorderModifier(m, mod.amount, mod.inset || 0),
        'sculpt': (m, params) => sculptMeshModifier(m, params.center, params.radius, params.amount, params.falloff, params.noise),
        'smoothNormals': (m) => computeSmoothNormalsModifier(m),
        'flatNormals': (m) => computeFlatNormalsModifier(m),
        'subdivide': (m) => {
            let indices = mod.faceIndices || p.faceIndices || null;
            let query = mod.query || p.query;
            if (query) {
                indices = queryFaces(m, query);
            }
            // B"H - Pass the 'smooth' param from the modifier definition
            const doSmooth = mod.smooth === true || p.smooth === true;
            return subdivideMesh(m, mod.levels || p.levels || 1, indices, doSmooth);
        },
        'extrude': (m) => extrudeFace(m, mod.face, mod.amount || 0.5),
        'extrudeFaces': (m, params) => extrudeFaces(m, params),
        'inset': (m) => insetFaceModifier(m, mod.face, mod.amount || 0.2),
        'deleteFace': (m) => deleteFaceModifier(m, mod.face),
        'setFaceColor': (m, params) => setFaceColorModifier(m, params || mod),
        'colorByHeight': (m, params) => colorByHeightModifier(m, params || mod), 
        'translateFace': (m) => translateFaceModifier(m, mod.face, mod.direction, mod.amount || 0.0),
        'scaleFace': (m) => scaleFaceModifier(m, mod.face, mod.amount !== undefined ? mod.amount : 1.0),
        'rotateFace': (m) => rotateFaceModifier(m, mod.face, mod.axis || 'y', mod.angle || 0),
        'translateEdge': (m) => translateEdgeModifier(m, mod.face, mod.edge, mod.translation),
        'scaleEdge': (m) => scaleEdgeModifier(m, mod.face, mod.edge, mod.amount || 1.0),
        'rotateEdge': (m) => rotateEdgeModifier(m, mod.face, mod.edge, mod.axis || 'z', mod.angle || 0),
        'translateVertex': (m) => translateVertexModifier(m, mod.face, mod.vertex, mod.translation)
    };

    const action = modifierMap[mod.type];
    if (action) {
        return action(mesh, p);
    } else {
        console.warn(`B"H - Modifier Router: Unknown modifier type '${mod.type}'.`);
        return mesh;
    }
}

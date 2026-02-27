
// B"H
import { Vec3 } from '../../math/vec3.js';

/**
 * @brief Scales the entire mesh.
 * B"H - Updated to prevent double-scaling shared vertices.
 */
export function scaleMeshModifier(mesh, scale) {
    if (!scale || scale.length !== 3) return mesh;
    const sx = scale[0], sy = scale[1], sz = scale[2];
    
    const visited = new Set();

    for (const face of mesh.faces) {
        for (const v of face.vertices) {
            if (visited.has(v)) continue;
            
            v.pos[0] *= sx;
            v.pos[1] *= sy;
            v.pos[2] *= sz;
            
            visited.add(v);
        }
    }
    return mesh;
}

/**
 * @brief Rotates the entire mesh around an axis.
 * B"H - Updated to prevent double-rotation of shared vertices.
 */
export function rotateMeshModifier(mesh, axis, angle) {
    const visited = new Set();
    const axisVec = axis === 'x' ? [1,0,0] : axis === 'y' ? [0,1,0] : [0,0,1];

    for (const face of mesh.faces) {
        for (const v of face.vertices) {
            if (visited.has(v)) continue;

            v.pos = Vec3.rotate(v.pos, axisVec, angle);
            if (v.norm) {
                v.norm = Vec3.rotate(v.norm, axisVec, angle);
            }
            
            visited.add(v);
        }
    }
    return mesh;
}

/**
 * @brief Translates the entire mesh.
 * B"H - Updated to prevent double-translation of shared vertices.
 */
export function translateMeshModifier(mesh, translation) {
    if (!translation || translation.length !== 3) return mesh;
    
    const visited = new Set();

    for (const face of mesh.faces) {
        for (const v of face.vertices) {
            if (visited.has(v)) continue;

            v.pos = Vec3.add(v.pos, translation);
            
            visited.add(v);
        }
    }
    return mesh;
}

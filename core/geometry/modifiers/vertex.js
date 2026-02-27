// B"H
import { Vec3 } from '../../math/vec3.js';

/**
 * @brief Translates a single vertex of a specific face.
 *        Updates ALL coincident vertices in the mesh to maintain connectivity.
 *        This creates a "spike" or "tent" effect on a flat face.
 * @param {object} mesh - The mesh object.
 * @param {number} faceIndex - The index of the face.
 * @param {number} vertIndex - The index of the vertex within the face (0-3).
 * @param {Array} translation - [x,y,z] vector.
 */
export function translateVertexModifier(mesh, faceIndex, vertIndex, translation) {
    if (faceIndex < 0 || faceIndex >= mesh.faces.length) return mesh;
    const targetFace = mesh.faces[faceIndex];
    if (vertIndex < 0 || vertIndex >= targetFace.vertices.length) return mesh;

    const oldPos = [...targetFace.vertices[vertIndex].pos];
    const newPos = Vec3.add(oldPos, translation);

    // Update ALL matching vertices in the mesh (Watertight)
    for (const face of mesh.faces) {
        for (const vertex of face.vertices) {
            if (Vec3.equals(vertex.pos, oldPos)) {
                vertex.pos = [...newPos];
            }
        }
    }

    return mesh;
}
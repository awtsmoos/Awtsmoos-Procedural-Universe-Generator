// B"H
import { Vec3 } from '../../math/vec3.js';

/**
 * @brief Translates an edge of a specific face by a vector.
 *        Updates ALL vertices in the mesh that share positions with this edge.
 */
export function translateEdgeModifier(mesh, faceIndex, edgeIndex, translation) {
    if (faceIndex < 0 || faceIndex >= mesh.faces.length) return mesh;
    if (!translation || translation.length !== 3) return mesh;

    const targetFace = mesh.faces[faceIndex];
    const numVerts = targetFace.vertices.length;
    
    if (edgeIndex < 0 || edgeIndex >= numVerts) return mesh;

    const idx1 = edgeIndex;
    const idx2 = (edgeIndex + 1) % numVerts;

    const p1 = [...targetFace.vertices[idx1].pos];
    const p2 = [...targetFace.vertices[idx2].pos];

    const newP1 = Vec3.add(p1, translation);
    const newP2 = Vec3.add(p2, translation);

    updateMeshVertices(mesh, [p1, p2], [newP1, newP2]);
    return mesh;
}

/**
 * @brief Scales an edge relative to its center.
 *        Good for creating tapered edges or sharp ridges.
 */
export function scaleEdgeModifier(mesh, faceIndex, edgeIndex, scale) {
    if (faceIndex < 0 || faceIndex >= mesh.faces.length) return mesh;

    const targetFace = mesh.faces[faceIndex];
    const numVerts = targetFace.vertices.length;
    if (edgeIndex < 0 || edgeIndex >= numVerts) return mesh;

    const idx1 = edgeIndex;
    const idx2 = (edgeIndex + 1) % numVerts;

    const p1 = [...targetFace.vertices[idx1].pos];
    const p2 = [...targetFace.vertices[idx2].pos];

    // Calculate center
    const center = Vec3.scale(Vec3.add(p1, p2), 0.5);

    // Scale positions towards center
    const newP1 = Vec3.add(center, Vec3.scale(Vec3.sub(p1, center), scale));
    const newP2 = Vec3.add(center, Vec3.scale(Vec3.sub(p2, center), scale));

    updateMeshVertices(mesh, [p1, p2], [newP1, newP2]);
    return mesh;
}

/**
 * @brief Rotates an edge around its center point.
 *        Good for twisting geometry.
 */
export function rotateEdgeModifier(mesh, faceIndex, edgeIndex, axis, angleRadians) {
    if (faceIndex < 0 || faceIndex >= mesh.faces.length) return mesh;
    
    const targetFace = mesh.faces[faceIndex];
    const numVerts = targetFace.vertices.length;
    if (edgeIndex < 0 || edgeIndex >= numVerts) return mesh;

    const idx1 = edgeIndex;
    const idx2 = (edgeIndex + 1) % numVerts;

    const p1 = [...targetFace.vertices[idx1].pos];
    const p2 = [...targetFace.vertices[idx2].pos];

    const center = Vec3.scale(Vec3.add(p1, p2), 0.5);

    const transform = (p) => {
        const local = Vec3.sub(p, center);
        const cosA = Math.cos(angleRadians);
        const sinA = Math.sin(angleRadians);
        const rot = [...local];

        if (axis === 'x') {
            rot[1] = local[1] * cosA - local[2] * sinA;
            rot[2] = local[1] * sinA + local[2] * cosA;
        } else if (axis === 'z') {
            rot[0] = local[0] * cosA - local[1] * sinA;
            rot[1] = local[0] * sinA + local[1] * cosA;
        } else { // y default
            rot[0] = local[0] * cosA - local[2] * sinA;
            rot[2] = local[0] * sinA + local[2] * cosA;
        }
        return Vec3.add(rot, center);
    };

    const newP1 = transform(p1);
    const newP2 = transform(p2);

    updateMeshVertices(mesh, [p1, p2], [newP1, newP2]);
    return mesh;
}

/**
 * Helper to update shared vertices in the mesh.
 */
function updateMeshVertices(mesh, oldPositions, newPositions) {
    for (const face of mesh.faces) {
        for (const vertex of face.vertices) {
            for (let i = 0; i < oldPositions.length; i++) {
                if (Vec3.equals(vertex.pos, oldPositions[i])) {
                    vertex.pos = [...newPositions[i]];
                    // No break, a vertex might match multiple if topology is complex (though unlikely for manifold)
                }
            }
        }
    }
}
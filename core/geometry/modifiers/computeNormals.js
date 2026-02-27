
// B"H
/**
 * @file computeNormals.js
 * @brief The divine flow of Loving-kindness (Chesed). Blends the boundaries between faces.
 */
import { Vec3 } from '../../math/vec3.js';

export function computeSmoothNormalsModifier(mesh) {
    if (mesh.faces) {
        const visited = new Set();
        mesh.faces.forEach(face => {
            face.vertices.forEach(v => {
                if (!visited.has(v)) {
                    v.norm = [0, 0, 0];
                    visited.add(v);
                }
            });
        });

        mesh.faces.forEach(face => {
            const v = face.vertices;
            if (v.length >= 3) {
                const e1 = Vec3.sub(v[1].pos, v[0].pos);
                const e2 = Vec3.sub(v[2].pos, v[0].pos);
                const n = Vec3.normalize(Vec3.cross(e1, e2));
                v.forEach(vert => { vert.norm = Vec3.add(vert.norm, n); });
            }
        });

        visited.forEach(v => {
            if (Math.abs(v.norm[0]) < 1e-6 && Math.abs(v.norm[1]) < 1e-6 && Math.abs(v.norm[2]) < 1e-6) {
                v.norm = [0, 1, 0];
            } else {
                v.norm = Vec3.normalize(v.norm);
            }
        });

        mesh.hasSmoothNormals = true;
        return mesh;
    } 
    return mesh;
}

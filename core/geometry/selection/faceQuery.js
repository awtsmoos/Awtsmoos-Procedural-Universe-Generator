
// B"H
/**
 * @file faceQuery.js
 * @brief The Discernment of Form.
 * 
 * POEM OF THE QUERY:
 * Searching the volume, the points and the planes,
 * To find the specific where creation remains.
 * By Name or by Place, by Angle or Count,
 * The Will selects faces in perfect amount.
 */
import { Vec3 } from '../../math/vec3.js';

/**
 * Calculates the center of a face.
 */
function getFaceCentroid(face) {
    let sum = [0, 0, 0];
    for (const v of face.vertices) {
        sum[0] += v.pos[0]; sum[1] += v.pos[1]; sum[2] += v.pos[2];
    }
    const len = face.vertices.length;
    return [sum[0] / len, sum[1] / len, sum[2] / len];
}

/**
 * Calculates the orientation of a face.
 */
function getFaceNormal(face) {
    if (face.vertices.length < 3) return [0, 1, 0];
    const v = face.vertices;
    const edge1 = Vec3.sub(v[1].pos, v[0].pos);
    const edge2 = Vec3.sub(v[face.vertices.length - 1].pos, v[0].pos);
    return Vec3.normalize(Vec3.cross(edge1, edge2));
}

/**
 * Execute a procedural query.
 */
export function queryFaces(mesh, queryOpts) {
    if (!queryOpts) return [];
    if (Array.isArray(queryOpts)) return queryOpts;

    let candidates = [];

    // Filter by basic properties
    for (let i = 0; i < mesh.faces.length; i++) {
        const face = mesh.faces[i];
        let match = true;

        // 1. Tag Check (Essential for Macro Logic)
        if (queryOpts.tag) {
            if (!face.tags || !face.tags.includes(queryOpts.tag)) {
                match = false;
            }
        }

        // 2. Normal check (Directional selection)
        if (match && queryOpts.normalDot) {
            const normal = getFaceNormal(face);
            const dot = Vec3.dot(normal, queryOpts.normalDot);
            if (dot < (queryOpts.normalThreshold || 0.9)) {
                match = false;
            }
        }

        if (match) {
            candidates.push({ index: i, centroid: getFaceCentroid(face) });
        }
    }

    // 3. Proximity Sort (Closest to coordinate)
    if (queryOpts.closestTo) {
        const target = queryOpts.closestTo;
        candidates.sort((a, b) => {
            const da = Vec3.distSq(a.centroid, target);
            const db = Vec3.distSq(b.centroid, target);
            return da - db;
        });
    }

    // 4. Quantity Limit
    if (queryOpts.count) {
        candidates = candidates.slice(0, queryOpts.count);
    }

    return candidates.map(c => c.index);
}

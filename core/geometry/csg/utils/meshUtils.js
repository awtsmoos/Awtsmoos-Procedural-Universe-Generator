
// B"H
/**
 * @file meshUtils.js
 * @brief Translates between CSG Polygons and Structured Mesh Faces.
 * 
 * THE HYMN OF PRESERVATION:
 * We do not crush the Polygon into the dust of triangles.
 * If it has four corners, we keep it whole.
 * We pass the structure up the ladder,
 * So the Renderer may see the soul.
 */
import { Vector3D } from '../math/vector3.js';
import { Vertex } from '../core/vertex.js';
import { Polygon } from '../core/polygon.js';

/**
 * Converts a Mesh (Structured or Flat) into CSG Polygons.
 */
export function meshToPolygons(mesh) {
    const polygons = [];
    
    // Path A: Structured Mesh (Faces)
    if (mesh.faces) {
        mesh.faces.forEach(face => {
            const verts = face.vertices.map(v => 
                new Vertex(new Vector3D(v.pos[0], v.pos[1], v.pos[2]))
            );
            if (verts.length >= 3) {
                polygons.push(new Polygon(verts));
            }
        });
        return polygons;
    }

    // Path B: Flat Mesh (Positions/Indices)
    const p = mesh.positions;
    const idx = mesh.indices;
    if (!p || !idx) return [];
    
    for (let i = 0; i < idx.length; i += 3) {
        const verts = [];
        for (let j = 0; j < 3; j++) {
            const id = idx[i + j];
            verts.push(new Vertex(new Vector3D(p[id * 3], p[id * 3 + 1], p[id * 3 + 2])));
        }
        polygons.push(new Polygon(verts));
    }
    return polygons;
}

/**
 * Converts CSG Polygons back into a Structured Mesh ({ faces }).
 * Preserves QUADS.
 */
export function polygonsToMesh(polygons) {
    const faces = [];

    polygons.forEach(poly => {
        if (!poly.vertices || poly.vertices.length < 3) return;

        // B"H - Pure geometry extraction
        const faceVerts = poly.vertices.map(v => ({
            pos: [v.pos.x, v.pos.y, v.pos.z],
            col: [1, 1, 1, 1], // Default white, will be colored by logic
            norm: [poly.plane.normal.x, poly.plane.normal.y, poly.plane.normal.z] // Flat normal
        }));

        if (faceVerts.length === 3 || faceVerts.length === 4) {
            // Keep Triangles and Quads whole
            faces.push({ vertices: faceVerts });
        } else {
            // Fan triangulate N-gons (>4) because our renderer currently handles 3 or 4
            // (Quad support > 4 requires more complex logic, so we split N-gons safely)
            for (let j = 2; j < faceVerts.length; j++) {
                faces.push({
                    vertices: [faceVerts[0], faceVerts[j - 1], faceVerts[j]]
                });
            }
        }
    });
    
    return { faces };
}

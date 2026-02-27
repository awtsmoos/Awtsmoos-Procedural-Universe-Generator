// B"H
import { Vec3 } from '../../math/vec3.js';

export function translateFaceModifier(mesh, faceIndex, direction, amount) {
    if (faceIndex < 0 || faceIndex >= mesh.faces.length) return mesh;
    if (!direction || direction.length !== 3) return mesh;

    const targetFace = mesh.faces[faceIndex];
    const moveVec = Vec3.scale(Vec3.normalize(direction), amount);

    const originalPositions = targetFace.vertices.map(v => [...v.pos]);
    const newPositions = originalPositions.map(p => Vec3.add(p, moveVec));

    // Update Connected Mesh
    for (const face of mesh.faces) {
        for (const vertex of face.vertices) {
            for (let i = 0; i < originalPositions.length; i++) {
                if (Vec3.equals(vertex.pos, originalPositions[i])) {
                    vertex.pos = [...newPositions[i]]; 
                    break; 
                }
            }
        }
    }
    return mesh;
}
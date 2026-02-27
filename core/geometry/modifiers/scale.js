// B"H
import { Vec3 } from '../../math/vec3.js';

export function scaleFaceModifier(mesh, faceIndex, scale) {
    if (faceIndex < 0 || faceIndex >= mesh.faces.length) return mesh;
    
    const s = scale !== undefined ? scale : 1.0;
    const targetFace = mesh.faces[faceIndex];
    
    // Calculate Centroid
    let center = [0, 0, 0];
    targetFace.vertices.forEach(v => {
        center = Vec3.add(center, v.pos);
    });
    center = Vec3.scale(center, 1.0 / targetFace.vertices.length);

    const originalPositions = [];
    const newPositions = [];

    targetFace.vertices.forEach(v => {
        originalPositions.push([...v.pos]);
        
        const dir = Vec3.sub(v.pos, center);
        const scaledDir = Vec3.scale(dir, s);
        const newPos = Vec3.add(center, scaledDir);
        newPositions.push(newPos);
    });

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
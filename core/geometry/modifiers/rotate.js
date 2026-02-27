// B"H
import { Vec3 } from '../../math/vec3.js';

export function rotateFaceModifier(mesh, faceIndex, axis, angleRadians) {
    if (faceIndex < 0 || faceIndex >= mesh.faces.length) return mesh;
    
    const targetFace = mesh.faces[faceIndex];
    
    // 1. Calculate Centroid
    let center = [0, 0, 0];
    targetFace.vertices.forEach(v => {
        center = Vec3.add(center, v.pos);
    });
    center = Vec3.scale(center, 1.0 / targetFace.vertices.length);

    const originalPositions = [];
    const newPositions = [];

    // 2. Rotate vertices relative to centroid
    const cosA = Math.cos(angleRadians);
    const sinA = Math.sin(angleRadians);

    targetFace.vertices.forEach(v => {
        originalPositions.push([...v.pos]);
        
        // Translate to local space (centroid as origin)
        const local = Vec3.sub(v.pos, center);
        let rotated = [...local];

        // Apply rotation based on axis
        if (axis === 'x') {
            const y = local[1] * cosA - local[2] * sinA;
            const z = local[1] * sinA + local[2] * cosA;
            rotated[1] = y; rotated[2] = z;
        } else if (axis === 'z') {
            const x = local[0] * cosA - local[1] * sinA;
            const y = local[0] * sinA + local[1] * cosA;
            rotated[0] = x; rotated[1] = y;
        } else {
            // Default to Y (Twist)
            const x = local[0] * cosA - local[2] * sinA;
            const z = local[0] * sinA + local[2] * cosA;
            rotated[0] = x; rotated[2] = z;
        }

        // Translate back to world space
        newPositions.push(Vec3.add(rotated, center));
    });

    // 3. Update Connected Mesh (Watertight)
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
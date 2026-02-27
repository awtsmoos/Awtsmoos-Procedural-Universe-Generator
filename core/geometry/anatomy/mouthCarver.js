
// B"H
/**
 * @file mouthCarver.js
 * @brief Manipulates the mouth rings to create depth and defined lip corners.
 */
import { MOUTH_SEGMENTS } from './headConstants.js';

export function carveMouth(mesh) {
    const visited = new Set();
    const segs = mesh.segments;
    
    mesh.faces.forEach(face => {
        face.vertices.forEach(v => {
            if (visited.has(v)) return;
            visited.add(v);

            const r = v.ringIdx;
            const sPct = v.segIdx / segs;

            // Target the Mouth Outer (16) and Inner (17) loops
            // Front is around sPct 0.25 in our UV sphere orientation (Standard +X peak)
            const isFront = sPct > 0.05 && sPct < 0.45; 
            
            if (isFront) {
                if (r === 16) {
                    // Outer Lip: Pull slightly forward and adjust Y for separation
                    v.pos[2] += 0.2;
                }
                if (r === 17) {
                    // Inner Lip/Cavity: Push deep inward and color dark
                    v.pos[2] -= 0.6;
                    v.pos[1] -= 0.05;
                    v.col = [0.1, 0, 0, 1]; // Inside of mouth
                }

                // Check for corners at exactly 25% (as per blueprint)
                const cornerDist = Math.abs(sPct - 0.25);
                if (cornerDist < 0.05 && r >= 16 && r <= 17) {
                    v.pos[0] *= 1.1; // Wider mouth at corners
                    v.col = [0.4, 0.1, 0.1, 1.0]; // Tint corners
                }
            }
        });
    });
    return mesh;
}

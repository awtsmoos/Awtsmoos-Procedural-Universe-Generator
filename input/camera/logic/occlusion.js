
// B"H
/**
 * @file occlusion.js
 * @brief Handles camera raycasting to prevent geometry intersection.
 */
import { Vec3 } from '../../../core/math/vec3.js';

export class OcclusionHandler {
    /**
     * @param {number} margin - Safety distance from walls.
     */
    constructor(margin = 0.5) {
        this.margin = margin;
    }

    /**
     * B"H - Checks for obstacles between origin and desired position.
     * @param {Array} origin - The target pos (usually player head).
     * @param {Array} desiredPos - Where the camera wants to be.
     * @param {StaticMeshOctree} octree - The world geometry.
     * @returns {number} The safe distance from the target.
     */
    check(origin, desiredPos, octree) {
        if (!octree) return Vec3.dist(origin, desiredPos);

        const diff = Vec3.sub(desiredPos, origin);
        const desiredDist = Math.sqrt(Vec3.dot(diff, diff));
        
        if (desiredDist < 0.001) return 0;

        const dir = Vec3.scale(diff, 1 / desiredDist);
        
        // Raycast from target to camera
        const hit = octree.raycast(origin, dir);
        
        if (hit && hit.distance < desiredDist) {
            // Pull in, keeping a small margin
            return Math.max(0.2, hit.distance - this.margin);
        }
        
        return desiredDist;
    }
}

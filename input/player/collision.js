
// B"H
import { Vec3 } from '../../core/math/vec3.js';
import { SpatialMath } from '../../core/physics/spatial/math.js';
import { Capsule } from '../../core/physics/colliders/capsule.js';
import { PLAYER_CONFIG } from './config.js';

export class CollisionSystem {
    constructor() {
        this.capsule = new Capsule([0,0,0], [0,1,0], PLAYER_CONFIG.radius);
    }

    /**
     * Resolves capsule collisions with the static mesh octree.
     * @param {Array} pos - Current player feet position.
     * @param {Array} velocity - Current velocity (to modify if grounded).
     * @param {Octree} octree - The world geometry.
     * @returns {Object} - { pos, grounded }
     */
    resolve(pos, velocity, octree) {
        // Update capsule to current position
        this.capsule.setFromPosition(pos, PLAYER_CONFIG.height, PLAYER_CONFIG.radius);
        
        // 1. Broadphase: Sphere Query around the whole capsule
        const center = this.capsule.getCenter();
        const totalHeight = PLAYER_CONFIG.height;
        const queryRadius = totalHeight; 
        
        const tris = octree.querySphere(center, queryRadius);
        
        let grounded = false;

        // 2. Narrowphase: Iterate triangles and push out
        // Multiple iterations for stability (solver style)
        for (let iter = 0; iter < 3; iter++) {
            let collisionOccurred = false;
            
            for (const triIdx of tris) {
                const i0 = octree.indices[triIdx * 3];
                const i1 = octree.indices[triIdx * 3 + 1];
                const i2 = octree.indices[triIdx * 3 + 2];
                
                const v0 = octree.getVertex(i0);
                const v1 = octree.getVertex(i1);
                const v2 = octree.getVertex(i2);

                // Check 3 key points on the capsule axis against the triangle
                const pointsToCheck = [this.capsule.base, this.capsule.top, this.capsule.getCenter()];
                
                for (const pt of pointsToCheck) {
                    const closest = SpatialMath.closestPointOnTriangle(pt, v0, v1, v2);
                    const vec = Vec3.sub(pt, closest);
                    const distSq = Vec3.dot(vec, vec);
                    
                    if (distSq < this.capsule.radius * this.capsule.radius) {
                        const dist = Math.sqrt(distSq);
                        const pushLen = this.capsule.radius - dist;
                        const pushDir = (dist > 0.0001) ? Vec3.scale(vec, 1/dist) : [0,1,0];
                        
                        // Apply push
                        pos = Vec3.add(pos, Vec3.scale(pushDir, pushLen));
                        
                        // Re-update capsule for next check within this frame
                        this.capsule.setFromPosition(pos, PLAYER_CONFIG.height, PLAYER_CONFIG.radius);
                        
                        collisionOccurred = true;
                        
                        // Check if ground (slope check)
                        // If the push is upward, we are standing on something
                        if (pushDir[1] > PLAYER_CONFIG.slopeLimit) {
                            grounded = true;
                        }
                    }
                }
            }
            if (!collisionOccurred) break;
        }
        
        return { pos, grounded };
    }
}

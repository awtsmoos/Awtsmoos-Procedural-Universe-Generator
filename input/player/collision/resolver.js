
// B"H
import { Vec3 } from '../../../core/math/vec3.js';
import { SpatialMath } from '../../../core/physics/spatial/math.js';

export class CollisionResolver {
    constructor() {
        this.radius = 0.85; 
        
        // B"H - THE TRUE GEOMETRIC MEASUREMENTS
        // The Golem's mathematical origin [0,0,0] is the center of the torso.
        // Hips are at -1.5. Legs extrude down by 3.8. 
        // Therefore, feet are exactly 5.3 units below the origin.
        this.footOffset = 5.3; 
        
        this.slopeLimit = 0.55; 
        this.groundBuffer = 0.6; 
    }

    resolve(oldPos, nextPos, velocity, colliders) {
        let finalPos = [...nextPos];
        let grounded = false;

        if (!colliders || colliders.length === 0) return { pos: finalPos, grounded: false };

        // 1. PROJECTING THE VESSEL (Wall Expulsion)
        // We place spheres spanning the entire 8-unit tall body to push it out of walls.
        const spheres =[
            [finalPos[0], finalPos[1] - 4.2, finalPos[2]], // Shins/Knees
            [finalPos[0], finalPos[1] - 1.0, finalPos[2]], // Pelvis
            [finalPos[0], finalPos[1] + 1.5, finalPos[2]]  // Chest
        ];

        for (let iter = 0; iter < 4; iter++) {
            let collision = false;
            
            for (const collider of colliders) {
                const octree = collider.octree;
                if (!octree) continue;

                // Query a large radius to encompass the tall character
                const tris = octree.querySphere(finalPos, 6.0);
                
                for (const triIdx of tris) {
                    const v0 = octree.getVertex(octree.indices[triIdx * 3]);
                    const v1 = octree.getVertex(octree.indices[triIdx * 3 + 1]);
                    const v2 = octree.getVertex(octree.indices[triIdx * 3 + 2]);

                    for (let s = 0; s < spheres.length; s++) {
                        const cp = spheres[s];
                        const closest = SpatialMath.closestPointOnTriangle(cp, v0, v1, v2);
                        const diff = Vec3.sub(cp, closest);
                        const d2 = Vec3.dot(diff, diff);
                        
                        if (d2 < this.radius * this.radius && d2 > 1e-10) {
                            const dist = Math.sqrt(d2);
                            const push = (this.radius - dist);
                            const n = Vec3.scale(diff, 1 / dist);
                            
                            finalPos[0] += n[0] * push;
                            finalPos[1] += n[1] * push;
                            finalPos[2] += n[2] * push;
                            
                            // Prevent climbing ceilings
                            if (n[1] < -0.5 && velocity[1] > 0) velocity[1] = 0;

                            const pushVec = Vec3.scale(n, push);
                            spheres[0] = Vec3.add(spheres[0], pushVec);
                            spheres[1] = Vec3.add(spheres[1], pushVec);
                            spheres[2] = Vec3.add(spheres[2], pushVec);

                            collision = true;
                        }
                    }
                }
            }
            if (!collision) break;
        }

        // 2. THE SACRED GROUND SNAP (Finding the highest floor)
        // Start the raycast from the highest point (old or new) to prevent tunneling 
        // through the floor if we fell extremely fast.
        const highestY = Math.max(oldPos[1], finalPos[1]);
        const rayStart = [finalPos[0], highestY + 3.0, finalPos[2]]; 
        let bestFloorY = -Infinity;
        let hitFloor = false;

        for (const collider of colliders) {
            const octree = collider.octree;
            if (!octree) continue;

            const hit = octree.raycast(rayStart,[0, -1, 0]);
            
            // Check if the surface points upwards (is walkable)
            if (hit && hit.normal[1] > this.slopeLimit) {
                if (hit.point[1] > bestFloorY) {
                    bestFloorY = hit.point[1];
                    hitFloor = true;
                }
            }
        }

        if (hitFloor) {
            // B"H - Since feet are exactly 5.3 units below the center, 
            // the ideal pivot center is 5.3 units ABOVE the floor!
            const idealPivotY = bestFloorY + this.footOffset;
            const pivotDist = finalPos[1] - idealPivotY;

            // Snap down to floor if hovering slightly, OR snap UP if buried.
            // A deep negative buffer (-20.0) ensures if the engine lags and 
            // drops us far underground, we are teleported instantly back to the surface.
            if (pivotDist < this.groundBuffer && pivotDist > -20.0) {
                grounded = true;
                
                // Only arrest vertical momentum if we are falling or resting.
                if (velocity[1] <= 1e-2) {
                    finalPos[1] = idealPivotY;
                    velocity[1] = 0; 
                }
            }
        }

        return { pos: finalPos, grounded };
    }
}

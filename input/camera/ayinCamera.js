
// B"H
import { AyinMath } from './core/math.js';
import { OcclusionHandler } from './logic/occlusion.js';
import { Vec3 } from '../../core/math/vec3.js';

export class AyinCamera {
    constructor(renderer) {
        this.renderer = renderer;
        this.occlusion = new OcclusionHandler(0.8); 
        
        this.eyeHeight = 2.0; 
        this.posSmooth = 0.15;
        this.radSmooth = 0.1; 

        // B"H - Tracks the player's position from the previous frame to calculate delta
        this.lastRawTarget = null;
        this.lastPlayerRotY = null;
    }

    update(playerPos, playerRotY, colliders, dt) {
        const cam = this.renderer.camera;
        const s = cam.state;

        if (s.targetRadius === undefined || isNaN(s.targetRadius)) {
            s.targetRadius = s.radius || 18.0;
        }

        // 1. CALCULATE PLAYER MOVEMENT DELTA
        // The camera target (s.target) might have been panned away from the player by the user.
        // We want to preserve that offset, but apply the player's movement to it.
        const currentRawTarget = [playerPos[0], playerPos[1] + this.eyeHeight, playerPos[2]];
        
        if (!this.lastRawTarget) {
            // First frame: Snap target to player
            s.target = [...currentRawTarget];
            this.lastRawTarget = [...currentRawTarget];
        }

        const moveDelta = Vec3.sub(currentRawTarget, this.lastRawTarget);
        
        // Apply player movement to the camera's current target (preserving user pan)
        s.target = Vec3.add(s.target, moveDelta);
        
        // Update history
        this.lastRawTarget = [...currentRawTarget];

        // 2. RELATIVE ANGULAR PRESERVATION
        // B"H - When the Golem turns, the Camera turns WITH him, 
        // locking whatever offset angle the user dragged to!
        if (this.lastPlayerRotY !== null) {
            const rotDiff = playerRotY - this.lastPlayerRotY;
            s.alpha += rotDiff;
        }
        this.lastPlayerRotY = playerRotY;

        s.beta = AyinMath.clampAngle(s.beta, -1.2, 1.4);

        // 3. IDEAL POSITION CALCULATION
        // Position is calculated relative to the (potentially panned) target
        const idealPos = AyinMath.getSphericalPosition(s.target, s.targetRadius, s.alpha, s.beta);

        // 4. MULTI-MESH OCCLUSION AWARENESS
        // Raycast from target to camera position to prevent wall clipping
        let safeRad = s.targetRadius;
        if (colliders && colliders.length > 0) {
            for (const collider of colliders) {
                if (collider.octree) {
                    const rad = this.occlusion.check(s.target, idealPos, collider.octree);
                    if (rad < safeRad) safeRad = rad;
                }
            }
        }
        
        // 5. THE BREATHING RADIUS
        if (safeRad < s.radius) {
            s.radius = safeRad; // Instant snap-in
        } else {
            s.radius += (s.targetRadius - s.radius) * this.radSmooth; // Smooth float-out
            s.radius = Math.min(s.radius, safeRad);
        }

        s.isDirty = true;
    }
}

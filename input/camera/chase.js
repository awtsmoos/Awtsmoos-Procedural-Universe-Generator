
// B"H
/**
 * @file chase.js
 * @brief Third-Person Chase Camera logic.
 */
import { Spherical } from '../../core/math/spherical.js';
import { Vec3 } from '../../core/math/vec3.js';

export class ChaseCamera {
    constructor(renderer) {
        this.renderer = renderer;
        
        // Config
        this.distance = 25.0;
        this.height = 10.0;
        this.followSpeed = 3.0; // Lerp factor (delta adjusted)
        this.lookSpeed = 5.0;
        
        // State
        this.currentPos = [0, 20, 20];
        this.currentTarget = [0, 0, 0];
    }

    update(targetPos, targetRotationY, dt) {
        const cam = this.renderer.camera;
        
        // 1. Calculate Ideal Position (Behind player)
        // RotationY + PI is "back"
        const backAngle = targetRotationY + Math.PI;
        
        // Using Math.sin/cos for XZ plane placement
        const offsetX = Math.sin(backAngle) * this.distance;
        const offsetZ = Math.cos(backAngle) * this.distance;
        
        const idealPos = [
            targetPos[0] + offsetX,
            targetPos[1] + this.height,
            targetPos[2] + offsetZ
        ];

        // 2. Smoothly Interpolate Camera Position
        const lerpFactor = Math.min(1.0, this.followSpeed * dt);
        this.currentPos = Vec3.lerp(this.currentPos, idealPos, lerpFactor);

        // 3. Smoothly Interpolate Look-At Target (Player Head)
        const lookTarget = [targetPos[0], targetPos[1] + 3.0, targetPos[2]];
        const lookFactor = Math.min(1.0, this.lookSpeed * dt);
        this.currentTarget = Vec3.lerp(this.currentTarget, lookTarget, lookFactor);

        // 4. Apply to Renderer Camera State
        // The Renderer's camera uses a 'state' object for sphericals, OR we can override lookAt
        // We will override the state to match our Cartesian calculation.
        
        // We need to reverse-engineer sphericals for the Camera class to accept them, 
        // OR we just set the target and position directly if the Camera class supports it.
        // Looking at `core/webgl/camera/index.js`, it has a `lookAt(pos, target)` method!
        
        cam.lookAt(this.currentPos, this.currentTarget);
    }
}

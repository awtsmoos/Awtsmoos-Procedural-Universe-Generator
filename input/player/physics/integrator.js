
// B"H
/**
 * @file integrator.js
 * @brief Dynamic transit physics.
 */
import { Vec3 } from '../../../core/math/vec3.js';

export class PlayerPhysicsIntegrator {
    constructor() {
        this.velocity = [0, 0, 0];
        this.accel = 160.0; 
        this.drag = 10.0;
        this.maxSpeed = 22.0;
        this.gravity = 65.0; // Increased to ensure groundedness
        this.jumpImpulse = 26.0;
    }

    /**
     * B"H - Applies horizontal will.
     */
    applyInput(moveDir, dt, onGround) {
        const mult = onGround ? 1.0 : 0.3; // Less air control
        
        this.velocity[0] += moveDir[0] * this.accel * mult * dt;
        this.velocity[2] += moveDir[2] * this.accel * mult * dt;

        // Apply Friction
        const damping = onGround ? this.drag : (this.drag * 0.1);
        this.velocity[0] *= Math.max(0, 1.0 - damping * dt);
        this.velocity[2] *= Math.max(0, 1.0 - damping * dt);

        // Limit Speed
        const hS2 = this.velocity[0]**2 + this.velocity[2]**2;
        if (hS2 > this.maxSpeed**2) {
            const r = this.maxSpeed / Math.sqrt(hS2);
            this.velocity[0] *= r; this.velocity[2] *= r;
        }
    }

    /**
     * B"H - Applies gravity to a weightless soul.
     */
    applyGravity(dt, onGround) {
        if (onGround) {
            // Ground stops downward momentum instantly
            if (this.velocity[1] < 0) this.velocity[1] = 0;
        } else {
            this.velocity[1] -= this.gravity * dt;
            // Termina velocity
            if (this.velocity[1] < -90) this.velocity[1] = -90;
        }
    }

    jump() {
        this.velocity[1] = this.jumpImpulse;
    }
}

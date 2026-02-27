
// B"H
import { PLAYER_CONFIG } from './config.js';

export class PlayerPhysics {
    constructor() {
        this.velocity = [0, 0, 0];
        this.onGround = false;
    }

    applyInput(moveDir, dt) {
        const { acceleration, friction, airResistance, maxSpeed } = PLAYER_CONFIG;
        
        // Acceleration
        const accel = this.onGround ? acceleration : (acceleration * 0.2); 
        this.velocity[0] += moveDir[0] * accel * dt;
        this.velocity[2] += moveDir[2] * accel * dt;

        // Friction
        const damping = this.onGround ? friction : airResistance;
        this.velocity[0] *= Math.max(0, 1.0 - damping * dt);
        this.velocity[2] *= Math.max(0, 1.0 - damping * dt);

        // Cap Horizontal Speed
        const hSpeed = Math.sqrt(this.velocity[0]**2 + this.velocity[2]**2);
        if (hSpeed > maxSpeed) {
            const ratio = maxSpeed / hSpeed;
            this.velocity[0] *= ratio;
            this.velocity[2] *= ratio;
        }
    }

    applyGravity(dt) {
        this.velocity[1] -= PLAYER_CONFIG.gravity * dt;
        this.velocity[1] = Math.max(this.velocity[1], -50.0); // Terminal velocity
    }

    jump() {
        if (this.onGround) {
            this.velocity[1] = PLAYER_CONFIG.jumpForce;
            this.onGround = false;
        }
    }
}

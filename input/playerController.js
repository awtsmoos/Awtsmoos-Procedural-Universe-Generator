
// B"H
/**
 * @file playerController.js
 * @chapter THE UNIFICATION OF MOTION
 */
import { PlayerPhysicsIntegrator } from './player/physics/integrator.js';
import { CollisionResolver } from './player/collision/resolver.js';
import { PlayerAnimationBlender } from './player/animation/blender.js';
import { AyinCamera } from './camera/ayinCamera.js';

export class PlayerController {
    constructor(renderer, inputManager) {
        this.renderer = renderer;
        this.input = inputManager;
        this.physics = new PlayerPhysicsIntegrator();
        this.collision = new CollisionResolver();
        this.animation = new PlayerAnimationBlender(renderer);
        this.camera = new AyinCamera(renderer);

        this.playerObj = null;
        this.rotationY = 0;
        this.onGround = false;
    }

    setPlayerObject(obj) {
        this.playerObj = obj;
        if(obj.keyframes && obj.keyframes[0]) {
            this.rotationY = obj.keyframes[0].rotation[1] || 0;
        }
    }

    update(dt) {
        if (!this.playerObj || !this.input) return;

        const colliders = this.renderer?.systemManager?.rigidBodySystem?.staticColliders ||[];
        const kf = this.playerObj.keyframes[0];
        const oldPos = [...kf.position];
        
        let zIntent = 0;
        const cam = this.renderer.camera;
        const orbit = this.renderer.orbitControls;

        // B"H - THE DISTINCTION: Only steer the player if dragging with the Right Button (2)
        const isRightClickDragging = orbit && orbit.isDragging && orbit.activeButton === 2;

        if (isRightClickDragging) {
            let targetRot = cam.state.alpha + Math.PI;
            while(targetRot - this.rotationY > Math.PI) targetRot -= Math.PI * 2;
            while(targetRot - this.rotationY < -Math.PI) targetRot += Math.PI * 2;
            
            this.rotationY += (targetRot - this.rotationY) * 15.0 * dt;
            // Prevent camera jump by locking its relative offset
            this.camera.lastPlayerRotY = this.rotationY; 

            if (orbit.isDualClicking) zIntent = 1;
        }

        // Standard Keyboard Input (Always Active)
        if (this.input.keys.left) this.rotationY += 3.8 * dt;
        if (this.input.keys.right) this.rotationY -= 3.8 * dt;
        if (this.input.keys.forward) zIntent = 1;
        if (this.input.keys.backward) zIntent = -1;

        const moveDir =[Math.sin(this.rotationY) * zIntent, 0, Math.cos(this.rotationY) * zIntent];

        this.physics.applyInput(moveDir, dt, this.onGround);
        if (this.input.keys.jump && this.onGround) {
            this.physics.jump();
            this.onGround = false;
        }
        this.physics.applyGravity(dt, this.onGround);

        let nextPos =[
            oldPos[0] + this.physics.velocity[0] * dt,
            oldPos[1] + this.physics.velocity[1] * dt,
            oldPos[2] + this.physics.velocity[2] * dt
        ];

        if (colliders.length > 0) {
            const res = this.collision.resolve(oldPos, nextPos, this.physics.velocity, colliders);
            kf.position = res.pos;
            this.onGround = res.grounded;
        } else {
            if (nextPos[1] < 5.3) {
                nextPos[1] = 5.3;
                this.physics.velocity[1] = 0;
                this.onGround = true;
            } else this.onGround = false;
            kf.position = nextPos;
        }

        kf.rotation =[0, this.rotationY, 0];
        this.camera.update(kf.position, this.rotationY, colliders, dt);
        
        const speed = Math.sqrt(this.physics.velocity[0]**2 + this.physics.velocity[2]**2);
        this.animation.update({ speed, onGround: this.onGround, velocityY: this.physics.velocity[1], zIntent }, dt, this.playerObj.id);

        if (kf.position[1] < -350) {
            kf.position =[0, 200, 0];
            this.physics.velocity =[0,0,0];
        }
    }
}


// B"H
/**
 * @file blender.js
 * @brief Dynamic weighting and TIME CONTROL for skeletal states.
 */

export class PlayerAnimationBlender {
    constructor(renderer) {
        this.renderer = renderer;
        this.weights = { walk: 0, fall: 0, idle: 1 };
        this.lerpSpeed = 12.0; 
        
        this.walkTime = 0;
    }

    update(state, dt, playerId) {
        const { speed, onGround, velocityY, zIntent } = state;
        
        let tWalk = 0, tFall = 0, tIdle = 0;

        if (!onGround) {
            tFall = 1.0; 
            tWalk = 0.0;
            tIdle = 0.0;
        } else {
            tFall = 0.0;
            tWalk = Math.min(1.0, speed / 4.0); 
            if (tWalk < 0.1) tWalk = 0;
            tIdle = 1.0 - tWalk;
        }

        this.weights.walk += (tWalk - this.weights.walk) * this.lerpSpeed * dt;
        this.weights.fall += (tFall - this.weights.fall) * this.lerpSpeed * dt;
        this.weights.idle += (tIdle - this.weights.idle) * this.lerpSpeed * dt;

        // B"H - THE TIKKUN OF TIME: Invert zIntent to reverse the flow of the walk cycle!
        // Forward (zIntent=1) becomes -1 (plays backward). Backward (zIntent=-1) becomes 1 (plays forward).
        const direction = (zIntent !== 0) ? -zIntent : -1.0;
        this.walkTime += dt * speed * 0.12 * direction;

        const am = this.renderer.animationManager;
        const config = am.objectAnimations[playerId];
        if (!config) return;

        config.forEach(c => {
            const track = c.track;
            if (track.startsWith('walk_')) {
                c.weight = this.weights.walk;
                c.speed = 0; 
                c.offset = this.walkTime; 
            }
            else if (track.startsWith('idle_')) {
                c.weight = this.weights.idle;
                c.speed = 1.0; 
                c.offset = 0;
            }
            else if (track.startsWith('fall_')) {
                c.weight = this.weights.fall;
                c.speed = 1.0;
                c.offset = 0;
            }
            else if (track.startsWith('jump_')) {
                c.weight = (!onGround && velocityY > 2.0) ? 1.0 : 0.0;
            }
        });
    }
}

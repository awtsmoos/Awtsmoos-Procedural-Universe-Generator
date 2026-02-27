
// B"H
import { PLAYER_CONFIG } from './config.js';
import { Vec3 } from '../../core/math/vec3.js';

export class PlayerCamera {
    constructor(renderer) {
        this.renderer = renderer;
        this.config = PLAYER_CONFIG;
    }

    update(playerPos, rotationY, octree) {
        const cam = this.renderer.camera;
        const s = cam.state;
        
        // Target: Player Head
        const tX = playerPos[0];
        const tY = playerPos[1] + 4.0; // Look at head height
        const tZ = playerPos[2];

        // Smooth Target Follow
        s.target[0] += (tX - s.target[0]) * this.config.camSmooth;
        s.target[1] += (tY - s.target[1]) * this.config.camSmooth;
        s.target[2] += (tZ - s.target[2]) * this.config.camSmooth;
        
        // Rotation Follow (Laggy)
        const desiredAlpha = rotationY + Math.PI; // Behind player
        let alphaDiff = desiredAlpha - s.alpha;
        
        // Normalize angle
        while (alphaDiff > Math.PI) alphaDiff -= Math.PI * 2;
        while (alphaDiff < -Math.PI) alphaDiff += Math.PI * 2;
        
        s.alpha += alphaDiff * 0.05;
        s.beta = 0.25; // Fixed pitch for now
        s.radius = this.config.camDist;

        // Camera Collision (Raycast from target to desired cam pos)
        if (octree) {
            this.preventOcclusion(s, octree);
        }

        s.isDirty = true;
    }

    preventOcclusion(state, octree) {
        // Calculate where camera WANTS to be based on spherical coords
        const eyex = state.target[0] + state.radius * Math.cos(state.beta) * Math.sin(state.alpha);
        const eyey = state.target[1] + state.radius * Math.sin(state.beta);
        const eyez = state.target[2] + state.radius * Math.cos(state.beta) * Math.cos(state.alpha);
        
        const origin = state.target;
        const desiredPos = [eyex, eyey, eyez];
        
        const dir = Vec3.sub(desiredPos, origin);
        const dist = Math.sqrt(Vec3.dot(dir, dir));
        
        if (dist < 0.001) return;

        const normDir = Vec3.scale(dir, 1/dist);
        
        // Raycast from Head to Camera
        const hit = octree.raycast(origin, normDir);
        
        // If we hit something closer than the camera
        if (hit && hit.distance < dist) {
            // Pull camera in, minus a collision radius buffer
            state.radius = Math.max(1.0, hit.distance - this.config.camCollisionRadius);
        }
    }
}

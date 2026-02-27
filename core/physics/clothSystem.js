// B"H
import { ClothObject } from './cloth/clothObject.js';
import { ForceUtils } from './cloth/forces.js';
import { Vec3 } from '../math/vec3.js';
import { handleClothCollisions } from './cloth/clothCollision.js';
import { handleSelfCollision } from './cloth/clothSelfCollision.js';

export class ClothSystem {
    objects = [];
    gravity = [0, -9.8, 0];
    staticColliders = [];
    
    // B"H - Wind is now set by the scene configurator, with a default of none.
    wind = [0, 0, 0]; 
    gustVector = [0, 0, 0];
    gustDuration = 0;
    time = 0;

    constructor() {
        console.log('B"H - ClothSystem: Physics engine online.');
    }

    addClothObject(renderObj, config) {
        const cloth = new ClothObject(renderObj.id, renderObj, config);
        this.objects.push(cloth);
    }
    
    setStaticColliders(colliders) {
        this.staticColliders = colliders || [];
        console.log(`B"H - ClothSystem: Aware of ${this.staticColliders.length} static colliders.`);
    }

    setWind(windVector) {
        const WIND_SCALE = 30.0; // Scale shader wind to physics wind
        if (windVector && Array.isArray(windVector)) {
            this.wind = Vec3.scale(windVector, WIND_SCALE);
        } else {
            this.wind = [0, 0, 0]; // Default to no wind if not provided
        }
        console.log(`B"H - ClothSystem: Wind set to [${this.wind.map(v=>v.toFixed(1)).join(', ')}]`);
    }

    applyGust(vector, duration) {
        this.gustVector = vector;
        this.gustDuration = duration; // Duration in seconds
        console.log(`B"H - ClothSystem: Applying gust [${vector.join(', ')}] for ${duration}s.`);
    }

    update(dt) {
        if (this.objects.length === 0) return;
        this.time += dt;

        if (this.gustDuration > 0) {
            this.gustDuration -= dt;
        }

        let frameDt = Math.min(dt, 0.05); 
        const stepSize = 0.01; 
        let numSteps = Math.floor(frameDt / stepSize);
        numSteps = Math.min(numSteps, 5); // B"H - Reduced for performance

        for (let i = 0; i < numSteps; i++) {
            this.stepPhysics(stepSize);
        }

        this.objects.forEach(cloth => cloth.updateNormals());
    }

    stepPhysics(dt) {
        this.objects.forEach(cloth => {
            ForceUtils.applyGravity(cloth.particles, this.gravity);
            
            // B"H - Apply constant wind from scene
            if (this.wind[0] !== 0 || this.wind[1] !== 0 || this.wind[2] !== 0) {
                 ForceUtils.applyWind(cloth.particles, this.wind, 0.04, this.time);
            }

            // B"H - Apply temporary interactive gust
            if (this.gustDuration > 0) {
                ForceUtils.applyGust(cloth.particles, this.gustVector);
            }

            cloth.integrate(dt);

            // B"H - First pass collision to push particles out of solid matter.
            handleClothCollisions(cloth, this.staticColliders);

            cloth.solveConstraints();

            // B"H - Second pass collision to correct any intersections caused by constraints.
            handleClothCollisions(cloth, this.staticColliders);
            
            // B"H - Final pass for self-preservation.
            handleSelfCollision(cloth);
        });
    }
}

// B"H
/**
 * @file testMarbleScene.js
 * @brief Column of spheres with jittered spawning for natural collision response.
 */
import { generateSpinTrack } from '../../core/animation/keyframeUtils.js';

export const SCENE_DATA = {
    tracks: {
        "orbit": generateSpinTrack(120, 'y', [0, 0, 0], [1, 1, 1])
    },
    camera: {
        initialPosition: [40, 60, 100], 
        target: [0, 10, 0],
        animations: []
    },
    sky: { enabled: true },
    globalShaderVars: {
        uLightDirection: [0.5, 0.8, 0.4],
        uAmbientLightColor: [0.4, 0.4, 0.4],
        uDirectionalLightColor: [1.2, 1.2, 1.1],
    },
    objects: function() {
        const objects = [];
        const bowlSize = 80;
        
        // 1. The Large Container Bowl
        objects.push({
            id: 'marbleContainmentBowl',
            primitive: 'plane',
            parameters: { size: bowlSize, color: [0.2, 0.25, 0.3, 1.0] }, 
            modifiers: [
                { type: 'subdivide', levels: 6 },
                { type: 'sculpt', center: [0,0,0], radius: 60, amount: [0, 45, 0], falloff: 'sharp' }, 
                { type: 'sculpt', center: [0,0,0], radius: 45, amount: [0, -25, 0], falloff: 'smooth' },
                { type: 'colorByHeight', min: -10, max: 25, colorLow: [0.05, 0.08, 0.1, 1], colorHigh: [0.9, 0.9, 1.0, 1] },
                { type: 'smoothNormals' },
                { type: 'makeDoubleSidedGeometry' } 
            ],
            simulation: { type: 'static_collider' },
            shaderVars: { uRoughness: 0.4, uMaterialType: 'reflective', uMetallic: 0.1 },
            keyframes: [{ time: 0, position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] }]
        });
        
        // 2. Marbles - A Jittered Tower of Dropping Spheres
        const marbleCount = 50;
        for (let i = 0; i < marbleCount; i++) {
            // B"H - Added jitter (0.1) to prevent "perfect column" locking
            const x = (Math.random() - 0.5) * 0.2; 
            const z = (Math.random() - 0.5) * 0.2;
            const y = 45.0 + i * 2.2; 
            
            const palette = [
                [1, 0.1, 0.1], [0.1, 1, 0.1], [0.1, 0.3, 1], [1, 1, 0.1],
                [1, 0.1, 1], [0.1, 1, 1], [1, 0.5, 0.0], [0.5, 0.0, 1]
            ];
            const baseColor = palette[i % palette.length];
            const radius = 1.0; 
            
            objects.push({
                id: `marble_v_${i}`, primitive: 'sphere',
                parameters: { radius: radius, widthSegments: 24, heightSegments: 16, smooth: true },
                simulation: { 
                    type: 'rigid_body', 
                    config: { 
                        mass: 6.0, radius: radius, restitution: 0.5, friction: 0.01, 
                        initialPosition: [x, y, z], initialVelocity: [0, -15, 0] 
                    }
                },
                shaderVars: { 
                    uMaterialType: 'reflective', uRoughness: 0.01, uMetallic: 1.0, uBaseColor: baseColor 
                },
                keyframes: []
            });
        }
        
        return objects;
    }
};


// B"H
import { generateSpinTrack } from '../../core/animation/keyframeUtils.js';

export const SCENE_DATA = {
    tracks: {
        "flyover": {
            keyframes: [
                { time: 0, position: [0, 250, 600], rotation: [0, 45, 0], scale: [1,1,1] }, 
                { time: 60, position: [600, 300, 600], rotation: [0, -45, 0], scale: [1,1,1] }
            ]
        }
    },
    camera: {
        initialPosition: [400, 350, 800], 
        target: [600, 250, 600], 
        animations: []
    },
    sky: { enabled: true },
    globalShaderVars: {
        uLightDirection: [0.7, 0.5, 0.4], 
        uAmbientLightColor: [0.3, 0.3, 0.4], 
        uDirectionalLightColor: [1.2, 1.1, 1.0],
        uWindVector: [1.5, 0.1, 0.5] 
    },
    objects: function() {
        const obs = [
            // 1. MASSIVE TERRAIN (2000 x 2000)
            {
                id: 'sculptedTerrain',
                primitive: 'plane',
                parameters: { size: 1.0, color: [0.5, 0.5, 0.5, 1.0] },
                modifiers: [
                    { type: 'scaleMesh', scale: [2000, 1, 2000] },
                    { type: 'subdivide', levels: 7 },
                    { type: 'sculpt', center: [0,0,0], radius: 1500, amount: [0, 15, 0], falloff: 'linear', noise: 0.5 },
                    { type: 'sculpt', center: [600, 0, 600], radius: 400, amount: [0, 280, 0], falloff: 'dome' }, 
                    { type: 'sculpt', center: [-600, 0, 600], radius: 400, amount: [0, 280, 0], falloff: 'sharp' },
                    { type: 'sculpt', center: [600, 0, -600], radius: 450, amount: [0, 220, 0], falloff: 'smooth' },
                    { type: 'sculpt', center: [-600, 0, -600], radius: 400, amount: [0, 300, 0], falloff: 'sharp' },
                    { type: 'sculpt', center: [0, 0, -800], radius: 300, amount: [0, 400, 0], falloff: 'sharp' },
                    { type: 'sculpt', center: [0, 0, 0], radius: 500, amount: [0, -100, 0], falloff: 'smooth' },
                    { type: 'sculpt', center: [600, 0, 600], radius: 80, amount: 250, falloff: 'flatten' },
                    { type: 'colorByHeight', min: -50.0, max: 300.0, colorLow: [0.1, 0.35, 0.1, 1.0], colorHigh: [0.95, 0.95, 1.0, 1.0] },
                    { type: 'smoothNormals' }
                ],
                // B"H - Tagged as static_collider for octree generation
                simulation: { type: 'static_collider' },
                keyframes: [{ time: 0, position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] }]
            },

            // 2. INFINITE OCEAN
            {
                id: 'waterPlane',
                primitive: 'plane',
                parameters: { size: 2000, color: [0.0, 0.3, 0.7, 0.8] }, 
                modifiers: [ { type: 'subdivide', levels: 6 } ],
                shaderVars: { uMaterialType: 'water' },
                keyframes: [{ time: 0, position: [0, 5.0, 0], rotation: [0,0,0], scale: [1,1,1] }]
            }
        ];

        // B"H - Add 3 Large Blocking Cubes for Collision Testing
        obs.push({
            id: 'block_obstacle_1',
            primitive: 'cube',
            parameters: { size: 40, color: [0.8, 0.2, 0.2, 1] },
            simulation: { type: 'static_collider' },
            keyframes: [{ time: 0, position: [600, 270, 600], rotation: [0, 0, 0], scale: [1,1,1] }]
        });

        obs.push({
            id: 'block_obstacle_2',
            primitive: 'cube',
            parameters: { size: 30, color: [0.2, 0.2, 0.8, 1] },
            simulation: { type: 'static_collider' },
            keyframes: [{ time: 0, position: [650, 270, 580], rotation: [0, 0.5, 0], scale: [1,1,1] }]
        });

        obs.push({
            id: 'block_obstacle_3',
            primitive: 'cube',
            parameters: { size: 25, color: [0.2, 0.8, 0.2, 1] },
            simulation: { type: 'static_collider' },
            keyframes: [{ time: 0, position: [550, 270, 620], rotation: [0, 0, 0], scale: [1,1,1] }]
        });

        return obs;
    }
};

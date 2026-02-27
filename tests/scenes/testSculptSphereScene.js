
// B"H
import { generateSpinTrack } from '../../core/animation/keyframeUtils.js';

/**
 * @file testSculptSphereScene.js
 * @brief Demonstrates that sculpting works perfectly on non-flat geometry.
 *        A UV Sphere at a large offset is sculpted with protrusions and craters.
 */
export const SCENE_DATA = {
    tracks: {
        "slowSpin": generateSpinTrack(20, 'y')
    },
    camera: {
        initialPosition: [50, 20, 100],
        target: [50, 5, 50],
    },
    sky: { enabled: true },
    globalShaderVars: {
        uAmbientLightColor: [0.3, 0.3, 0.4],
        uDirectionalLightColor: [1.2, 1.2, 1.1],
        uLightDirection: [0.8, 1.0, 0.5],
    },
    objects: [
        {
            id: 'sculptedSphere',
            primitive: 'uvSphere',
            parameters: { 
                radius: 10, rings: 60, segments: 80, 
                color: [0.8, 0.6, 0.4, 1.0] 
            },
            modifiers: [
                // 1. First, move the sphere far from the origin to prove local sculpting logic
                { type: 'translateMesh', translation: [50, 5, 50] },

                // 2. Sculpt a "mountain" protrusion (Z+)
                { 
                    type: 'sculpt', 
                    center: [50, 5, 60], // On the surface (+Z)
                    radius: 8.0, 
                    amount: [0, 0, 5.0], // Pull Z forward
                    falloff: 'smooth' 
                },

                // 3. Sculpt a "deep crater" (Z-)
                { 
                    type: 'sculpt', 
                    center: [50, 10, 40], // Upper back
                    radius: 6.0, 
                    amount: [0, 0, -8.0], // Push Z inward
                    falloff: 'sharp' 
                },

                // 4. Test multi-axis flattening (Side of sphere)
                { 
                    type: 'sculpt', 
                    center: [60, 5, 50], // Right side
                    radius: 12.0, 
                    amount: { axis: 0, value: 58 }, // Flatten X to 58 (was 60 at edge)
                    falloff: 'flatten' 
                },

                // 5. Organic Noise
                { 
                    type: 'sculpt', 
                    center: [50, 5, 50], 
                    radius: 20.0, 
                    amount: [0.1, 0.1, 0.1], 
                    falloff: 'linear', 
                    noise: 5.0 
                },

                { type: 'smoothNormals' }
            ],
            shaderVars: {
                uMaterialType: 'reflective',
                uBaseColor: [0.8, 0.6, 0.4],
                uMetallic: 0.1,
                uRoughness: 0.4
            },
            keyframes: [{ time: 0, position: [0, 0, 0] }],
            animations: [{ track: 'slowSpin', speed: 1.0 }]
        },
        {
            id: 'ground',
            primitive: 'grid',
            parameters: { size: 200, divisions: 40, color: [0.3, 0.3, 0.3, 1.0] },
            keyframes: [{ time: 0, position: [50, -10, 50] }]
        }
    ]
};

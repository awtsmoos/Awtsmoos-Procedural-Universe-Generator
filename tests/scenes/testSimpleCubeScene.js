
// B"H
import { generateSpinTrack } from '../../core/animation/keyframeUtils.js';

/**
 * @file testSimpleCubeScene.js
 * @brief An absolute baseline scene. A majestic, flawless cube rotating over a pure ground.
 *        Proves the core rendering engine, Lambert shading, and shadows are functioning flawlessly.
 */
export const SCENE_DATA = {
    tracks: {
        "gentleSpin": generateSpinTrack(15, 'y') // A peaceful, 15-second rotation
    },
    camera: {
        initialPosition: [0, 5, 15],
        target: [0, 1.5, 0],
    },
    globalShaderVars: {
        uAmbientLightColor: [0.4, 0.4, 0.45],
        uDirectionalLightColor: [1.2, 1.15, 1.1],
        uLightDirection: [0.6, 1.0, 0.4],
    },
    objects: [
        {
            id: 'majesticCube',
            primitive: 'cube',
            parameters: { size: 2.5 },
            position: [0, 1.5, 0], // Elevated above the ground
            shaderVars: {
                uMaterialType: 'lambert',
                uBaseColor: [0.2, 0.6, 0.9] // Beautiful Azure Blue
            },
            animations: [{ track: "gentleSpin", speed: 1.0 }]
        },
        {
            id: 'groundPlane',
            primitive: 'plane', // B"H - Plane instead of Grid to avoid dense, chaotic wireframes
            parameters: { size: 30 },
            position: [0, 0, 0],
            shaderVars: {
                uMaterialType: 'lambert',
                uBaseColor: [0.3, 0.4, 0.3], // Forest Green
                uTexture: 'tile', // Add a subtle pattern
                uTextureScale: 15.0
            }
        }
    ]
};

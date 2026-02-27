
// B"H
import { generateSpinTrack } from '../../core/animation/keyframeUtils.js';

/**
 * @file testMaterialsScene.js
 * @brief A showcase of high-end metallic materials and universal shadows.
 */
export const SCENE_DATA = {
    tracks: {
        "orbOrbit": generateSpinTrack(20, 'y', [0, 0, 0], [1, 1, 1])
    },
    camera: {
        initialPosition: [0, 10, 25],
        target: [0, 1, 0],
        animations: []
    },
    sky: { enabled: true },
    globalShaderVars: {
        uAmbientLightColor: [0.3, 0.3, 0.35],
        uDirectionalLightColor: [1.3, 1.2, 1.1],
        uLightDirection: [0.8, 1.0, 0.6], 
    },
    objects: [
        {
            id: 'magnificent_tiled_floor',
            primitive: 'plane',
            parameters: { size: 100, color: [1.0, 1.0, 1.0, 1.0] }, 
            shaderVars: { 
                uMaterialType: 'reflective',
                uBaseColor: [0.8, 0.8, 0.8], 
                uTexture: 'tile',
                uTextureScale: 20.0,
                uMetallic: 0.1,
                uRoughness: 0.2,
            },
            keyframes: [{ time: 0, position: [0, -1.0, 0], rotation: [0,0,0], scale: [1,1,1] }]
        },
        
        // Gold Sphere
        {
            id: 'sphereGold',
            primitive: 'sphere',
            parameters: { radius: 2.0, widthSegments: 64, heightSegments: 64, smooth: true },
            shaderVars: { 
                uMaterialType: 'reflective',
                uBaseColor: [1.0, 0.8, 0.2], // 24K Gold
                uMetallic: 1.0, 
                uRoughness: 0.05, 
            },
            keyframes: [{ time: 0, position: [-5, 1.0, 0], rotation: [0,0,0], scale: [1,1,1] }],
            animations: [{ track: "orbOrbit", speed: 1.0 }]
        },

        // Silver Sphere
        {
            id: 'sphereSilver',
            primitive: 'sphere',
            parameters: { radius: 2.0, widthSegments: 64, heightSegments: 64, smooth: true },
            shaderVars: { 
                uMaterialType: 'reflective',
                uBaseColor: [0.95, 0.95, 0.98], // Pure Silver
                uMetallic: 1.0,
                uRoughness: 0.02,
            },
            keyframes: [{ time: 0, position: [0, 1.0, 0], rotation: [0,0,0], scale: [1,1,1] }]
        },

        // Copper Sphere
        {
            id: 'sphereCopper',
            primitive: 'sphere',
            parameters: { radius: 2.0, widthSegments: 64, heightSegments: 64, smooth: true },
            shaderVars: { 
                uMaterialType: 'reflective',
                uBaseColor: [0.9, 0.45, 0.25], // Polished Copper
                uMetallic: 1.0,
                uRoughness: 0.08,
            },
            keyframes: [{ time: 0, position: [5, 1.0, 0], rotation: [0,0,0], scale: [1,1,1] }],
            animations: [{ track: "orbOrbit", speed: 1.0, offset: 10 }] 
        }
    ]
};

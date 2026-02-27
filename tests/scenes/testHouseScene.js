// B"H
import { generateSpinTrack } from '../../core/animation/keyframeUtils.js';

/**
 * @file testHouseScene.js
 * @brief A procedurally generated cottage with GPU-generated textures, 
 *        a dirt road, a cloth flag, and Triplanar Mapping.
 */
export const SCENE_DATA = {
    camera: {
        // B"H - A grand, sweeping view from high above and far away.
        initialPosition: [120, 80, 160],
        target: [0, 4.0, 0], 
        animations: [] 
    },
    sky: { enabled: true },
    globalShaderVars: {
        uAmbientLightColor: [0.5, 0.5, 0.55],
        uDirectionalLightColor: [1.1, 1.05, 0.95], 
        uLightDirection: [0.4, 0.8, 0.6], 
        uWindVector: [0.8, 0.0, 0.3] 
    },
    objects: function() {
        return [
        {
            id: 'dirtGround',
            primitive: 'plane',
            parameters: { size: 15.0, color: [0.4, 0.35, 0.3, 1.0] },
            shaderVars: { uTexture: 'dirt', uTextureScale: 0.2 },
            keyframes: [{ time: 0, position: [0, -1.01, 0], rotation: [0,0,0], scale: [1, 1, 1] }]
        },
        {
            id: 'dirtRoad',
            primitive: 'cube', 
            parameters: { size: 1.0, color: [0.8, 0.7, 0.6, 1.0] }, 
            shaderVars: { uTexture: 'dirt', uTextureScale: 0.5 },
            modifiers: [
                 { type: 'scaleMesh', scale: [1.5, 0.05, 8.0] },
                 { type: 'translateMesh', translation: [0.5, -0.98, 5.0] }
            ],
            keyframes: [{ time: 0, position: [0, 0, 0], rotation: [0,0,0], scale: [1,1,1] }]
        },
        {
            id: 'grassLawn',
            primitive: 'grass',
            parameters: { 
                count: 15000, width: 12, bladeWidth: 0.1, bladeHeight: 0.6,
                colorBottom: [0.1, 0.3, 0.1], colorTop: [0.4, 0.8, 0.2],
                exclusions: [
                    { minX: -0.5, maxX: 1.5, minZ: 0.8, maxZ: 10.0 }, 
                    { minX: -1.2, maxX: 1.2, minZ: -1.2, maxZ: 1.2 } 
                ]
            },
            keyframes: [{ time: 0, position: [0, -1.0, 0], rotation: [0,0,0], scale: [1,1,1] }]
        },
        {
            id: 'proceduralHouse',
            primitive: 'cube',
            parameters: { size: 2.0, color: [0.9, 0.9, 0.9, 1.0] }, 
            shaderVars: { uTexture: 'brick', uTextureScale: 0.5 },
            modifiers: [
                { type: 'subdivide', levels: 1 }, 
                { type: 'translateVertex', face: 8, vertex: 2, translation: [0, 1.0, 0] }, 
                { type: 'translateVertex', face: 8, vertex: 3, translation: [0, 1.0, 0] },
                { type: 'translateVertex', face: 9, vertex: 2, translation: [0, 1.0, 0] },
                { type: 'setFaceColor', face: 8, color: [0.8, 0.3, 0.3, 1.0] },
                { type: 'setFaceColor', face: 9, color: [0.8, 0.3, 0.3, 1.0] },
                { type: 'setFaceColor', face: 10, color: [0.8, 0.3, 0.3, 1.0] },
                { type: 'setFaceColor', face: 11, color: [0.8, 0.3, 0.3, 1.0] },
                { type: 'inset', face: 3, amount: 0.3 }, 
                { type: 'extrude', face: 3, amount: -0.3 }, 
                { type: 'setFaceColor', face: 3, color: [0.2, 0.2, 0.4, 1.0] },
                { type: 'inset', face: 2, amount: 0.3 },
                { type: 'extrude', face: 2, amount: -0.3 },
                { type: 'setFaceColor', face: 2, color: [0.2, 0.2, 0.4, 1.0] },
                { type: 'inset', face: 1, amount: 0.2 }, 
                { type: 'translateVertex', face: 1, vertex: 2, translation: [0, -0.2, 0] },
                { type: 'translateVertex', face: 1, vertex: 3, translation: [0, -0.2, 0] },
                { type: 'extrude', face: 1, amount: -0.6 },
                { type: 'setFaceColor', face: 1, color: [0.3, 0.2, 0.1, 1.0] },
            ],
            keyframes: [{ time: 0, position: [0, 0, 0], rotation: [0,0,0], scale: [1,1,1] }]
        },
        {
            id: 'flagPole',
            primitive: 'cylinder',
            parameters: { radiusTop: 0.05, radiusBottom: 0.05, height: 4.0, radialSegments: 8, color: [0.6, 0.6, 0.6, 1.0] },
            keyframes: [{ time: 0, position: [-1.5, 1.0, 4.0], rotation: [0,0,0], scale: [1,1,1] }]
        },
        {
            id: 'houseFlag',
            primitive: 'plane',
            parameters: { size: 1.0, color: [0.2, 0.2, 0.8, 1.0] },
            doubleSided: true,
            shaderVars: { uTexture: 'cloth', uTextureScale: 1.0 },
            modifiers: [
                { type: 'scaleMesh', scale: [1.5, 1.0, 1.0] },
                { type: 'rotateMesh', axis: 'x', angle: Math.PI / 2 },
                { type: 'translateMesh', translation: [-0.75, 2.8, 4.0] },
                { type: 'subdivide', levels: 3 }
            ],
            simulation: {
                type: 'cloth',
                config: { stiffness: 0.8, mass: 0.2, drag: 0.02, pinFunction: (x, y, z) => x < -1.45 }
            },
            keyframes: [{ time: 0, position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] }]
        }
        ];
    }
};
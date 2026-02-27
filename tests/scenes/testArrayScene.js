
// B"H
import { generateSpinTrack } from '../../core/animation/keyframeUtils.js';

export const SCENE_DATA = {
    tracks: {
        "slowSpin": generateSpinTrack(40, 'y')
    },
    camera: {
        initialPosition: [0, 25, 60],
        target: [0, 5, 0],
    },
    sky: { enabled: true },
    globalShaderVars: {
        uAmbientLightColor: [0.3, 0.3, 0.35],
        uDirectionalLightColor: [1.0, 1.0, 0.9],
        uLightDirection: [0.5, 1.0, 0.5]
    },
    objects: [
        {
            id: 'ground',
            primitive: 'grid',
            parameters: { size: 100, divisions: 50, color: [0.4, 0.4, 0.4, 1.0] },
            position: [0, 0, 0]
        },
        { 
            id: 'cube_array_line',
            primitive: 'cube',
            parameters: { size: 1.2, color: [0.2, 0.6, 1.0, 1.0] },
            position: [-35, 0.6, -20],
            modifiers: [
                { type: 'array', params: { count: 8, offset: [2.0, 0, 0] } }
            ]
        },
        { 
            id: 'circular_columns',
            primitive: 'cylinder',
            parameters: { radiusTop: 0.6, radiusBottom: 0.6, height: 8.0, radialSegments: 16, smooth: true },
            position: [0, 4, -20],
            modifiers: [
                { type: 'array', params: { count: 12, path: { type: 'circle', radius: 10, segments: 64 } }}
            ],
            shaderVars: { uMaterialType: 'reflective', uBaseColor: [0.9, 0.9, 0.9], uMetallic: 0.1, uRoughness: 0.8 }
        },
        { 
            id: 'spiral_stairs',
            primitive: 'cube',
            parameters: { size: 1.0 },
            position: [35, 0.1, -20],
            modifiers: [
                { type: 'scaleMesh', scale: [3, 0.2, 1.5] },
                { type: 'array', params: { 
                    count: 30, 
                    offset: { position: [0, 0.6, 0], rotation: [0, Math.PI / 10, 0] }
                }}
            ],
            shaderVars: { uMaterialType: 'reflective', uBaseColor: [0.7, 0.7, 0.6], uMetallic: 0.2, uRoughness: 0.9 }
        }
    ]
};

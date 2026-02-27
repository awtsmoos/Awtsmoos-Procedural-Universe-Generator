
// B"H
import { generateSpinTrack } from '../../core/animation/keyframeUtils.js';

export const SCENE_DATA = {
    tracks: {
        "camSpin": generateSpinTrack(40, 'y', [0, 0, 0], [1, 1, 1]),
        "stoneMove1": {
            keyframes: [
                { time: 0, position: [10, 0.5, 0], rotation: [0,0,0], scale: [1,1,1] },
                { time: 5, position: [-10, 0.5, 0], rotation: [0,0,0], scale: [1,1,1] },
                { time: 10, position: [10, 0.5, 0], rotation: [0,0,0], scale: [1,1,1] }
            ]
        },
        "stoneMove2": {
            keyframes: [
                { time: 0, position: [0, 0.8, -8], rotation: [0,0,0], scale: [1,0.7,1] },
                { time: 5, position: [0, 0.8, 8], rotation: [0,0,0], scale: [1,0.7,1] },
                { time: 10, position: [0, 0.8, -8], rotation: [0,0,0], scale: [1,0.7,1] }
            ]
        }
    },
    camera: {
        initialPosition: [0, 8, 20],
        target: [0, 0, 0],
        animations: []
    },
    globalShaderVars: {
        uAmbientLightColor: [0.2, 0.4, 0.2], 
        uDirectionalLightColor: [1.0, 0.9, 0.7],
        uLightDirection: [0.3, 1.0, 0.3],
    },
    objects: [
        {
            id: 'groundPlane',
            primitive: 'plane',
            parameters: { size: 50, color: [0.1, 0.25, 0.1, 1.0] },
            keyframes: [{ time: 0, position: [0, 0, 0], rotation: [0,0,0], scale: [1,1,1] }]
        },
        {
            id: 'grassField',
            primitive: 'grass',
            parameters: { 
                count: 50000, 
                width: 40,    
                bladeWidth: 0.15,
                bladeHeight: 1.5,
                colorBottom: [0.0, 0.3, 0.0],
                colorTop: [0.4, 0.8, 0.2]
            },
            keyframes: [{ time: 0, position: [0, 0, 0], rotation: [0,0,0], scale: [1,1,1] }]
        },
        {
            id: 'stone1',
            primitive: 'icosphere',
            parameters: { radius: 1.5, subdivisions: 2, color: [0.4, 0.4, 0.4, 1.0] },
            animations: [{ track: "stoneMove1", speed: 1.0 }]
        },
        {
            id: 'stone2',
            primitive: 'icosphere',
            parameters: { radius: 2.0, subdivisions: 2, color: [0.5, 0.5, 0.5, 1.0] },
            animations: [{ track: "stoneMove2", speed: 1.0 }]
        }
    ]
};

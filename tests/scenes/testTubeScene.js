
// B"H
import { generateSpinTrack } from '../../core/animation/keyframeUtils.js';

export const SCENE_DATA = {
    tracks: {
        "globalSpin": generateSpinTrack(20, 'y', [0, 0, 0], [1, 1, 1])
    },
    camera: {
        initialPosition: [0, 15, 20],
        target: [0, 0, 0],
        animations: []
    },
    globalShaderVars: {
        uAmbientLightColor: [0.4, 0.4, 0.4],
        uDirectionalLightColor: [0.9, 0.9, 0.9],
        uLightDirection: [0.5, 1.0, 0.3],
    },
    objects: [
        {
            id: 'groundPlane',
            primitive: 'grid',
            parameters: { size: 30, divisions: 30, color: [0.3, 0.3, 0.3, 1.0] },
            keyframes: [{ time: 0, position: [0, -2, 0], rotation: [0,0,0], scale: [1,1,1] }]
        },
        
        // 1. Bezier Curve Tube
        {
            id: 'bezierTube',
            primitive: 'tube',
            parameters: {
                radius: 0.3,
                radialSegments: 12,
                color: [0.2, 0.8, 1.0, 1.0],
                // B"H - Bezier Path Definition
                path: {
                    type: 'bezier',
                    points: [
                        [-8, 0, 0],   // P0 Start
                        [-4, 8, 0],   // P1 Control
                        [4, -8, 0],   // P2 Control
                        [8, 0, 0],    // P3 End
                        
                        // Connected Curve
                        [8, 0, 0],    // P0 (Must match prev P3)
                        [12, 8, 5],   // P1
                        [8, 5, 10],   // P2
                        [0, 5, 10]    // P3
                    ]
                }
            },
            keyframes: [{ time: 0, position: [0, 2, -5], rotation: [0,0,0], scale: [1,1,1] }],
            animations: [{ track: "globalSpin", speed: 0.5 }]
        },

        // 2. Extruded Star Shape
        {
            id: 'extrudedStar',
            primitive: 'extrudedShape',
            parameters: {
                depth: 2.0,
                color: [1.0, 0.8, 0.2, 1.0], // Gold
                // Star Polygon Points (XZ plane)
                shape: [
                    [0, 2], [0.5, 0.8], [1.8, 0.8], [0.8, -0.2], 
                    [1.2, -1.5], [0, -0.8], [-1.2, -1.5], [-0.8, -0.2], 
                    [-1.8, 0.8], [-0.5, 0.8]
                ]
            },
            keyframes: [{ time: 0, position: [5, 1, 5], rotation: [0,0,0], scale: [1,1,1] }],
            animations: [{ track: "globalSpin", speed: 1.0 }]
        },

        // 3. Extruded Triangle (Simple)
        {
            id: 'extrudedTriangle',
            primitive: 'extrudedShape',
            parameters: {
                depth: 4.0,
                color: [0.2, 1.0, 0.5, 1.0],
                shape: [[0, 2], [2, -2], [-2, -2]]
            },
            keyframes: [{ time: 0, position: [-6, 2, 5], rotation: [0,0,0], scale: [1,1,1] }],
            animations: [{ track: "globalSpin", speed: -0.5 }]
        },
        
        // 4. Closed Loop Tube (Original Test)
        {
            id: 'knotTube',
            primitive: 'tube',
            parameters: {
                radius: 0.2,
                radialSegments: 8,
                color: [1.0, 0.2, 0.4, 1.0],
                closed: true,
                path: Array.from({length: 60}, (_, i) => {
                    const t = (i / 60) * Math.PI * 2;
                    const x = Math.sin(t) * 3;
                    const z = Math.cos(t) * 3;
                    const y = Math.sin(t * 3);
                    return [x, y, z];
                })
            },
            keyframes: [{ time: 0, position: [0, 5, 0], rotation: [0,0,0], scale: [1,1,1] }],
            animations: [{ track: "globalSpin", speed: -0.8 }]
        }
    ]
};

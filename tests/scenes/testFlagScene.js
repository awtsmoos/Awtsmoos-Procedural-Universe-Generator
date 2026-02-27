
// B"H
import { generateSpinTrack } from '../../core/animation/keyframeUtils.js';

export const SCENE_DATA = {
    tracks: {
        "poleSpin": generateSpinTrack(60, 'y', [0, 0, 0], [1, 1, 1]),
        "spherePath1": {
            keyframes: [
                { time: 0, position: [5, 1.5, 5], rotation: [0,0,0], scale: [1,1,1] },
                { time: 4, position: [-5, 1.5, 2], rotation: [0,0,0], scale: [1,1,1] },
                { time: 8, position: [2, 1.5, -5], rotation: [0,0,0], scale: [1,1,1] },
                { time: 12, position: [5, 1.5, 5], rotation: [0,0,0], scale: [1,1,1] }
            ]
        },
        "spherePath2": {
            keyframes: [
                { time: 0, position: [-3, 1.0, -3], rotation: [0,0,0], scale: [0.7,0.7,0.7] },
                { time: 3, position: [3, 1.0, -3], rotation: [0,0,0], scale: [0.7,0.7,0.7] },
                { time: 6, position: [0, 1.0, 4], rotation: [0,0,0], scale: [0.7,0.7,0.7] },
                { time: 9, position: [-3, 1.0, -3], rotation: [0,0,0], scale: [0.7,0.7,0.7] }
            ]
        }
    },
    camera: {
        initialPosition: [8, 8, 18], 
        target: [0, 5, 0], 
        animations: []
    },
    sky: { enabled: true },
    globalShaderVars: {
        uLightDirection: [0.4, 0.6, 0.7], 
        uAmbientLightColor: [0.3, 0.3, 0.35], 
        uDirectionalLightColor: [1.1, 1.1, 1.0],
        // B"H - Shared Wind Vector for Flag and Grass (X+, slight Y+, Z+)
        uWindVector: [1.0, 0.1, 0.3] 
    },
    objects: function() {
        return [
            // 1. Ground
            {
                id: 'groundPlane',
                primitive: 'plane',
                parameters: { size: 100, color: [0.05, 0.15, 0.05, 1.0] },
                keyframes: [{ time: 0, position: [0, 0, 0], rotation: [0,0,0], scale: [1,1,1] }]
            },
            
            // 2. Interactive Grass Field
            {
                id: 'grassField',
                primitive: 'grass',
                parameters: { 
                    count: 60000, 
                    width: 40,    
                    bladeWidth: 0.12,
                    bladeHeight: 1.8,
                    colorBottom: [0.0, 0.25, 0.0],
                    colorTop: [0.3, 0.7, 0.1]
                },
                keyframes: [{ time: 0, position: [0, 0, 0], rotation: [0,0,0], scale: [1,1,1] }]
            },

            // 3. Flag Pole
            {
                id: 'flagPole',
                primitive: 'cylinder',
                parameters: {
                    radiusTop: 0.15,
                    radiusBottom: 0.2,
                    height: 25.0,
                    radialSegments: 16,
                    color: [0.8, 0.8, 0.85, 1.0],
                    smooth: true
                },
                shaderVars: { 
                    uMaterialType: 'reflective',
                    uBaseColor: [0.9, 0.9, 0.9],
                    uMetallic: 0.8,
                    uRoughness: 0.2
                },
                keyframes: [{ time: 0, position: [0, 12.5, 0], rotation: [0,0,0], scale: [1,1,1] }]
            },
            {
                id: 'poleTopBall',
                primitive: 'sphere',
                parameters: { radius: 0.4, widthSegments: 24, heightSegments: 16, smooth: true },
                shaderVars: { 
                    uMaterialType: 'reflective',
                    uBaseColor: [1.0, 0.85, 0.1],
                    uMetallic: 1.0,
                    uRoughness: 0.1
                },
                keyframes: [{ time: 0, position: [0, 25.0, 0], rotation: [0,0,0], scale: [1,1,1] }]
            },

            // 4. Cloth Flag
            {
                id: 'clothFlag',
                primitive: 'plane',
                parameters: { 
                    size: 1.0, // Base size -0.5 to 0.5
                    color: [0.1, 0.4, 0.9, 1.0] 
                },
                doubleSided: true,
                modifiers: [
                    // A. Scale to Dimension: Width 8, Height 5
                    // Range X: -4 to 4. Range Z: -2.5 to 2.5
                    { type: 'scaleMesh', scale: [8.0, 1.0, 5.0] },
                    // B. Rotate to Vertical (XY Plane)
                    // X stays X (-4 to 4). Z becomes -Y (-2.5 to 2.5).
                    { type: 'rotateMesh', axis: 'x', angle: Math.PI / 2 },
                    // C. Translate to Pole
                    // Left edge (X=-4) needs to be at Pole Radius (0.15 + gap ~0.05 = 0.2)
                    // Offset X = 4.2.
                    // Top edge (Y=2.5) needs to be at Pole Top (25.0)
                    // Offset Y = 25.0 - 2.5 = 22.5.
                    { type: 'translateMesh', translation: [4.2, 22.5, 0] },
                    // Moderate resolution
                    { type: 'subdivide', levels: 4 }
                ],
                simulation: {
                    type: 'cloth',
                    config: {
                        stiffness: 0.9,
                        mass: 0.6,
                        drag: 0.03,
                        // Pin x < 0.5 (Since left edge is at 0.2, this covers the attachment)
                        pinFunction: (x, y, z) => x < 0.5 
                    }
                },
                shaderVars: {
                    uRoughness: 0.6,
                    uMetallic: 0.1
                },
                keyframes: [{ time: 0, position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] }]
            },

            // 5. Heavy Metal Interactors (Spheres)
            {
                id: 'sphereHeavy1',
                primitive: 'icosphere',
                parameters: { radius: 1.2, subdivisions: 2, smooth: true },
                shaderVars: {
                    uMaterialType: 'reflective',
                    uBaseColor: [0.6, 0.6, 0.6],
                    uMetallic: 1.0,
                    uRoughness: 0.2
                },
                animations: [{ track: "spherePath1", speed: 0.5 }]
            },
            {
                id: 'sphereHeavy2',
                primitive: 'icosphere',
                parameters: { radius: 1.0, subdivisions: 2, smooth: true },
                shaderVars: {
                    uMaterialType: 'reflective',
                    uBaseColor: [0.8, 0.5, 0.3], // Copper
                    uMetallic: 0.9,
                    uRoughness: 0.4
                },
                animations: [{ track: "spherePath2", speed: 0.6 }]
            }
        ];
    }
};

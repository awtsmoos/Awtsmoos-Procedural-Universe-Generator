
// B"H
import { generateSpinTrack } from '../../core/animation/keyframeUtils.js';

// Helper to generate modifiers for extruding all side faces of a cylinder
function generateWheelModifiers(radialSegments, extrusionAmount) {
    const modifiers = [];
    
    // In createCylinderMesh, the side faces are generated first.
    // There are 'radialSegments' number of side faces (if heightSegments is 1).
    // They occupy indices 0 to radialSegments-1.
    
    for (let i = 0; i < radialSegments; i++) {
        modifiers.push({
            type: 'extrude',
            face: i, // The index of the face to extrude
            amount: extrusionAmount
        });
        
        // Optional: Color the extruded tips differently
        modifiers.push({
            type: 'setFaceColor',
            face: i, // After extrusion, the 'cap' (tip) keeps the original index
            color: [0.8, 0.3, 0.2, 1.0] // Reddish tips
        });

        // Optional: Scale the tip to make it spikey or gear-like
        modifiers.push({
            type: 'scaleFace',
            face: i,
            amount: 0.8
        });
    }
    return modifiers;
}

const RADIAL_SEGMENTS = 16;

export const SCENE_DATA = {
    tracks: {
        "wheelSpin": generateSpinTrack(10, 'z', [0, 0, 0], [1, 1, 1]),
        "wobble": generateSpinTrack(5, 'x', [0,0,0], [1,1,1])
    },
    camera: {
        initialPosition: [0, 2, 8],
        target: [0, 0, 0],
        animations: []
    },
    globalShaderVars: {
        uAmbientLightColor: [0.3, 0.3, 0.3],
        uDirectionalLightColor: [1.0, 1.0, 0.9],
        uLightDirection: [0.5, 1.0, 1.0],
    },
    objects: [
        {
            id: 'floor',
            primitive: 'grid',
            parameters: { size: 20, color: [0.4, 0.4, 0.4, 1.0] },
            keyframes: [{ time: 0, position: [0, -2, 0], rotation: [0,0,0], scale: [1,1,1] }]
        },
        {
            id: 'proceduralWheel',
            primitive: 'cylinder',
            parameters: {
                radiusTop: 1.5,
                radiusBottom: 1.5,
                height: 0.5, // Thin disk
                radialSegments: RADIAL_SEGMENTS,
                heightSegments: 1,
                color: [0.3, 0.6, 0.9, 1.0], // Blue Core
                smooth: false // Flat shading to see faces better
            },
            modifiers: generateWheelModifiers(RADIAL_SEGMENTS, 0.8),
            keyframes: [{ time: 0, position: [0, 0, 0], rotation: [Math.PI/2, 0, 0], scale: [1,1,1] }],
            animations: [
                { track: "wheelSpin", speed: 1.0 },
                { track: "wobble", speed: 0.2 }
            ]
        }
    ]
};

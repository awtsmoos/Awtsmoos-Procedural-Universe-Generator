
// B"H
import { generateSpinTrack, generateFloatTrack } from '../../core/animation/keyframeUtils.js';

/**
 * @file testDeformScene.js
 * @brief Demonstrates advanced mesh manipulation: Faces, Edges, and now Vertices.
 *        Uses procedural keyframe generation for clean, infinite animations.
 */
export const SCENE_DATA = {
    // B"H - Define reusable tracks using procedural generators
    tracks: {
        "slowSpin": generateSpinTrack(10, 'y', [0,0,0], [1,1,1]),
        "offsetSpin": generateSpinTrack(12, 'y', [-4,0,0], [1,1,1]),
        "rightSpin": generateSpinTrack(15, 'y', [4,0,0], [1,1,1]),
        "topSpin": generateSpinTrack(8, 'y', [0, 4.5, 0], [0.8, 0.8, 0.8]),
        "vertexSpin": generateSpinTrack(20, 'y', [0, -4.5, 0], [1, 1, 1]), // Slower spin for the vertex cube
        "cameraPath": {
            keyframes: [
                { time: 0, position: [8, 8, 12] },
                { time: 15, position: [-8, 10, 12] },
                { time: 30, position: [8, 8, 12] }
            ]
        }
    },
    camera: {
        initialPosition: [8, 8, 12],
        target: [0, 0, 0],
        animations: [ { track: "cameraPath", speed: 0.1 } ]
    },
    globalShaderVars: {
        uAmbientLightColor: [0.2, 0.2, 0.2],
        uDirectionalLightColor: [0.9, 0.9, 0.8],
        uLightDirection: [0.5, 1.0, 0.5],
    },
    objects: [{
        id: 'deformableCube', 
        primitive: 'cube',
        parameters: { size: 2.0, color: [0.6, 0.7, 0.9, 1.0] }, 
        modifiers: [
            { type: 'subdivide', levels: 2 }, 
            { type: 'translateFace', face: 34, direction: [0, 1, 0], amount: 1.2 }, 
            { type: 'setFaceColor', face: 34, color: [1.0, 0.2, 0.2, 1.0] },
            { type: 'translateFace', face: 70, direction: [1, 0, 0], amount: 1.2 },
            { type: 'setFaceColor', face: 70, color: [0.2, 1.0, 0.2, 1.0] },
            { type: 'translateFace', face: 6, direction: [0, 0, 1], amount: 0.8 },
            { type: 'setFaceColor', face: 6, color: [0.2, 0.2, 1.0, 1.0] },
        ],
        animations: [ { track: "slowSpin", speed: 1.0 } ]
    },
    {
        id: 'taperedCube', 
        primitive: 'cube',
        parameters: { size: 2.0, color: [0.9, 0.6, 0.9, 1.0] }, 
        modifiers: [
            { type: 'subdivide', levels: 2 }, 
            { type: 'translateFace', face: 34, direction: [0, 1, 0], amount: 1.5 },
            { type: 'scaleFace', face: 34, amount: 0.4 }, 
            { type: 'setFaceColor', face: 34, color: [1.0, 1.0, 0.2, 1.0] } 
        ],
        animations: [ { track: "offsetSpin", speed: 1.0 } ]
    },
    {
        id: 'twistedCube',
        primitive: 'cube',
        parameters: { size: 2.0, color: [0.4, 0.8, 0.8, 1.0] },
        modifiers: [
            { type: 'subdivide', levels: 2 },
            { type: 'translateFace', face: 34, direction: [1, 1, 0], amount: 1.5 },
            { type: 'scaleFace', face: 34, amount: 0.5 },
            { type: 'rotateFace', face: 34, axis: 'y', angle: Math.PI / 4 },
            { type: 'setFaceColor', face: 34, color: [1.0, 0.5, 0.0, 1.0] }
        ],
        animations: [ { track: "rightSpin", speed: 1.0 } ]
    },
    {
        // B"H - Edge Distorted Cube (Improved)
        // Now scaled less aggressively so it looks like a RIDGE, not a point.
        id: 'edgeDistortedCube',
        primitive: 'cube',
        parameters: { size: 2.0, color: [0.8, 0.8, 0.8, 1.0] }, // Silver
        modifiers: [
            { type: 'subdivide', levels: 2 },
            
            // 1. Translate Edge OUT (Z+)
            { type: 'translateEdge', face: 5, edge: 2, translation: [0, 0, 1.8] },
            
            // 2. Scale Edge to 0.4. (0.1 made it look like a vertex. 0.4 keeps it as a line).
            { type: 'scaleEdge', face: 5, edge: 2, amount: 0.4 },

            // 3. Rotate Edge around Z to give it a diagonal "chisel" look
            { type: 'rotateEdge', face: 5, edge: 2, axis: 'z', angle: -Math.PI / 6 },

            { type: 'setFaceColor', face: 5, color: [1.0, 0.0, 1.0, 1.0] }, // Magenta
        ],
        animations: [ { track: "topSpin", speed: 1.0 } ]
    },
    {
        // B"H - Vertex Distorted Cube (Point Extrusion)
        // This is the true "single point" distortion.
        id: 'vertexDistortedCube',
        primitive: 'cube',
        parameters: { size: 2.0, color: [1.0, 0.8, 0.0, 1.0] }, // Gold
        modifiers: [
            { type: 'subdivide', levels: 2 },

            // Pull a single vertex OUT and UP from a top-ish face
            // Face 34 is usually on top. Vertex 0 is one corner.
            { type: 'translateVertex', face: 34, vertex: 0, translation: [0.5, 2.0, 0.5] },
            
            // Highlight the affected area
            { type: 'setFaceColor', face: 34, color: [1.0, 1.0, 1.0, 1.0] } // White tip
        ],
        animations: [ { track: "vertexSpin", speed: 1.0 } ]
    },
    {
        id: 'floorGrid', 
        primitive: 'grid',
        parameters: { size: 20, divisions: 20, color: [0.4, 0.4, 0.4, 1.0] },
        animations: [] 
    }
    ]
};

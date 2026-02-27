
// B"H
export const SCENE_DATA = {
    animationDuration: 0, // B"H - Static scene
    globalShaderVars: {
        uAmbientLightColor: [0.5, 0.5, 0.5],
        uDirectionalLightColor: [0.8, 0.8, 0.8],
        uLightDirection: [0.5, 1.0, 0.5],
    },
    objects: [
        {
            id: 'floorGrid',
            primitive: 'grid',
            parameters: { size: 20, divisions: 20, color: [0.6, 0.6, 0.6, 1.0] },
            keyframes: [{ time: 0, position: [0, -2, 0], rotation: [0,0,0], scale: [1,1,1] }]
        },
        {
            // Existing extruded mesh (kept as reference)
            id: 'extrudedMesh',
            primitive: 'cube',
            parameters: { size: 2.0, color: [0.3, 0.5, 0.8, 1.0] },
            modifiers: [
                { type: 'subdivide', levels: 2 },
                { type: 'extrude', face: 22, amount: 1.5 },
                { type: 'extrude', face: 45, amount: 0.8 }
            ],
            keyframes: [
                { time: 0, position: [-2,0,0], rotation: [Math.PI/6, -Math.PI/6, 0], scale: [1,1,1] }
            ]
        },
        {
            // B"H - New Cube: Demonstrating Expansion, Inward Extrusion, Twisting, and Tapering
            id: 'complexExtrusionCube',
            primitive: 'cube',
            parameters: { size: 2.0, color: [0.8, 0.5, 0.3, 1.0] },
            modifiers: [
                { type: 'subdivide', levels: 2 },

                // 1. Extrude TOP face UP, then SCALE IT UP (Expansion)
                // Face 34 is roughly central top
                { type: 'extrude', face: 34, amount: 1.0 },
                { type: 'scaleFace', face: 34, amount: 1.8 }, // Scale > 1 expands the face
                { type: 'setFaceColor', face: 34, color: [1.0, 0.8, 0.2, 1.0] }, // Gold top

                // 2. Extrude FRONT face INWARDS (Hole)
                // Face 6 is roughly central front
                { type: 'extrude', face: 6, amount: -0.8 }, // Negative amount goes IN
                { type: 'setFaceColor', face: 6, color: [0.1, 0.0, 0.0, 1.0] }, // Dark inside

                // 3. B"H - Extrude RIGHT face OUT, Scale DOWN, and ROTATE (Twisted Spike)
                { type: 'extrude', face: 70, amount: 1.5 }, // Extrude Out
                { type: 'scaleFace', face: 70, amount: 0.4 }, // Taper to a point
                { type: 'rotateFace', face: 70, axis: 'x', angle: Math.PI / 4 }, // Twist 45 degrees
                { type: 'setFaceColor', face: 70, color: [0.6, 0.2, 0.8, 1.0] }, // Purple

                // 4. B"H - Extrude LEFT face IN, Scale UP (Widened Cave)
                { type: 'extrude', face: 85, amount: -0.5 }, // Extrude In
                { type: 'scaleFace', face: 85, amount: 1.4 }, // Scale Up (expands inside)
                { type: 'setFaceColor', face: 85, color: [0.0, 0.8, 0.9, 1.0] } // Cyan
            ],
            keyframes: [
                { time: 0, position: [2, 0, 0], rotation: [0, -Math.PI/4, 0], scale: [1,1,1] },
                { time: 10, position: [2, 0, 0], rotation: [0, Math.PI * 1.75, 0], scale: [1,1,1] }
            ]
        }
    ]
};

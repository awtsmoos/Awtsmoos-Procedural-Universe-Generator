// B"H
/**
 * @file testBendScene.js
 * @brief This scene manifests a tall pillar that bends gracefully, a divine expression
 *        of structure yielding to flow, made possible by vertex shader deformation.
 */
export const SCENE_DATA = {
    camera: {
        initialPosition: [0, 8, 15],
        target: [0, 1, 0], // B"H - Lowered to focus on the new, shorter pole's center.
    },
    sky: { enabled: true },
    globalShaderVars: {
        uAmbientLightColor: [0.3, 0.3, 0.4],
        uDirectionalLightColor: [1.0, 1.0, 0.9],
        uLightDirection: [0.8, 1.0, 0.5],
    },
    objects: [
        {
            id: 'bendingPole',
            primitive: 'cube',
            parameters: { 
                size: 1.0,
                color: [0.8, 0.8, 0.9, 1.0]
            },
            modifiers: [
                // B"H - A grounded and harmonious form.
                { type: 'scaleMesh', scale: [1.5, 2, 1.5] },
                
                // B"H - Increased subdivisions for a perfectly smooth 90-degree bend.
                { type: 'subdivide', levels: 5 }
            ],
            shaderVars: {
                // B"H - This new shader variable enables the bending animation in the vertex shader.
                bendAnimation: {
                    speed: 0.7,
                    // B"H - Amplitude increased for a full 90-degree bend.
                    amplitude: 5.0,
                    direction: [1, 0], // Bend along the X axis only
                    // B"H - The base of the form is now at -1.0 before translation.
                    baseHeight: -1.0
                }
            },
            // B"H - Y position slightly elevated to prevent z-fighting with the ground grid.
            keyframes: [ { time: 0, position: [0, 1.01, 0], rotation: [0,0,0], scale: [1,1,1] } ]
        },
        {
            id: 'ground',
            primitive: 'grid',
            parameters: { size: 20, divisions: 20, color: [0.4, 0.4, 0.4, 1.0] },
            keyframes: [{ time: 0, position: [0, 0, 0], rotation: [0,0,0], scale: [1,1,1] }]
        }
    ]
};

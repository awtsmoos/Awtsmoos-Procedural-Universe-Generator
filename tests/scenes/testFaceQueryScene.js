
// B"H
/**
 * @file testFaceQueryScene.js
 * @brief Demonstrates procedural face selection and extrusion using spatial queries.
 */
export const SCENE_DATA = {
    camera: {
        initialPosition: [0, 5, 12],
        target: [0, 0, 0],
    },
    globalShaderVars: {
        uAmbientLightColor: [0.4, 0.4, 0.4],
        uDirectionalLightColor: [1.2, 1.1, 1.0],
        uLightDirection: [0.5, 1.0, 0.5],
    },
    objects: [
        {
            id: 'queryExtrudeTest',
            primitive: 'cube',
            parameters: { size: 2.0, color: [0.2, 0.6, 1.0, 1.0] },
            modifiers: [
                { type: 'subdivide', levels: 2 }, // 4x4 grid per face
                
                // Extrude Top Center
                { type: 'extrudeFaces', params: { query: { closestTo: [0, 1, 0], normalDot: [0, 1, 0], count: 4 }, distance: 1.0, scale: 0.6 } },
                
                // Extrude Front Center
                { type: 'extrudeFaces', params: { query: { closestTo: [0, 0, 1], normalDot: [0, 0, 1], count: 4 }, distance: 1.5, scale: 0.4 } },

                // Extrude Right Center
                { type: 'extrudeFaces', params: { query: { closestTo: [1, 0, 0], normalDot: [1, 0, 0], count: 4 }, distance: 1.2, scale: 0.5 } }
            ],
            shaderVars: {
                uMaterialType: 'lambert'
            },
            position: [0, 1, 0],
            rotation: [0, -Math.PI/6, 0]
        },
        {
            id: 'ground',
            primitive: 'plane', // B"H - A pure quad, no more dense gray lines in wireframe mode.
            parameters: { size: 30, color: [0.5, 0.5, 0.5, 1.0] },
            shaderVars: { uMaterialType: 'lambert' },
            position: [0, -0.01, 0]
        }
    ]
};

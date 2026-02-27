
// B"H
/**
 * @file testExtremeMacroScene.js
 * @brief An unbelievable demonstration of purely JSON-driven recursive procedural generation.
 *        Using Tags and Macro Loops to grow a twisted, branching fractal horn from a single cube.
 *        Calibrated for stable RAM usage.
 */
export const SCENE_DATA = {
    camera: {
        initialPosition: [0, 15, 35],
        target: [0, 8, 0],
    },
    globalShaderVars: {
        uAmbientLightColor: [0.15, 0.15, 0.2],
        uDirectionalLightColor: [1.2, 1.0, 0.8],
        uLightDirection: [0.8, 1.0, 0.5],
    },
    objects: [
        {
            id: 'fractalHorn',
            primitive: 'cube',
            parameters: { size: 1.0, color: [0.2, 0.7, 0.9, 1.0] },
            position: [0, 0, 0],
            modifiers: [
                { type: 'scaleMesh', scale: [3.0, 0.5, 3.0] },
                { type: 'tagFaces', params: { tag: 'cursor', query: { closestTo: [0, 0.25, 0], normalDot: [0, 1, 0], count: 1 } } },
                
                {
                    type: 'loop',
                    iterations: 15, // B"H - Reduced from 30 to preserve harmony
                    modifiers: [
                        { 
                            type: 'extrudeFaces', 
                            params: { 
                                query: { tag: 'cursor' }, 
                                distance: 0.8, 
                                scale: 0.92, 
                                rotation: [0.05, 0.2, 0.05], 
                                assignCapTag: 'cursor', 
                                assignSideTag: 'trunk_side', 
                                clearTags: true 
                            } 
                        }
                    ]
                },
                
                { type: 'tagFaces', params: { tag: 'branch_cursor_1', query: { tag: 'trunk_side', closestTo: [3, 5, 0], count: 1 } } },
                { type: 'tagFaces', params: { tag: 'branch_cursor_2', query: { tag: 'trunk_side', closestTo: [-3, 8, 0], count: 1 } } },
                { type: 'tagFaces', params: { tag: 'branch_cursor_3', query: { tag: 'trunk_side', closestTo: [0, 10, 2], count: 1 } } },
                
                {
                    type: 'loop',
                    iterations: 8, // B"H - Reduced from 15 to preserve harmony
                    modifiers: [
                        { 
                            type: 'extrudeFaces', 
                            params: { 
                                query: { tag: 'branch_cursor_1' }, 
                                distance: 0.6, scale: 0.85, rotation: [0.1, -0.3, 0], 
                                assignCapTag: 'branch_cursor_1', clearTags: true 
                            } 
                        },
                        { 
                            type: 'extrudeFaces', 
                            params: { 
                                query: { tag: 'branch_cursor_2' }, 
                                distance: 0.6, scale: 0.85, rotation: [-0.1, 0.3, 0], 
                                assignCapTag: 'branch_cursor_2', clearTags: true 
                            } 
                        },
                        { 
                            type: 'extrudeFaces', 
                            params: { 
                                query: { tag: 'branch_cursor_3' }, 
                                distance: 0.6, scale: 0.85, rotation: [0.2, 0.1, -0.2], 
                                assignCapTag: 'branch_cursor_3', clearTags: true 
                            } 
                        }
                    ]
                }
            ],
            shaderVars: {
                uMaterialType: 'lambert',
                uBaseColor: [0.9, 0.9, 0.9]
            }
        },
        {
            id: 'ground',
            primitive: 'plane',
            parameters: { size: 60, color: [0.3, 0.3, 0.3, 1.0] },
            shaderVars: { uMaterialType: 'lambert', uBaseColor: [0.1, 0.1, 0.1] },
            position: [0, -0.5, 0]
        }
    ]
};

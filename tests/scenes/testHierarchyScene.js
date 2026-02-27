// B"H
/**
 * @file testHierarchyScene.js
 * @brief This scene manifests a parent cube with several child cubes,
 *        demonstrating hierarchical transformations and object relationships.
 *        The parent animates through space, rotation, and scale, while children
 *        perform their own local animations, all relative to their parent,
 *        a profound reflection of the Awtsmoos' intricate order of creation.
 */
export const SCENE_DATA = {
    animationDuration: 15.0, // B"H - Duration for the parent's grand dance
    globalShaderVars: {
        uAmbientLightColor: [0.1, 0.1, 0.1], // B"H - Subtle ambient illumination
        uDirectionalLightColor: [1.0, 1.0, 0.9], // B"H - Bright directional light, almost white
        uLightDirection: [0.5, 0.8, 0.7], // B"H - Light coming from top-front-right
    },
    objects: [{
        id: 'parentCube', // B"H - The progenitor, the parent in this divine lineage
        primitive: 'cube',
        parameters: { size: 1.5 }, // B"H - A modest size for the parent
        keyframes: [
            // B"H - Parent's animation: a journey through existence
            { time: 0, position: [0,0,0], rotation: [0,0,0], scale: [1,1,1] },
            { time: 5, position: [2,1,0], rotation: [Math.PI/2, Math.PI/4, 0], scale: [1.2,1.2,1.2] },
            { time: 10, position: [-2,0,-1], rotation: [Math.PI, -Math.PI/2, Math.PI/3], scale: [0.7,0.7,0.7] },
            { time: 15, position: [0,0,0], rotation: [Math.PI*2, Math.PI*2, Math.PI*2], scale: [1,1,1] } // B"H - Returns to origin, completing a cycle
        ],
        children: [ // B"H - The offspring, moving relative to the parent's form
            {
                id: 'child1',
                primitive: 'cube',
                parameters: { size: 0.5, color: [0.9, 0.1, 0.1, 1.0] }, // B"H - A vibrant red child
                modifiers: [
                    { type: 'subdivide', levels: 1 }, // B"H - Subdivided for finer detail
                    { type: 'extrude', face: 0, amount: 0.3 } // B"H - Extruding the front face, a subtle protrusion
                ],
                keyframes: [ // B"H - Local animation relative to its parent
                    { time: 0, position: [1.0, 0.0, 0.0], rotation: [0,0,0], scale: [1,1,1] },
                    { time: 7.5, position: [1.5, 0.5, 0.5], rotation: [0, Math.PI, 0], scale: [0.8,0.8,0.8] },
                    { time: 15, position: [1.0, 0.0, 0.0], rotation: [Math.PI*2,Math.PI*2,Math.PI*2], scale: [1,1,1] }
                ]
            },
            {
                id: 'child2',
                primitive: 'cube',
                parameters: { size: 0.7, color: [0.1, 0.9, 0.1, 1.0] }, // B"H - A flourishing green child
                modifiers: [
                    { type: 'subdivide', levels: 2 }, // B"H - More intricate subdivision
                    { type: 'extrude', face: 1, amount: 0.4 }, // B"H - Extruding the back face, a hidden emergence
                    { type: 'extrude', face: 50, amount: 0.6 } // B"H - Another extrusion, manifesting complex forms
                ],
                keyframes: [ // B"H - Local animation relative to its parent
                    { time: 0, position: [0.0, 1.0, 0.0], rotation: [0,0,0], scale: [1,1,1] },
                    { time: 7.5, position: [0.5, 1.5, 0.5], rotation: [Math.PI/2, 0, Math.PI/2], scale: [1.2,1.2,1.2] },
                    { time: 15, position: [0.0, 1.0, 0.0], rotation: [Math.PI*2,Math.PI*2,Math.PI*2], scale: [1,1,1] }
                ]
            },
            {
                id: 'child3',
                primitive: 'cube',
                parameters: { size: 0.4, color: [0.9, 0.9, 0.1, 1.0] }, // B"H - A radiant yellow child
                modifiers: [
                    { type: 'extrude', face: 2, amount: 0.7 } // B"H - Extruding the top face, reaching upwards
                ],
                keyframes: [ // B"H - Local animation relative to its parent
                    { time: 0, position: [-1.0, 0.0, 0.0], rotation: [0,0,0], scale: [1,1,1] },
                    { time: 7.5, position: [-1.5, -0.5, 0.5], rotation: [-Math.PI/2, Math.PI, -Math.PI/4], scale: [0.9,0.9,0.9] },
                    { time: 15, position: [-1.0, 0.0, 0.0], rotation: [Math.PI*2,Math.PI*2,Math.PI*2], scale: [1,1,1] }
                ]
            }
        ]
    },
    {
        id: 'floorGrid', // B"H - A stable foundation for the unfolding drama
        primitive: 'grid',
        parameters: { size: 20, divisions: 20, color: [0.6, 0.6, 0.6, 1.0] },
        keyframes: [{ time: 0, position: [0, -2, 0], rotation: [0,0,0], scale: [1,1,1] }]
    }
    ]
};
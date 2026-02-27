// B"H
/**
 * @file testSkinningScene.js
 * @brief This scene demonstrates a true skeletal animation system. A cylinder mesh
 *        is deformed by an internal, animated five-bone skeleton, with vertex
 *        influences calculated and applied on the GPU for a smooth, organic bend.
 */

export const SCENE_DATA = {
    // B"H - Refined animation with more bend towards the tip for a natural motion.
    tracks: {
        "bend_base": {
             keyframes: [
                 { time: 0, rotation: [0, 0, 0] },
                 { time: 2, rotation: [0, 0, 0.35] }, // Less bend at the base
                 { time: 4, rotation: [0, 0, 0] },
             ]
        },
        "bend_tip": {
             keyframes: [
                 { time: 0, rotation: [0, 0, 0] },
                 { time: 2, rotation: [0, 0, 0.6] }, // More bend at the tip
                 { time: 4, rotation: [0, 0, 0] },
             ]
        }
    },
    camera: {
        initialPosition: [0, 4, 12],
        target: [0, 2, 0],
    },
    sky: { enabled: true },
    globalShaderVars: {
        uAmbientLightColor: [0.3, 0.3, 0.4],
        uDirectionalLightColor: [1.0, 1.0, 0.9],
        uLightDirection: [0.8, 1.0, 0.5],
    },
    objects: [
        {
            id: 'skinned_pole',
            primitive: 'cylinder',
            parameters: { 
                radiusTop: 0.5,
                radiusBottom: 0.5,
                height: 5.0,
                radialSegments: 16,
                heightSegments: 40, 
                color: [0.8, 0.8, 0.9, 1.0]
            },
            skeleton: {
                bones: [
                    { id: 'bone_root', parent: null, position: [0, -2.5, 0] },
                    { id: 'bone_1', parent: 'bone_root', position: [0, 1.0, 0] },
                    { id: 'bone_2', parent: 'bone_1',    position: [0, 1.0, 0] },
                    { id: 'bone_3', parent: 'bone_2',    position: [0, 1.0, 0] },
                    { id: 'bone_4', parent: 'bone_3',    position: [0, 1.0, 0] }
                ]
            },
            modifiers: [
                { type: 'skinning' }
            ],
            // B"H - Refined animation: less bend at base, more at tip, with phase offset.
            animations: [
                { boneId: 'bone_1', track: 'bend_base', speed: 1.0, offset: 0.0 },
                { boneId: 'bone_2', track: 'bend_base', speed: 1.0, offset: 0.2 },
                { boneId: 'bone_3', track: 'bend_tip',  speed: 1.0, offset: 0.4 },
                { boneId: 'bone_4', track: 'bend_tip',  speed: 1.0, offset: 0.6 }
            ],
            // B"H - This transform now correctly positions the entire skinned object.
            keyframes: [ { time: 0, position: [0, 2.51, 0], rotation: [0,0,0], scale: [1,1,1] } ]
        },
        {
            id: 'ground',
            primitive: 'plane',
            parameters: { size: 40, color: [0.3, 0.3, 0.3, 1.0] },
            keyframes: [{ time: 0, position: [0, -0.01, 0], rotation: [0,0,0], scale: [1,1,1] }]
        }
    ]
};
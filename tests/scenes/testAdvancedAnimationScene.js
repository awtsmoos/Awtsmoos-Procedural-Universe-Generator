
// B"H
/**
 * @file testAdvancedAnimationScene.js
 * @brief Demonstration of cross-fading animations, IK targeting, and constraints.
 */
export const SCENE_DATA = {
    tracks: {
        "idle_breathing": { keyframes: [
            { time: 0, rotation: [0, 0, 0] },
            { time: 1.5, rotation: [0.1, 0, 0] },
            { time: 3.0, rotation: [0, 0, 0] }
        ]},
        "walk_swing": { keyframes: [
            { time: 0, rotation: [0, 0, -0.4] },
            { time: 1.0, rotation: [0, 0, 0.4] },
            { time: 2.0, rotation: [0, 0, -0.4] }
        ]},
        "reach_target": { keyframes: [
            { time: 0, position: [5, 2, 5] },
            { time: 5, position: [-5, 8, 5] },
            { time: 10, position: [5, 2, 5] }
        ]}
    },
    camera: { initialPosition: [12, 10, 20], target: [0, 5, 0] },
    sky: { enabled: true },
    globalShaderVars: {
        uAmbientLightColor: [0.3, 0.3, 0.35],
        uDirectionalLightColor: [1.1, 1.1, 1.0],
        uLightDirection: [0.5, 1.0, 0.5]
    },
    objects: function() {
        return [
            {
                id: 'advanced_character',
                primitive: 'cylinder',
                parameters: { 
                    radiusTop: 0.6, radiusBottom: 0.6, height: 10, 
                    radialSegments: 16, heightSegments: 40, color: [0.7, 0.8, 0.9, 1.0] 
                },
                skeleton: {
                    bones: [
                        { id: 'hip_root', parent: null, position: [0, -5, 0] },
                        { id: 'spine_1', parent: 'hip_root', position: [0, 2.5, 0] },
                        { id: 'spine_2', parent: 'spine_1', position: [0, 2.5, 0] },
                        { id: 'neck', parent: 'spine_2', position: [0, 2.5, 0] },
                        { id: 'hand_effector', parent: 'neck', position: [0, 2.5, 0] }
                    ]
                },
                modifiers: [ { type: 'skinning' } ],
                animations: [
                    // B"H - Blend breathing (0.3) with a swing (0.7)
                    { boneId: 'spine_1', track: 'idle_breathing', speed: 0.8, weight: 0.3 },
                    { boneId: 'spine_1', track: 'walk_swing', speed: 1.2, weight: 0.7 }
                ],
                keyframes: [{ time: 0, position: [0, 5, 0] }]
            },
            {
                id: 'ik_target_visual',
                primitive: 'cube',
                parameters: { size: 0.5, color: [1, 0, 0, 1] },
                animations: [ { track: 'reach_target', speed: 1.0 } ]
            },
            {
                id: 'ground_plate',
                primitive: 'grid',
                parameters: { size: 40, divisions: 20, color: [0.4, 0.4, 0.4, 1] },
                keyframes: [{ time: 0, position: [0, -0.01, 0] }]
            }
        ];
    }
};


// B"H
/**
 * @file testEyeScene.js
 * @brief This scene manifestations two synchronized eyes tracking a target box.
 */
import { createEyeGroup } from '../../core/components/eye/eyeGroup.js';

export const SCENE_DATA = {
    tracks: {
        "blink_top": { keyframes: [ 
            { time: 0, rotation: [-0.35, 0, 0] }, { time: 3.8, rotation: [-0.35, 0, 0] }, 
            { time: 3.9, rotation: [0, 0, 0] }, { time: 4.0, rotation: [-0.35, 0, 0] } 
        ] },
        "blink_bottom": { keyframes: [ 
            { time: 0, rotation: [0.35, 0, 0] }, { time: 3.8, rotation: [0.35, 0, 0] }, 
            { time: 3.9, rotation: [0, 0, 0] }, { time: 4.0, rotation: [0.35, 0, 0] } 
        ] },
        // B"H - The Target Box's path for testing tracking
        "target_path": { keyframes: [
            { time: 0,  position: [-5, 0, 8] },
            { time: 4,  position: [5, 2, 8] },
            { time: 8,  position: [0, -3, 8] },
            { time: 12, position: [-5, 0, 8] }
        ]}
    },
    camera: { initialPosition: [0, 2, 12], target: [0, 0, 0] },
    sky: { enabled: true },
    globalShaderVars: { 
        uAmbientLightColor: [0.4, 0.4, 0.5], 
        uDirectionalLightColor: [1.2, 1.2, 1.1], 
        uLightDirection: [0.5, 1.0, 0.5] 
    },
    objects: function() {
        // B"H - Define the Ocular System
        const eyeSystem = createEyeGroup({
            id: 'linked_eyes',
            eyes: [
                { pos: [-1.6, 0, 0] }, // Left
                { pos: [1.6, 0, 0] }   // Right
            ],
            targetPath: SCENE_DATA.tracks.target_path.keyframes,
            irisColor: [0.1, 0.4, 0.8] // Unified Sapphire Blue
        }, SCENE_DATA.tracks);

        return [
            ...eyeSystem,
            
            // B"H - The Target Box to track
            {
                id: 'target_box',
                primitive: 'cube',
                parameters: { size: 0.5, color: [1, 0.1, 0.1, 1] }, // Bright Red
                animations: [ { track: 'target_path', speed: 1.0 } ]
            },
            
            // Stable foundation Grid
            {
                id: 'foundation',
                primitive: 'grid',
                parameters: { size: 30, divisions: 15, color: [0.3, 0.3, 0.35, 1] },
                keyframes: [ { time: 0, position: [0, -3, 0] } ]
            }
        ];
    }
};

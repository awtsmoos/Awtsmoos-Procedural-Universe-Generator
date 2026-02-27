
// B"H
/**
 * @file testJawScene.js
 * @brief Stable split-jaw head with independent nose and synchronized tracking eyes.
 */
import { createEyeGroup } from '../../core/components/eye/eyeGroup.js';
import { createSplitHeadGeometry, CUT_LEVEL_Y, HINGE_Z, EYE_X } from './utils/headGen.js';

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
        "gaze_target": { keyframes: [
            { time: 0, position: [0, 2, 18] }, { time: 5, position: [-8, 4, 15] },
            { time: 10, position: [8, 0, 12] }, { time: 15, position: [0, 2, 18] }
        ]},
        "jaw_rotate": { keyframes: [
            { time: 0.0, rotation: [0, 0, 0] }, 
            { time: 1.5, rotation: [0.35, 0, 0] }, 
            { time: 3.0, rotation: [0, 0, 0] },   
            { time: 5.0, rotation: [0, 0, 0] }    
        ]}
    },
    camera: { initialPosition: [0, 4, 24], target: [0, 2, 0] },
    sky: { enabled: true },
    globalShaderVars: {
        uAmbientLightColor: [0.4, 0.4, 0.45],
        uDirectionalLightColor: [1.15, 1.1, 1.0],
        uLightDirection: [0.6, 0.8, 0.5]
    },
    objects: function() {
        const tracks = SCENE_DATA.tracks;
        const eyes = createEyeGroup({
            id: 'ocular_system',
            eyes: [ { pos: [-EYE_X, 0.5, 3.2] }, { pos: [EYE_X, 0.5, 3.2] } ],
            targetPath: tracks.gaze_target.keyframes
        }, tracks);

        const { skullMesh, jawMesh, noseMesh } = createSplitHeadGeometry();
        const skinShader = { uMaterialType: 'skin', uBaseColor: [0.94, 0.76, 0.64] };
        const headPos = [0, 2.0, 0];

        return [
            {
                id: 'head_container',
                primitive: 'none', 
                ...skullMesh, 
                shaderVars: skinShader,
                keyframes: [{ time: 0, position: headPos }],
                children: [
                    ...eyes,
                    // B"H - Nose is now a separate child, ensuring stable manifesting.
                    {
                        id: 'autonomous_nose',
                        primitive: 'none',
                        ...noseMesh,
                        shaderVars: skinShader,
                        keyframes: [{ time: 0, position: [0, 0, 0] }]
                    },
                    {
                        id: 'hinged_jaw',
                        primitive: 'none',
                        ...jawMesh, 
                        shaderVars: skinShader,
                        keyframes: [{ time: 0, position: [0, CUT_LEVEL_Y, HINGE_Z] }],
                        animations: [ { track: 'jaw_rotate', speed: 1.0 } ]
                    }
                ]
            },
            {
                id: 'tracking_visual', primitive: 'cube', parameters: { size: 0.5, color: [1, 0, 0, 1] },
                animations: [ { track: 'gaze_target', speed: 1.0 } ]
            }
        ];
    }
};

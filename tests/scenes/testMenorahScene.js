// B"H
import { generateSpinTrack } from '../../core/animation/keyframeUtils.js';
import { createMenorahAssembly } from './menorah/index.js';

/**
 * @file testMenorahScene.js
 * @brief This scene manifests a complete Menorah model by invoking the unified assembly component.
 */
export const SCENE_DATA = {
    tracks: {},
    camera: {
        initialPosition: [0, 8, 25],
        target: [0, 6, 0],
    },
    sky: { enabled: true },
    globalShaderVars: {
        uAmbientLightColor: [0.4, 0.3, 0.2],
        uDirectionalLightColor: [1.0, 0.9, 0.8],
        uLightDirection: [0.5, 1.0, 0.5]
    },
    objects: function() {
        
        // B"H - Manifest the single, unified Menorah object.
        const menorah = createMenorahAssembly();

        return [
            menorah,
            {
                id: 'ground', primitive: 'plane', parameters: { size: 40 },
                shaderVars: { uMaterialType: 'reflective', uBaseColor: [0.1, 0.1, 0.1], uMetallic: 0, uRoughness: 1.0 },
                keyframes: [{ time: 0, position: [0, -0.01, 0] }]
            }
        ];
    }
};
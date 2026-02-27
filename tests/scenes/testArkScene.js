// B"H
/**
 * @file testArkScene.js
 * @brief This scene manifests a procedural and animated model of the Ark of the Covenant
 *        by invoking the self-contained ark assembly component.
 */
import { createArkAssembly } from '../../core/components/ark/index.js';

// B"H - Generate the complete Ark object and its required animation tracks from the modular component.
const { root: arkObject, tracks: arkTracks } = createArkAssembly({ h: 1.0, position: [0, 0, 0] });

export const SCENE_DATA = {
    tracks: {
        // B"H - The animation tracks are now provided by the ark component itself,
        // ensuring the animation is perfectly synchronized with the generated geometry.
        ...arkTracks
    },
    camera: { initialPosition: [8, 5, 8], target: [0, 0, 0] },
    sky: { enabled: true },
    globalShaderVars: {
        uAmbientLightColor: [0.3, 0.3, 0.35],
        uDirectionalLightColor: [1.0, 1.0, 0.9],
        uLightDirection: [0.5, 1.0, 0.5]
    },
    objects: [
        // B"H - The entire Ark is now placed into the scene as a single, complete object.
        arkObject,
        // B"H - A ground plane to provide context and receive shadows.
        { 
            id: 'ground', 
            primitive: 'grid', 
            parameters: {size: 30, divisions: 30}, 
            keyframes: [{time: 0, position: [0, -1.5 * 1.0 / 2 - 0.5, 0]}] 
        }
    ]
};

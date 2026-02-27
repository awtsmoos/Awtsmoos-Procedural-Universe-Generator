// B"H
/**
 * @file testTreeScene.js
 * @brief Arboretum with lush grass and varied tree species. 
 *        Objects are pre-generated to ensure SCENE_DATA is purely data.
 */
import { generateSpinTrack } from '../../core/animation/keyframeUtils.js';
import { generateArboretumObjects } from './utils/arboretumGenerator.js';

// B"H - The generation of form is now encapsulated, allowing this scroll to focus on the pure definition of the scene.
const preGeneratedObjects = generateArboretumObjects();

export const SCENE_DATA = {
    tracks: {
        "spin": generateSpinTrack(60, 'y')
    },
    camera: { 
        initialPosition: [0, 40, 90], 
        target: [0, 15, 0] 
    },
    sky: { enabled: true },
    globalShaderVars: {
        uAmbientLightColor: [0.5, 0.5, 0.6], 
        uDirectionalLightColor: [1.3, 1.2, 1.1], 
        uLightDirection: [0.4, 0.8, 0.6],
        uWindVector: [1.5, 0.1, 0.5] 
    },
    objects: preGeneratedObjects
};
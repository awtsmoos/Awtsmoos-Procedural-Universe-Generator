
// B"H
import { HUMAN_SKELETON_DATA } from './skeletonData.js';
import { HUMAN_MODIFIER_SEQUENCE } from './modifiers/index.js';

export function createRiggedHuman(id) {
    console.log(`B"H - humanGenerator: Manifesting unified being '${id}' according to the Sacred Sequence.`);
    
    return {
        id,
        primitive: 'cube',
        parameters: { size: 1.0 },
        skeleton: HUMAN_SKELETON_DATA,
        // B"H - The entire creation process is now governed by the holy order.
        modifiers: HUMAN_MODIFIER_SEQUENCE,
        position: [0, 0, 0], 
        shaderVars: { uMaterialType: 'lambert' }
    };
}


// B"H
/**
 * @file armMod.js
 * @brief Logic for manifesting the reach of the arms, now guaranteed to be a part of the whole.
 */

export const ARM_MODS =[
    // Query is now on the subdivided mesh, ensuring a good circular selection.
    { 
        type: 'tagFaces', 
        params: { 
            tag: 'arm_l_root', 
            query: { closestTo: [-0.8, 1.3, 0], normalDot:[-1, 0, 0], count: 4 } 
        } 
    },
    { 
        type: 'tagFaces', 
        params: { 
            tag: 'arm_r_root', 
            query: { closestTo: [0.8, 1.3, 0], normalDot:[1, 0, 0], count: 4 } 
        } 
    },
    
    // Extrude the arms directly. The roundness comes from the segmented extrusion and final smoothing.
    { 
        type: 'extrudeFaces', 
        params: { 
            query: { tag: 'arm_l_root' }, 
            distance: 3.2, 
            steps: 8, 
            scale: 0.75, 
            assignCapTag: 'hand_l',
            clearTags: true
        } 
    },
    { 
        type: 'extrudeFaces', 
        params: { 
            query: { tag: 'arm_r_root' }, 
            distance: 3.2, 
            steps: 8, 
            scale: 0.75, 
            assignCapTag: 'hand_r',
            clearTags: true
        } 
    }
];

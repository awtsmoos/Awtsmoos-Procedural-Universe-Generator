
// B"H
/**
 * @file legMod.js
 * @brief Logic for manifesting the stance of the Golem. The two pillars are restored.
 */

export const LEG_MODS =[
    // B"H - THE TIKKUN (THE FIX): The torso's local space after the `torsoMod` scale
    // ranges from Y=-1.5 to Y=1.5. The legs MUST be rooted at the bottom, at Y=-1.5.
    { 
        type: 'tagFaces', 
        params: { 
            tag: 'leg_l_root', 
            query: { closestTo:[-0.45, -1.5, 0], normalDot:[0, -1, 0], count: 2 } 
        } 
    },
    { 
        type: 'tagFaces', 
        params: { 
            tag: 'leg_r_root', 
            query: { closestTo:[0.45, -1.5, 0], normalDot:[0, -1, 0], count: 2 } 
        } 
    },

    // Extend Legs Downward from the pre-subdivided torso base
    { 
        type: 'extrudeFaces', 
        params: { 
            query: { tag: 'leg_l_root' }, 
            distance: 4.0, 
            steps: 8, 
            scale: 0.7, 
            assignCapTag: 'foot_l', 
            clearTags: true 
        } 
    },
    { 
        type: 'extrudeFaces', 
        params: { 
            query: { tag: 'leg_r_root' }, 
            distance: 4.0, 
            steps: 8, 
            scale: 0.7, 
            assignCapTag: 'foot_r', 
            clearTags: true 
        } 
    }
];

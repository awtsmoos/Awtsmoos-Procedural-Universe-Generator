
// B"H
/**
 * @file jumpFall.js
 * @brief Dynamic vertical transit animations.
 */

export const ANIM_JUMP_FALL = {
    // --- JUMP (UPWARD THRUST) ---
    "jump_start_pelvis": {
        keyframes:[
            { time: 0.0, position: [0, 0.0, 0], rotation:[0, 0, 0] },
            { time: 0.1, position:[0, -0.4, 0], rotation: [0.1, 0, 0] }, // Squat down
            { time: 0.3, position: [0, 0.2, 0], rotation:[-0.05, 0, 0] } // Launch up
        ]
    },
    "jump_start_legs": {
        keyframes:[
            { time: 0.0, rotation: [0, 0, 0] },
            { time: 0.1, rotation: [0.8, 0, 0] }, // Hips hinge
            { time: 0.3, rotation: [-0.4, 0, 0] } // Extend
        ]
    },
    "jump_start_knees": {
        keyframes:[
            { time: 0.0, rotation: [0, 0, 0] },
            { time: 0.1, rotation: [1.6, 0, 0] }, // Deep knee bend opposite to hip
            { time: 0.3, rotation: [0.1, 0, 0] }  // Extend
        ]
    },

    // --- FALL (MID-AIR SUSPENSION) ---
    "fall_pelvis": {
        keyframes: [
            { time: 0.0, rotation:[-0.05, 0, 0] },
            { time: 0.5, rotation:[0.05, 0, 0] },
            { time: 1.0, rotation:[-0.05, 0, 0] }
        ]
    },
    "fall_legs": {
        keyframes:[
            { time: 0.0, rotation: [0.2, 0, 0] }, 
            { time: 0.5, rotation: [0.1, 0, 0] },
            { time: 1.0, rotation: [0.2, 0, 0] }
        ]
    },
    "fall_knees": {
        keyframes:[
            { time: 0.0, rotation: [0.1, 0, 0] }, 
            { time: 1.0, rotation: [0.1, 0, 0] }
        ]
    },
    "fall_arms": {
        keyframes: [
            { time: 0.0, rotation:[0, 0, 0.9] }, 
            { time: 0.5, rotation:[0, 0, 1.2] },
            { time: 1.0, rotation:[0, 0, 0.9] }
        ]
    }
};


// B"H
/**
 * @file idle.js
 * @brief Deep, hyper-realistic living idle state spanning 10 seconds.
 */
export const ANIM_IDLE = {
    // Arms resting naturally by the sides with slight breathing sway
    "idle_arm_l": {
        keyframes:[
            { time: 0.0, rotation: [0, 0, 1.45] },
            { time: 2.5, rotation: [0, 0, 1.48] },
            { time: 5.0, rotation: [0, 0, 1.43] },
            { time: 7.5, rotation: [0, 0, 1.46] },
            { time: 10.0, rotation: [0, 0, 1.45] }
        ]
    },
    "idle_arm_r": {
        keyframes:[
            { time: 0.0, rotation: [0, 0, -1.45] },
            { time: 2.5, rotation: [0, 0, -1.48] },
            { time: 5.0, rotation: [0, 0, -1.43] },
            { time: 7.5, rotation: [0, 0, -1.46] },
            { time: 10.0, rotation: [0, 0, -1.45] }
        ]
    },
    
    // Leg stability with subtle weight shifting
    "idle_legs_l": { 
        keyframes:[
            { time: 0.0, rotation: [0, 0, 0] },
            { time: 5.0, rotation: [0.05, 0, 0] }, // Shift weight forward slightly
            { time: 10.0, rotation: [0, 0, 0] }
        ] 
    },
    "idle_legs_r": { 
        keyframes:[
            { time: 0.0, rotation: [0, 0, 0] },
            { time: 5.0, rotation: [-0.05, 0, 0] }, // Shift weight back slightly
            { time: 10.0, rotation: [0, 0, 0] }
        ] 
    },
    
    "idle_knee_l": { keyframes: [{time:0, rotation:[0.1,0,0]}] },
    "idle_knee_r": { keyframes: [{time:0, rotation:[0.1,0,0]}] },
    
    // B"H - Complex Diaphragmatic Breathing and Weight Shifting
    "idle_breathing": {
        keyframes:[
            { time: 0.0, position: [0, 0.00, 0], rotation: [0, 0, 0] },
            { time: 2.5, position: [0, 0.05, 0], rotation:[0, 0.05, 0] }, // Inhale, slight twist
            { time: 5.0, position:[0, 0.00, 0], rotation: [0, 0, 0] },    // Exhale
            { time: 7.5, position:[0, 0.04, 0], rotation: [0, -0.03, 0] },// Inhale, counter-twist
            { time: 10.0, position: [0, 0.00, 0], rotation:[0, 0, 0] }
        ]
    },

    // B"H - Spinal sway to keep the torso organic
    "idle_spine_1": {
        keyframes:[
            { time: 0.0, rotation: [0, 0, 0] },
            { time: 3.0, rotation:[0.02, 0, 0.02] },
            { time: 7.0, rotation:[-0.01, 0, -0.01] },
            { time: 10.0, rotation: [0, 0, 0] }
        ]
    },
    "idle_spine_2": {
        keyframes: [
            { time: 0.0, rotation:[0, 0, 0] },
            { time: 4.0, rotation:[0.03, 0, -0.02] },
            { time: 8.0, rotation:[-0.02, 0, 0.02] },
            { time: 10.0, rotation:[0, 0, 0] }
        ]
    },

    // B"H - The searching gaze (Looking around)
    "idle_neck": {
        keyframes: [
            { time: 0.0, rotation:[0, 0, 0] },
            { time: 2.0, rotation:[0, 0.2, 0] }, // Look right
            { time: 3.5, rotation:[0, 0.2, 0] }, // Hold
            { time: 5.0, rotation:[0, 0, 0] },   // Center
            { time: 6.5, rotation:[0, -0.15, 0] }, // Look left
            { time: 8.0, rotation: [0, -0.15, 0] }, // Hold
            { time: 10.0, rotation: [0, 0, 0] }
        ]
    }
};

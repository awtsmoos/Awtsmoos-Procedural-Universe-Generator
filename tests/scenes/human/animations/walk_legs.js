
// B"H
/**
 * @file walk_legs.js
 * @brief The stride of the lower pillars, carrying the vessel across the earth.
 */
export const WALK_LEGS = {
    // --- HIPS (Forward / Backward Swing) ---
    "walk_hip_l": {
        keyframes:[
            { time: 0.0, rotation:[ 0.5, 0, 0] }, 
            { time: 0.3, rotation:[ 0.0, 0, 0] }, 
            { time: 0.6, rotation: [-0.5, 0, 0] }, 
            { time: 0.9, rotation: [ 0.0, 0, 0] }, 
            { time: 1.2, rotation: [ 0.5, 0, 0] }  
        ]
    },
    "walk_hip_r": {
        keyframes:[
            { time: 0.0, rotation: [-0.5, 0, 0] }, 
            { time: 0.3, rotation: [ 0.0, 0, 0] }, 
            { time: 0.6, rotation: [ 0.5, 0, 0] }, 
            { time: 0.9, rotation:[ 0.0, 0, 0] }, 
            { time: 1.2, rotation:[-0.5, 0, 0] }  
        ]
    },

    // --- KNEES (The Shock Absorbers) ---
    "walk_knee_l": {
        keyframes:[
            { time: 0.0, rotation:[ 0.1, 0, 0] }, // Contact (slight bend)
            { time: 0.3, rotation:[ 0.3, 0, 0] }, // Down (absorbing weight)
            { time: 0.6, rotation:[ 0.6, 0, 0] }, // Push off
            { time: 0.9, rotation:[ 1.0, 0, 0] }, // Passing through
            { time: 1.2, rotation:[ 0.1, 0, 0] }
        ]
    },
    "walk_knee_r": {
        keyframes:[
            { time: 0.0, rotation:[ 0.6, 0, 0] }, // Push off
            { time: 0.3, rotation:[ 1.0, 0, 0] }, // Passing through
            { time: 0.6, rotation:[ 0.1, 0, 0] }, // Contact
            { time: 0.9, rotation:[ 0.3, 0, 0] }, // Down
            { time: 1.2, rotation:[ 0.6, 0, 0] }
        ]
    }
};

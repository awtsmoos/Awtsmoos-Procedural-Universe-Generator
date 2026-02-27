
// B"H
/**
 * @file walk_arms.js
 * @brief The rhythmic swing of the upper limbs during locomotion.
 */
export const WALK_ARMS = {
    // --- ARMS (Shoulder Rotation) ---
    "walk_arm_l": {
        keyframes:[
            { time: 0.0, rotation:[-0.4, 0, 1.45] },
            { time: 0.3, rotation:[ 0.0, 0, 1.50] },
            { time: 0.6, rotation:[ 0.4, 0, 1.45] },
            { time: 0.9, rotation:[ 0.0, 0, 1.50] },
            { time: 1.2, rotation:[-0.4, 0, 1.45] }
        ]
    },
    "walk_arm_r": {
        keyframes:[
            { time: 0.0, rotation:[ 0.4, 0, -1.45] },
            { time: 0.3, rotation:[ 0.0, 0, -1.50] },
            { time: 0.6, rotation: [-0.4, 0, -1.45] },
            { time: 0.9, rotation:[ 0.0, 0, -1.50] },
            { time: 1.2, rotation:[ 0.4, 0, -1.45] }
        ]
    },

    // --- ELBOWS (Subtle Flexion) ---
    // Bends slightly when arm swings forward to look natural
    "walk_elbow_l": {
        keyframes:[
            { time: 0.0, rotation: [0, 0, -0.1] }, // Arm back, straight
            { time: 0.6, rotation: [0, 0, -0.4] }, // Arm forward, bend
            { time: 1.2, rotation: [0, 0, -0.1] }
        ]
    },
    "walk_elbow_r": {
        keyframes:[
            { time: 0.0, rotation: [0, 0, 0.4] }, // Arm forward, bend
            { time: 0.6, rotation: [0, 0, 0.1] }, // Arm back, straight
            { time: 1.2, rotation: [0, 0, 0.4] }
        ]
    }
};

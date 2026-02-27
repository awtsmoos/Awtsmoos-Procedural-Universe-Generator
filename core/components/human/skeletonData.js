
// B"H
/**
 * @file skeletonData.js
 * @brief Fixed measurements to unify Spirit and Vessel.
 */

export const HUMAN_SKELETON_DATA = {
    bones:[
        { id: 'pelvis', parent: null, position: [0, -1.5, 0] },
        { id: 'spine_1', parent: 'pelvis', position:[0, 1.5, 0] }, 
        { id: 'spine_2', parent: 'spine_1', position: [0, 1.5, 0] }, 
        { id: 'neck', parent: 'spine_2', position: [0, 0.4, 0] }, 
        { id: 'head', parent: 'neck', position: [0, 0.8, 0] },
        
        { id: 'shoulder_l', parent: 'spine_2', position:[-0.8, 0.0, 0] }, 
        { id: 'arm_l_upper', parent: 'shoulder_l', position: [-1.2, 0, 0] },
        { id: 'elbow_l', parent: 'arm_l_upper', position:[-1.2, 0, 0] },
        { id: 'hand_l', parent: 'elbow_l', position: [-0.8, 0, 0] },

        { id: 'shoulder_r', parent: 'spine_2', position: [0.8, 0.0, 0] },
        { id: 'arm_r_upper', parent: 'shoulder_r', position:[1.2, 0, 0] },
        { id: 'elbow_r', parent: 'arm_r_upper', position: [1.4, 0, 0] },
        { id: 'hand_r', parent: 'elbow_r', position: [0.6, 0, 0] },

        { id: 'hip_l', parent: 'pelvis', position:[-0.45, 0, 0] },
        { id: 'knee_l', parent: 'hip_l', position:[0, -1.9, 0] },
        { id: 'foot_l', parent: 'knee_l', position: [0, -1.9, 0] },

        { id: 'hip_r', parent: 'pelvis', position: [0.45, 0, 0] },
        { id: 'knee_r', parent: 'hip_r', position:[0, -1.9, 0] },
        { id: 'foot_r', parent: 'knee_r', position: [0, -1.9, 0] }
    ]
};

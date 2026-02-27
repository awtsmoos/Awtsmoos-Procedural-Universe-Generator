
// B"H
/**
 * @file testCrudeJawScene.js
 * @brief Baseline rigging test: Two boxes, two bones. 
 *        Manifests TOTAL closure through intentional vertex intersection.
 */
export const SCENE_DATA = {
    tracks: {
        "crude_chew": { keyframes: [
            { time: 0, rotation: [-0.4, 0, 0] }, // Massive over-close
            { time: 1.0, rotation: [0.6, 0, 0] }, // Open
            { time: 2.0, rotation: [-0.4, 0, 0] }  // Tight Shut
        ]}
    },
    camera: { initialPosition: [-12, 6, 12], target: [0, 0, 0] },
    sky: { enabled: true },
    globalShaderVars: {
        uAmbientLightColor: [0.3, 0.3, 0.35],
        uDirectionalLightColor: [1.1, 1.1, 1.0],
        uLightDirection: [0.5, 1.0, 0.5]
    },
    objects: function() {
        return [
            {
                id: 'crude_rigged_head',
                primitive: 'uvSphere',
                parameters: { radius: 1.0, rings: 4, segments: 4, color: [0.8, 0.8, 0.8, 1.0] },
                skeleton: {
                    bones: [
                        { id: 'skull_root', parent: null, position: [0, 0.5, 0] },
                        // Hinge moved further forward.
                        { id: 'jaw_hinge', parent: 'skull_root', position: [0, 0.0, -1.0] }
                    ]
                },
                modifiers: [
                    // --- Upper Box (Skull) ---
                    { type: 'scaleRings', params: { rings: [0, 2], scale: [3, 1, 2.5] } },
                    { type: 'translateRings', params: { rings: [0, 2], translation: [0, 0.5, 0] } },
                    { type: 'colorRings', params: { rings: [0, 2], color: [0.6, 0.6, 0.6, 1.0] } },
                    
                    // --- Lower Box (Jaw) ---
                    { type: 'scaleRings', params: { rings: [3, 4], scale: [2.8, 1, 2.3] } },
                    // Overlap skull bottom by 0.3 units at rest.
                    { type: 'translateRings', params: { rings: [3, 4], translation: [0, -0.7, 0.8] } },
                    { type: 'colorRings', params: { rings: [3, 4], color: [0.9, 0.95, 1.0, 1.0] } },
                    
                    // --- Rigging ---
                    { type: 'weightRings', params: { rings: [0, 2], boneIndices: [0,0,0,0], boneWeights: [1,0,0,0] } },
                    { type: 'weightRings', params: { rings: [3, 4], boneIndices: [1,0,0,0], boneWeights: [1,0,0,0] } },
                    
                    { type: 'skinning' },
                    { type: 'smoothNormals' }
                ],
                animations: [ { boneId: 'jaw_hinge', track: 'crude_chew', speed: 1.0 } ],
                keyframes: [{ time: 0, position: [0, 0, 0] }]
            },
            {
                id: 'ground_ref',
                primitive: 'grid',
                parameters: { size: 30, divisions: 15, color: [0.4, 0.4, 0.4, 1] },
                keyframes: [{ time: 0, position: [0, -6, 0] }]
            }
        ];
    }
};

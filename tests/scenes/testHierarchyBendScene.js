// B"H
/**
 * @file testHierarchyBendScene.js
 * @brief This scene manifests an articulated pole, a chain of hierarchical objects
 *        simulating a bone system. Each "bone" rotates with a phase-shifted animation,
 *        creating a complex, organic, and controlled bending motion that reveals the
 *        divine order of interconnected causality.
 */

/**
 * B"H - This function programmatically constructs the chain of "bone" segments.
 * It creates a parent-child hierarchy, where each segment is positioned relative
 * to the one before it, forming a continuous, articulated pole.
 * @returns {object} The root object of the articulated pole hierarchy.
 */
function createArticulatedPole() {
    const segmentCount = 8;
    const segmentHeight = 1.0;
    const segmentWidth = 0.8;
    const baseHeight = 0.5;
    const baseWidth = 1.2;

    // The root of our hierarchy, the stable foundation.
    let rootParent = {
        id: 'bone_base',
        primitive: 'cube',
        parameters: { size: 1.0, color: [0.4, 0.45, 0.5, 1.0] },
        modifiers: [ { type: 'scaleMesh', scale: [baseWidth, baseHeight, baseWidth] } ],
        // Positioned so its bottom rests exactly at y=0.
        keyframes: [ { time: 0, position: [0, baseHeight / 2, 0], rotation: [0,0,0], scale: [1,1,1] } ],
        children: []
    };
    
    let currentParent = rootParent;

    for (let i = 0; i < segmentCount; i++) {
        const parentHeightForCalc = (i === 0) ? baseHeight : segmentHeight;

        const newSegment = {
            id: `bone_segment_${i}`,
            primitive: 'cube',
            parameters: { size: 1.0, color: [0.5, 0.55, 0.6, 1.0] },
            modifiers: [ { type: 'scaleMesh', scale: [segmentWidth, segmentHeight, segmentWidth] } ],
            // Position this segment's center relative to its parent's center,
            // such that its bottom rests on the parent's top.
            keyframes: [ { time: 0, position: [0, (parentHeightForCalc / 2) + (segmentHeight / 2), 0], rotation: [0,0,0], scale: [1,1,1] } ],
            // Apply the waving animation with a phase offset for each segment.
            animations: [ { track: 'waving', speed: 1.0, offset: i * 2.5 } ],
            children: []
        };
        currentParent.children.push(newSegment);
        currentParent = newSegment; // The new segment becomes the parent for the next iteration.
    }

    return rootParent;
}

export const SCENE_DATA = {
    tracks: {
        // A single track defining a complex, multi-axis wave.
        // This is applied to each joint with an offset, creating the flowing motion.
        "waving": {
             keyframes: [
                 { time: 0, rotation: [0, 0, 0] },
                 { time: 5, rotation: [0, 0, 0.6] }, // Bend on Z axis
                 { time: 10, rotation: [0, 0, 0] },
                 { time: 15, rotation: [0.6, 0, 0] }, // Bend on X axis
                 { time: 20, rotation: [0, 0, 0] }
             ]
        }
    },
    camera: {
        initialPosition: [0, 8, 15],
        target: [0, 4, 0],
    },
    sky: { enabled: true },
    globalShaderVars: {
        uAmbientLightColor: [0.3, 0.3, 0.4],
        uDirectionalLightColor: [1.0, 1.0, 0.9],
        uLightDirection: [0.8, 1.0, 0.5],
    },
    objects: [
        // Generate and add the articulated pole to the scene.
        createArticulatedPole(),
        // A solid ground plane, placed just below y=0 to prevent z-fighting.
        {
            id: 'ground',
            primitive: 'plane',
            parameters: { size: 40, color: [0.3, 0.3, 0.3, 1.0] },
            keyframes: [{ time: 0, position: [0, -0.01, 0], rotation: [0,0,0], scale: [1,1,1] }]
        }
    ]
};
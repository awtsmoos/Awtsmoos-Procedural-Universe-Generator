
// B"H
/**
 * @file headMod.js
 * @chapter THE CROWN OF WISDOM
 * 
 * The neck arises as a stout pillar, then widens to receive the great light 
 * of consciousness. We use progressive extrusion and spherical sculpting 
 * to ensure the head is a volume, not a plane.
 */

export const HEAD_MODS =[
    { 
        type: 'tagFaces', 
        params: { 
            tag: 'neck_root', 
            query: { closestTo:[0, 1.5, 0], normalDot: [0, 1, 0], count: 4 } 
        } 
    },
    
    // 1. Initial Rounding of the Neck Connection
    { type: 'subdivide', params: { query: { tag: 'neck_root' }, levels: 1 }, smooth: true },
    
    // 2. Extrude the Cylindrical Neck
    { 
        type: 'extrudeFaces', 
        params: { 
            query: { tag: 'neck_root' }, 
            distance: 0.5, 
            steps: 2, 
            scale: [0.7, 1.0, 0.7], 
            assignCapTag: 'head_base', 
            assignSideTag: 'neck_walls',
            clearTags: true
        } 
    },

    // 3. Bloom into the Head Box (Initial expansion)
    { 
        type: 'extrudeFaces', 
        params: { 
            query: { tag: 'head_base' }, 
            distance: 0.4, 
            steps: 1, 
            scale:[2.2, 1.0, 2.2], // Widen significantly in 3D
            assignCapTag: 'head_volume', 
            assignSideTag: 'jaw_area',
            clearTags: true
        } 
    },
    
    // 4. Manifest the Cranium Height
    { 
        type: 'extrudeFaces', 
        params: { 
            query: { tag: 'head_volume' }, 
            distance: 1.5, 
            steps: 4, 
            scale:[0.85, 1.0, 0.85], // Gentle taper as we go up
            assignCapTag: 'head_top', 
            assignSideTag: 'head_walls',
            clearTags: true
        } 
    },

    // 5. THE SPHERIZATION: Force the blocky head into a round form
    { 
        type: 'sculpt', 
        params: { 
            center: [0, 5.0, 0], // Center of the extruded volume
            radius: 2.5, 
            amount: [0.6, 0.3, 0.6], // Push vertices out to form a sphere
            falloff: 'smooth' 
        } 
    },

    // 6. Refinement Pass: Soften all head faces
    { type: 'subdivide', params: { query: { tag: 'head_walls' }, levels: 1 }, smooth: true },
    { type: 'subdivide', params: { query: { tag: 'jaw_area' }, levels: 1 }, smooth: true },
    { type: 'subdivide', params: { query: { tag: 'head_top' }, levels: 1 }, smooth: true }
];

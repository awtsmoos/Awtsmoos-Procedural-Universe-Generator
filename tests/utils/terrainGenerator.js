
// B"H
/**
 * @file terrainGenerator.js
 * @brief Procedurally manifests a physical landscape.
 */

export function createPhysicsTerrain() {
    return {
        id: 'physics_terrain',
        primitive: 'plane',
        parameters: { 
            size: 2000.0, // Set size directly in primitive to ensure bounds are correct from birth
            color: [0.5, 0.5, 0.5, 1.0] 
        },
        modifiers: [
            // 1. Subdivide (Level 7 = 128x128 grid approx)
            { type: 'subdivide', levels: 7 },

            // 2. SCULPTING PHASE
            
            // A. Global Roughness
            { type: 'sculpt', center: [0,0,0], radius: 1500, amount: [0, 60, 0], falloff: 'linear', noise: 1.0 },

            // B. The Obstacle Course (Sharp Hills nearby)
            { type: 'sculpt', center: [50, 0, 50], radius: 40, amount: [0, 30, 0], falloff: 'dome' },
            { type: 'sculpt', center: [-50, 0, 50], radius: 40, amount: [0, 40, 0], falloff: 'sharp' },
            
            // C. The Valley Walls
            { type: 'sculpt', center: [400, 0, 0], radius: 300, amount: [0, 200, 0], falloff: 'smooth' },
            { type: 'sculpt', center: [-400, 0, 0], radius: 300, amount: [0, 200, 0], falloff: 'smooth' },

            // 3. COLORING
            { 
                type: 'colorByHeight', 
                min: -20.0, 
                max: 150.0,
                colorLow: [0.1, 0.5, 0.1, 1.0], // Bright Green Grass
                colorHigh: [0.8, 0.7, 0.6, 1.0]  // Rocky peaks
            },

            // 4. SMOOTHING
            { type: 'smoothNormals' }
        ],
        // B"H - Tag as a collider so the Octree Builder picks it up
        simulation: { type: 'static_collider' },
        keyframes: [{ time: 0, position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] }]
    };
}

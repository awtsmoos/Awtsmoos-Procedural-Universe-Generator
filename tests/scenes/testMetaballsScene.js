
// B"H
/**
 * @file testMetaballsScene.js
 * @brief Water Flow: A complex ground plane with a stump and paths for splitting.
 */
export const SCENE_DATA = {
    camera: {
        initialPosition: [0, 500, 1000], 
        target: [0, 0, 0], 
    },
    sky: { enabled: true },
    globalShaderVars: {
        uLightDirection: [0.4, 1.0, 0.4],
        uAmbientLightColor: [0.4, 0.4, 0.5], 
        uDirectionalLightColor: [1.8, 1.7, 1.6], 
    },
    objects: function() {
        const objects = [];
        const ballCount = 35; 
        const arenaSize = 2000;

        // 1. THE COMPLEX SCULPTED GROUND
        objects.push({
            id: 'complexGround',
            primitive: 'plane',
            parameters: { size: 1.0, color: [0.03, 0.04, 0.06, 1.0] }, 
            modifiers: [ 
                { type: 'scaleMesh', scale: [arenaSize, 1, arenaSize] },
                { type: 'subdivide', levels: 6 }, 
                
                // A. THE STUMP (Central Bulge to SPLIT water)
                { type: 'sculpt', center: [0, 0, -250], radius: 100, amount: [0, 140, 0], falloff: 'dome' },

                // B. THE FURROWS (Paths for water to follow)
                // Path Left
                { type: 'sculpt', center: [-150, 0, 100], radius: 120, amount: [0, -120, 0], falloff: 'smooth' },
                // Path Right
                { type: 'sculpt', center: [150, 0, 100], radius: 120, amount: [0, -120, 0], falloff: 'smooth' },
                
                // C. THE POOLS (Basins at the end)
                { type: 'sculpt', center: [-250, 0, 500], radius: 300, amount: [0, -180, 0], falloff: 'smooth' },
                { type: 'sculpt', center: [250, 0, 500], radius: 300, amount: [0, -180, 0], falloff: 'smooth' },

                { type: 'smoothNormals' }
            ],
            simulation: { type: 'static_collider' },
            shaderVars: { 
                uMaterialType: 'reflective', uMetallic: 0.1, uRoughness: 0.35,
                uBaseColor: [0.1, 0.12, 0.15]
            },
            keyframes: [{ time: 0, position: [0, 0, 0], rotation: [0,0,0], scale: [1,1,1] }]
        });

        // 2. THE CRYSTALLINE WATER FLUID
        objects.push({
            id: 'metaballSurface',
            primitive: 'none',
            isMetaballSurface: true,
            shaderVars: {
                uMaterialType: 'reflective', 
                uBaseColor: [0.0, 0.5, 1.0], // Azure Blue
                uMetallic: 0.5, uRoughness: 0.02
            },
            keyframes: []
        });

        // 3. WATER SOURCE (Dropping onto the Stump)
        for (let i = 0; i < ballCount; i++) {
            const jitter = 25.0;
            const x = (Math.random() - 0.5) * jitter;
            const z = (Math.random() - 0.5) * jitter - 250; // Over stump
            const y = 350.0 + i * 16.0; 
            const radius = 9.0; 
            
            objects.push({
                id: `metaball_driver_${i}`, 
                primitive: 'sphere',
                visible: false,
                isMetaballSource: true,
                simulation: { 
                    type: 'rigid_body', 
                    config: { 
                        mass: 16.0, radius: radius, restitution: 0.05, 
                        friction: 0.0, 
                        initialPosition: [x, y, z], initialVelocity: [0, -60, 0] 
                    }
                },
                keyframes: []
            });
        }
        
        return objects;
    }
};

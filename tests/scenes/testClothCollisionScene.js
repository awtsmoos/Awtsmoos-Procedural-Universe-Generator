// B"H
/**
 * @file testClothCollisionScene.js
 * @brief This scene manifests the divine dialogue between a yielding cloth and a firm cube.
 *        The cloth falls under gravity and drapes over the cube, which is treated as a
 *        static collider with an octree for efficient collision detection.
 */
export const SCENE_DATA = {
    camera: {
        initialPosition: [0, 8, 20],
        target: [0, 2, 0],
    },
    sky: { enabled: true },
    globalShaderVars: {
        uAmbientLightColor: [0.3, 0.3, 0.35],
        uDirectionalLightColor: [1.0, 1.0, 0.9],
        uLightDirection: [0.5, 1.0, 0.5],
        // B"H - No wind, only the pure downward pull of creation.
        uWindVector: [0, 0, 0]
    },
    objects: [
        {
            id: 'falling_cloth',
            primitive: 'plane',
            parameters: { size: 1.0, color: [0.8, 0.2, 0.2, 1.0] },
            doubleSided: true,
            modifiers: [
                { type: 'scaleMesh', scale: [12, 1, 12] },
                { type: 'rotateMesh', axis: 'x', angle: 0.1 }, // slight tilt to prevent perfect symmetry
                { type: 'translateMesh', translation: [0, 6, 0] },
                { type: 'subdivide', levels: 5 } // 32x32 grid for smooth deformation
            ],
            simulation: {
                type: 'cloth',
                config: {
                    stiffness: 0.9,
                    mass: 0.1, // Light cloth
                    drag: 0.02,
                    pinFunction: null // Let it fall freely
                }
            },
            keyframes: [{ time: 0, position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] }]
        },
        {
            id: 'collider_cube',
            primitive: 'cube',
            parameters: { size: 4.0, color: [0.6, 0.6, 0.7, 1.0] },
            simulation: {
                type: 'static_collider' // This tells the physics engine to build an octree
            },
            keyframes: [{ time: 0, position: [0, 2, 0], rotation: [0, 0.2, 0], scale: [1, 1, 1] }]
        },
        {
            id: 'ground_plane',
            primitive: 'plane',
            parameters: { size: 40, color: [0.3, 0.3, 0.3, 1.0]},
            simulation: { 
                type: 'static_collider' // The ground is also a static collider
            },
            keyframes: [{ time: 0, position: [0, -0.1, 0] }]
        }
    ],
    // B"H - Post-load hook to manifest interactive controls.
    postLoadCallback: function(renderer) {
        const ui = renderer.uiManager;
        const clothSystem = renderer.clothSystem;
        if (!ui || !clothSystem) return;

        const btn = document.createElement('button');
        btn.textContent = '🌬️ Blow Wind';
        btn.style.cssText = `
            width: 100%;
            padding: 10px;
            margin-top: 10px;
            background: linear-gradient(135deg, #00c6ff, #0072ff);
            color: white;
            border: none;
            font-weight: bold;
            cursor: pointer;
            border-radius: 4px;
            transition: transform 0.1s ease;
        `;
        btn.onmousedown = () => btn.style.transform = 'scale(0.95)';
        btn.onmouseup = () => btn.style.transform = 'scale(1.0)';
        
        btn.addEventListener('click', () => {
            // A strong gust from the side and slightly upwards
            const gustVector = [8000, 2000, 4000]; 
            const duration = 0.5; // seconds
            clothSystem.applyGust(gustVector, duration);
        });

        ui.addCustomControl(btn);
    }
};
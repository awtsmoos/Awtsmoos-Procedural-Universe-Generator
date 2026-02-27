
// B"H
import { generateSpinTrack } from '../../core/animation/keyframeUtils.js';

/**
 * @file testPrimitivesScene.js
 * @brief A showcase of fundamental geometric primitives with advanced procedural materials and shadows.
 *        Demonstrates:
 *        - Shadow Mapping (Objects casting on floor)
 *        - Procedural Patterns (Checkers, Rainbow, Polka, Stripes)
 *        - Unified Lighting
 */
export const SCENE_DATA = {
    tracks: {
        "globalSpin": generateSpinTrack(15, 'y', [0, 0, 0], [1, 1, 1]),
    },
    camera: {
        initialPosition: [0, 8, 14], 
        target: [0, 2, 0],
        animations: [] 
    },
    globalShaderVars: {
        uAmbientLightColor: [0.3, 0.3, 0.35],
        uDirectionalLightColor: [1.1, 1.1, 1.0], 
        uLightDirection: [0.4, 0.9, 0.5], // High angle for good shadows
    },
    objects: [
        // --- FLOOR PLANE (RECEIVES SHADOWS) ---
        {
            id: 'groundPlane',
            primitive: 'plane', // Native plane (quad)
            parameters: { size: 30, color: [0.8, 0.8, 0.8, 1.0] },
            shaderVars: { uPatternType: 1 }, // 1 = Checkered
            keyframes: [{ time: 0, position: [0, 0, 0], rotation: [0,0,0], scale: [1,1,1] }]
        },

        // --- ROW 1: SPHERES ---
        {
            id: 'spherePattern',
            primitive: 'sphere',
            parameters: { radius: 1.0, widthSegments: 32, heightSegments: 24, color: [1.0, 1.0, 1.0, 1.0], smooth: true },
            shaderVars: { uPatternType: 4 }, // 4 = Rainbow
            keyframes: [{ time: 0, position: [-3, 1.5, -4.5], rotation: [0,0,0], scale: [1,1,1] }],
            animations: [{ track: "globalSpin", speed: 1.0 }]
        },
        {
            id: 'spherePolka',
            primitive: 'sphere',
            parameters: { radius: 1.0, widthSegments: 32, heightSegments: 24, color: [0.9, 0.2, 0.2, 1.0], smooth: true },
            shaderVars: { uPatternType: 3 }, // 3 = Polka Dots
            keyframes: [{ time: 0, position: [3, 1.5, -4.5], rotation: [0,0,0], scale: [1,1,1] }],
            animations: [{ track: "globalSpin", speed: 1.0 }]
        },

        // --- ROW 2: CYLINDERS ---
        {
            id: 'cylinderStripes',
            primitive: 'cylinder',
            parameters: { radiusTop: 0.8, radiusBottom: 0.8, height: 2.0, radialSegments: 32, color: [0.2, 0.8, 0.2, 1.0], smooth: true },
            shaderVars: { uPatternType: 2 }, // 2 = Stripes
            keyframes: [{ time: 0, position: [-3, 1.5, -1.5], rotation: [0,0,0], scale: [1,1,1] }],
            animations: [{ track: "globalSpin", speed: 0.8 }]
        },
        {
            id: 'cylinderNeon',
            primitive: 'cylinder',
            parameters: { radiusTop: 0.8, radiusBottom: 0.8, height: 2.0, radialSegments: 32, color: [0.1, 0.1, 0.1, 1.0], smooth: true },
            shaderVars: { uPatternType: 5 }, // 5 = Neon Grid
            keyframes: [{ time: 0, position: [3, 1.5, -1.5], rotation: [0,0,0], scale: [1,1,1] }],
            animations: [{ track: "globalSpin", speed: 0.8 }]
        },

        // --- ROW 3: TORUSES ---
        {
            id: 'torusSolid',
            primitive: 'torus',
            parameters: { radius: 0.8, tube: 0.3, radialSegments: 24, tubularSegments: 48, color: [0.2, 0.4, 0.9, 1.0], smooth: true },
            shaderVars: { uPatternType: 0 }, // 0 = Solid
            keyframes: [{ time: 0, position: [-3, 1.5, 1.5], rotation: [Math.PI/4,0,0], scale: [1,1,1] }], 
            animations: [{ track: "globalSpin", speed: 1.2 }]
        },
        {
            id: 'torusCheck',
            primitive: 'torus',
            parameters: { radius: 0.8, tube: 0.3, radialSegments: 24, tubularSegments: 48, color: [0.8, 0.2, 0.8, 1.0], smooth: true },
            shaderVars: { uPatternType: 1 }, // 1 = Checkered (on a torus looks glitchy cool)
            keyframes: [{ time: 0, position: [3, 1.5, 1.5], rotation: [Math.PI/4,0,0], scale: [1,1,1] }],
            animations: [{ track: "globalSpin", speed: 1.2 }]
        },

        // --- ROW 4: ICOSPHERES ---
        {
            id: 'icosphereFlat',
            primitive: 'icosphere',
            parameters: { radius: 1.0, subdivisions: 1, color: [0.2, 0.9, 0.9, 1.0], smooth: false },
            keyframes: [{ time: 0, position: [-3, 1.5, 4.5], rotation: [0,0,0], scale: [1,1,1] }],
            animations: [{ track: "globalSpin", speed: 1.0 }]
        },
        {
            id: 'icosphereSmooth',
            primitive: 'icosphere',
            parameters: { radius: 1.0, subdivisions: 3, color: [0.9, 0.6, 0.1, 1.0], smooth: true },
            shaderVars: { uPatternType: 5 }, // Neon
            keyframes: [{ time: 0, position: [3, 1.5, 4.5], rotation: [0,0,0], scale: [1,1,1] }],
            animations: [{ track: "globalSpin", speed: 1.0 }]
        },

        // --- CENTERPIECE: CUBE ---
        {
            id: 'cubeCenter',
            primitive: 'cube',
            parameters: { size: 2.0, color: [0.9, 0.9, 0.9, 1.0] },
            shaderVars: { uPatternType: 2 }, // Stripes
            keyframes: [{ time: 0, position: [0, 2.0, 0], rotation: [Math.PI/4, Math.PI/4, 0], scale: [1,1,1] }],
            animations: [{ track: "globalSpin", speed: -1.0 }]
        }
    ]
};

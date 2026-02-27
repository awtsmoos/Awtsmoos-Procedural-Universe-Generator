// B"H
/**
 * @file sphere.js
 * @brief This module contains the blueprint for a simple, golden sphere, a fundamental
 *        component of the Menorah, known as the 'kaftor'.
 */

/**
 * B"H - Generates the scene object data for a golden sphere.
 * @param {object} config - Configuration { id, position, radius }.
 * @returns {object} A scene object definition.
 */
export function createSphere({ id, position, radius }) {
    const goldMaterial = { uMaterialType: 'reflective', uBaseColor: [0.83, 0.68, 0.21], uMetallic: 1.0, uRoughness: 0.1 };
    
    return {
        id: id,
        primitive: 'sphere',
        parameters: { 
            radius: radius, 
            widthSegments: 32, 
            heightSegments: 24, 
            smooth: true 
        },
        shaderVars: goldMaterial,
        keyframes: [{ time: 0, position: position }]
    };
}

// B"H
import { getQuadrantLidMesh } from './eyelids.js';

/**
 * B"H - Calculates the Euler rotation needed for an eye at worldPos to look at targetPos.
 * @returns {Array} [pitch, yaw, 0]
 */
export function getLookAtRotation(eyePos, targetPos) {
    const dx = targetPos[0] - eyePos[0];
    const dy = targetPos[1] - eyePos[1];
    const dz = targetPos[2] - eyePos[2];
    const distXZ = Math.sqrt(dx * dx + dz * dz);
    // Yaw around Y, Pitch around X
    const yaw = Math.atan2(dx, dz);
    const pitch = Math.atan2(-dy, distXZ);
    return [pitch, yaw, 0];
}

/**
 * B"H - Manifests a complete Living Eye object structure.
 */
export function createLivingEye(config) {
    const { id, position = [0,0,0], irisColor = [0.1, 0.4, 0.9], lookAtTarget, animations = {} } = config;
    
    const topLidMesh = getQuadrantLidMesh(true);
    const bottomLidMesh = getQuadrantLidMesh(false);
    
    // B"H - Use the new specialized 'skin' material for non-shiny lids
    const lidShader = { uMaterialType: 'skin', uBaseColor: [0.94, 0.76, 0.64] };

    const lookRot = lookAtTarget ? getLookAtRotation(position, lookAtTarget) : [0, 0, 0];

    return {
        id: id + '_sclera',
        primitive: 'sphere',
        parameters: { radius: 1.0, widthSegments: 64, heightSegments: 48, color: [0.98, 0.98, 1.0, 1.0], smooth: true },
        keyframes: [ { time: 0, position: position, rotation: [0, 0, 0], scale: [1, 1, 1] } ],
        children: [
            {
                id: id + '_iris',
                primitive: 'sphere',
                parameters: { radius: 0.53, widthSegments: 48, heightSegments: 36, color: [...irisColor, 1.0], smooth: true },
                keyframes: [ { time: 0, position: [0, 0, 0.55], rotation: lookRot, scale: [1,1,1] } ],
                animations: animations.iris || [],
                children: [
                    {
                        id: id + '_pupil',
                        primitive: 'sphere',
                        parameters: { radius: 0.26, widthSegments: 32, heightSegments: 24, color: [0,0,0,1], smooth: true },
                        keyframes: [ { time: 0, position: [0, 0, 0.3], rotation: [0,0,0], scale: [1,1,1] } ]
                    }
                ]
            },
            { id: id + '_topLid', ...topLidMesh, shaderVars: lidShader, animations: animations.topLid || [] },
            { id: id + '_bottomLid', ...bottomLidMesh, shaderVars: lidShader, animations: animations.bottomLid || [] }
        ]
    };
}

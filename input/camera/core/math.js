
// B"H
/**
 * @file math.js
 * @brief Spherical-to-Cartesian logic for camera positioning.
 */
import { Vec3 } from '../../../core/math/vec3.js';

export const AyinMath = {
    /**
     * B"H - Calculates the Cartesian position from spherical coordinates.
     * @param {Array} target - [x,y,z] look-at target.
     * @param {number} radius - Distance from target.
     * @param {number} alpha - Horizontal angle (azimuth).
     * @param {number} beta - Vertical angle (elevation).
     * @returns {Array} [x,y,z]
     */
    getSphericalPosition(target, radius, alpha, beta) {
        const x = target[0] + radius * Math.cos(beta) * Math.sin(alpha);
        const y = target[1] + radius * Math.sin(beta);
        const z = target[2] + radius * Math.cos(beta) * Math.cos(alpha);
        return [x, y, z];
    },

    /**
     * B"H - Clamps an angle to prevent gimbal lock or ground dipping.
     */
    clampAngle(angle, min, max) {
        return Math.max(min, Math.min(max, angle));
    },

    /**
     * B"H - Wraps a value around a range (e.g. for continuous rotation).
     */
    wrapAngle(angle) {
        const twoPi = Math.PI * 2;
        while (angle < 0) angle += twoPi;
        while (angle >= twoPi) angle -= twoPi;
        return angle;
    }
};

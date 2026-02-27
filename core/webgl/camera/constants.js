
// B"H
/**
 * @file constants.js
 * @brief Divine defaults for the viewing frustum.
 */

export const CAMERA_DEFAULTS = {
    FOV: (60 * Math.PI) / 180,
    NEAR: 0.1,
    // B"H - Infinite Far Plane: Allowing the Stars at 50,000+ units to manifest
    FAR: 1000000.0, 
    RADIUS: 30.0,
    ALPHA: Math.PI / 4,
    BETA: Math.PI / 6,
    TARGET: [0, 4.5, 0], // Focusing higher for the humanoid
    UP: [0, 1, 0]
};

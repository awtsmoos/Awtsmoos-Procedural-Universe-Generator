// B"H
/**
 * @file projections.js
 * @brief This module provides functions for creating projection and view matrices.
 */

import { mat4_core } from './core.js'; 

export const mat4_projections = {
    perspective: (fov, aspect, near, far) => {
        const out = new Float32Array(16).fill(0);
        const f = 1.0 / Math.tan(fov * 0.5);
        const invRange = 1.0 / (near - far);
        out[0] = f / aspect;
        out[5] = f;
        out[10] = (near + far) * invRange;
        out[11] = -1;
        out[14] = (2 * near * far) * invRange;
        return out;
    },

    ortho: (left, right, bottom, top, near, far) => {
        const out = new Float32Array(16).fill(0);
        const lr = 1 / (left - right);
        const bt = 1 / (bottom - top);
        const nf = 1 / (near - far);
        out[0] = -2 * lr;
        out[5] = -2 * bt;
        out[10] = 2 * nf;
        out[12] = (left + right) * lr;
        out[13] = (top + bottom) * bt;
        out[14] = (far + near) * nf;
        out[15] = 1;
        return out;
    },

    lookAt: (out, eye, center, up) => {
        let eyex = eye[0], eyey = eye[1], eyez = eye[2];
        let upx = up[0], upy = up[1], upz = up[2];
        let centerx = center[0], centery = center[1], centerz = center[2];

        if (Math.abs(eyex - centerx) < 0.000001 &&
            Math.abs(eyey - centery) < 0.000001 &&
            Math.abs(eyez - centerz) < 0.000001) {
            return mat4_core.identity(); 
        }

        // Z = normalize(eye - center)
        let z0 = eyex - centerx;
        let z1 = eyey - centery;
        let z2 = eyez - centerz;
        let len = 1 / Math.sqrt(z0 * z0 + z1 * z1 + z2 * z2);
        z0 *= len; z1 *= len; z2 *= len;

        // X = normalize(cross(up, z))
        let x0 = upy * z2 - upz * z1;
        let x1 = upz * z0 - upx * z2;
        let x2 = upx * z1 - upy * z0;
        len = Math.sqrt(x0 * x0 + x1 * x1 + x2 * x2);
        if (!len) { x0 = 0; x1 = 0; x2 = 0; } else { len = 1 / len; x0 *= len; x1 *= len; x2 *= len; }

        // Y = cross(z, x)
        let y0 = z1 * x2 - z2 * x1;
        let y1 = z2 * x0 - z0 * x2;
        let y2 = z0 * x1 - z1 * x0;
        len = Math.sqrt(y0 * y0 + y1 * y1 + y2 * y2);
        if (!len) { y0 = 0; y1 = 0; y2 = 0; } else { len = 1 / len; y0 *= len; y1 *= len; y2 *= len; }

        // B"H - Construct Column-Major View Matrix
        // Rows of the Rotation are the Columns of the Array (transpose of World)
        out[0] = x0;  out[1] = y0;  out[2] = z0;  out[3] = 0;
        out[4] = x1;  out[5] = y1;  out[6] = z1;  out[7] = 0;
        out[8] = x2;  out[9] = y2;  out[10] = z2; out[11] = 0;
        
        out[12] = -(x0 * eyex + x1 * eyey + x2 * eyez);
        out[13] = -(y0 * eyex + y1 * eyey + y2 * eyez);
        out[14] = -(z0 * eyex + z1 * eyey + z2 * eyez);
        out[15] = 1;

        return out;
    }
};

// B"H
/**
 * @file testHairScene.js
 * @brief Manifests a fully groomed head with natural randomness and organic distribution.
 */
import { generateSpinTrack } from '../../core/animation/keyframeUtils.js';
import { Vec3 } from '../../core/math/vec3.js';
import { generatePrismStrand } from '../../core/geometry/generators/hairGeometry.js';
import { getFibonacciSpherePoints } from '../../core/math/sampling/fibonacci.js';

function createHairPatch(id, config) {
    const { 
        count, 
        sphereRadius, 
        direction, 
        angleLimit, 
        length, 
        width,
        combStrength,
        combDir,
        colorBase,
        colorTip
    } = config;

    // 1. Generate reusable strand geometry
    const { positions, indices } = generatePrismStrand(8, 0.5);

    // 2. Calculate distribution
    // Safety clamp to avoid Infinity
    const limit = Math.max(-0.99, Math.min(0.99, angleLimit));
    const ratio = (1.0 - limit) / 2.0;
    const totalPointsNeeded = Math.ceil(count / ratio);
    
    // Generate deterministic even points
    const spherePoints = getFibonacciSpherePoints(totalPointsNeeded);
    
    const iOffsets = [];
    const iNormals = [];
    const iRandoms = [];

    const dirNorm = Vec3.normalize(direction);
    let validCount = 0;
    
    // B"H - Jitter Factor: Displaces roots from the perfect grid
    const JITTER = 0.08; 

    // 3. Filter points
    for(let i=0; i<spherePoints.length; i++) {
        if (validCount >= count) break;
        
        // Start with even point
        let p = [...spherePoints[i]];
        
        // B"H - Apply Random Jitter to break uniformity
        p[0] += (Math.random() - 0.5) * JITTER;
        p[1] += (Math.random() - 0.5) * JITTER;
        p[2] += (Math.random() - 0.5) * JITTER;
        
        // Re-normalize to stick to surface
        const len = Math.sqrt(p[0]*p[0] + p[1]*p[1] + p[2]*p[2]);
        p[0] /= len; p[1] /= len; p[2] /= len;
        
        // Check alignment with patch direction
        const dot = p[0]*dirNorm[0] + p[1]*dirNorm[1] + p[2]*dirNorm[2];
        
        if (dot > limit) {
            // Position on sphere surface
            iOffsets.push(p[0] * sphereRadius, p[1] * sphereRadius, p[2] * sphereRadius);
            
            // Normal is just the direction from center (p)
            iNormals.push(p[0], p[1], p[2]);
            
            // Random for variety (Used for length and width modulation)
            iRandoms.push(Math.random());
            
            validCount++;
        }
    }

    return {
        id: id, 
        primitive: 'none', 
        positions: positions, 
        indices: indices,
        instanceCount: validCount, 
        instanceOffsets: new Float32Array(iOffsets), 
        instanceNormals: new Float32Array(iNormals), 
        instanceRandoms: new Float32Array(iRandoms),
        hairParams: {
            colorBase: colorBase, 
            colorTip: colorTip, 
            length: length, 
            width: width,
            combStrength: combStrength,
            combDir: combDir
        },
        shaderVars: { uMaterialType: 'hair' },
        keyframes: [{ time: 0, position: [0, 0, 0] }],
        animations: [{ track: 'spin', speed: 0.003 }] 
    };
}

export const SCENE_DATA = {
    tracks: { "spin": generateSpinTrack(600, 'y') },
    camera: { initialPosition: [0, 2, 10], target: [0, 0, 0] },
    sky: { enabled: true },
    globalShaderVars: { 
        uAmbientLightColor: [0.55, 0.55, 0.6], 
        uDirectionalLightColor: [1.3, 1.3, 1.25], 
        uLightDirection: [0.6, 1.0, 0.8] 
    },
    objects: function() {
        const radius = 3.0;
        const colorBase = [0.35, 0.25, 0.18];
        const colorTip = [0.65, 0.55, 0.35];

        // 1. Scalp (Reduced Density, Natural Look)
        const scalp = createHairPatch('hair_scalp', {
            count: 5500, // Reduced from 8000
            sphereRadius: radius,
            direction: [0, 1, 0], // UP
            angleLimit: 0.3, 
            length: 0.85,
            width: 0.12,
            combStrength: 0.6,
            combDir: [0, -1, 0], 
            colorBase, colorTip
        });

        // 2. Sideburns (Connecting strips)
        const sideL = createHairPatch('hair_side_l', {
            count: 700, // Reduced from 1200
            sphereRadius: radius,
            direction: [-0.9, 0.1, 0.3], 
            angleLimit: 0.85, 
            length: 1.2,
            width: 0.12,
            combStrength: 0.8,
            combDir: [0, -1, 0],
            colorBase, colorTip
        });

        const sideR = createHairPatch('hair_side_r', {
            count: 700, // Reduced from 1200
            sphereRadius: radius,
            direction: [0.9, 0.1, 0.3], 
            angleLimit: 0.85, 
            length: 1.2,
            width: 0.12,
            combStrength: 0.8,
            combDir: [0, -1, 0],
            colorBase, colorTip
        });

        // 3. Beard
        const beard = createHairPatch('hair_beard', {
            count: 1600, // Reduced from 2500
            sphereRadius: radius,
            direction: [0, -0.6, 0.8], 
            angleLimit: 0.7, 
            length: 1.8,
            width: 0.13,
            combStrength: 0.95, 
            combDir: [0, -1, 0], 
            colorBase, colorTip
        });

        return [ 
            scalp, 
            sideL, sideR,
            beard,
            { 
                id: 'scalp_base', 
                primitive: 'sphere', 
                parameters: { radius: 2.95, color: [0.35, 0.25, 0.18, 1] }, 
                keyframes: [{ time: 0, position: [0, 0, 0] }] 
            } 
        ];
    }
};

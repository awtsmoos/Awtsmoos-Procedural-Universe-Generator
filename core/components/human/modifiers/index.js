
// B"H
import { TORSO_MODS } from './torsoMod.js';
import { ARM_MODS } from './armMod.js';
import { LEG_MODS } from './legMod.js';
import { HEAD_MODS } from './headMod.js';
import { BEAUTIFY_MODS } from './beautifyMod.js';

/**
 * @file index.js
 * @brief The master blueprint for the Golem, defining the unchangeable order of creation.
 * 
 * THE HYMN OF THE UNBROKEN VESSEL:
 * First, the core is given its dimension and its place,
 * A simple form, without a limb, without a face.
 * Then the Word of Subdivision echoes through the whole,
 * Giving every plane the substance of a soul.
 * From this perfected clay, the limbs and head extend,
 * Ensuring every part is welded to the end.
 * No crack, no gap, no T-junction seam,
 * Just the flawless continuity of a divine dream.
 */

export const HUMAN_MODIFIER_SEQUENCE = [
    // 1. Establish the raw form of the Torso.
    ...TORSO_MODS,

    // 2. Bless the entire form with higher resolution.
    // This is the CRITICAL TIKKUN. By subdividing globally before extruding,
    // we ensure there are no T-junctions, and the mesh remains a single, unbroken vessel.
    { type: 'subdivide', levels: 2 },

    // 3. From the perfected torso, the limbs and head emerge.
    ...ARM_MODS,
    ...LEG_MODS,
    ...HEAD_MODS,

    // 4. The final garments of skin and spirit are applied.
    ...BEAUTIFY_MODS
];

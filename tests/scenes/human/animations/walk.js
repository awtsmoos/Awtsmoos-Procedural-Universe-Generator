
// B"H
/**
 * @file walk.js
 * @brief Fluid, natural alternating walk cycle. 
 *        Chesed and Gevurah perfectly balanced, now modularized into holy vessels.
 */
import { WALK_ARMS } from './walk_arms.js';
import { WALK_LEGS } from './walk_legs.js';
import { WALK_CORE } from './walk_core.js';

export const ANIM_WALK = {
    ...WALK_ARMS,
    ...WALK_LEGS,
    ...WALK_CORE
};


// B"H
import { ANIM_WALK } from './animations/walk.js';
import { ANIM_IDLE } from './animations/idle.js';
import { ANIM_JUMP_FALL } from './animations/jumpFall.js';

export const HUMAN_ANIMATIONS = {
    ...ANIM_WALK,
    ...ANIM_IDLE,
    ...ANIM_JUMP_FALL
};

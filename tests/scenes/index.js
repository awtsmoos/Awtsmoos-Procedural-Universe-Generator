
// B"H
/**
 * @file index.js (scenes)
 */

import { SCENE_DATA as SIMPLE_CUBE_SCENE } from './testSimpleCubeScene.js';
import { SCENE_DATA as EXTREME_MACRO_SCENE } from './testExtremeMacroScene.js';
import { SCENE_DATA as FACE_QUERY_SCENE } from './testFaceQueryScene.js';
import { SCENE_DATA as HUMAN_SCENE } from './testHumanScene.js';
import { SCENE_DATA as ARK_SCENE } from './testArkScene.js';
import { SCENE_DATA as MENORAH_SCENE } from './testMenorahScene.js';
import { SCENE_DATA as EYE_SCENE } from './testEyeScene.js';
import { SCENE_DATA as JAW_SCENE } from './testJawScene.js';
import { SCENE_DATA as CRUDE_JAW_SCENE } from './testCrudeJawScene.js';
import { SCENE_DATA as SKINNING_SCENE } from './testSkinningScene.js';
import { SCENE_DATA as ADVANCED_ANIM_SCENE } from './testAdvancedAnimationScene.js';
import { SCENE_DATA as HIERARCHY_BEND_SCENE } from './testHierarchyBendScene.js';
import { SCENE_DATA as SHADER_BEND_SCENE } from './testBendScene.js';
import { SCENE_DATA as METABALLS_SCENE } from './testMetaballsScene.js';
import { SCENE_DATA as MARBLE_SCENE } from './testMarbleScene.js';
import { SCENE_DATA as HOUSE_SCENE } from './testHouseScene.js';
import { SCENE_DATA as TERRAIN_SCENE } from './testTerrainScene.js';
import { SCENE_DATA as FLAG_SCENE } from './testFlagScene.js';
import { SCENE_DATA as CLOTH_COLLISION_SCENE } from './testClothCollisionScene.js';
import { SCENE_DATA as MATERIALS_SCENE } from './testMaterialsScene.js';
import { SCENE_DATA as CSG_SCENE } from './testCSGScene.js';
import { SCENE_DATA as GRASS_SCENE } from './testGrassScene.js';
import { SCENE_DATA as WHEEL_SCENE } from './testWheelScene.js';
import { SCENE_DATA as TUBE_SCENE } from './testTubeScene.js';
import { SCENE_DATA as PRIMITIVES_SCENE } from './testPrimitivesScene.js';
import { SCENE_DATA as HAIR_SCENE } from './testHairScene.js';
import { SCENE_DATA as TREE_SCENE } from './testTreeScene.js';
import { SCENE_DATA as TEXT_SCENE } from './testTextScene.js';
import { SCENE_DATA as ARRAY_SCENE } from './testArrayScene.js';
import { SCENE_DATA as SCULPT_SPHERE_SCENE } from './testSculptSphereScene.js';

export const SCENES = {
    'Instant Simple Cube': SIMPLE_CUBE_SCENE,
    'Human Mesh (T-Pose)': HUMAN_SCENE,
    'Face Query Extrusion': FACE_QUERY_SCENE,
    'Extreme Macro Fractal': EXTREME_MACRO_SCENE,
    'The Ark': ARK_SCENE,
    'Menorah Components': MENORAH_SCENE,
    'Sculpted Sphere': SCULPT_SPHERE_SCENE,
    'Array Modifier': ARRAY_SCENE,
    '3D Text Generator': TEXT_SCENE,
    'Procedural Tree': TREE_SCENE,
    'Hairy Sphere': HAIR_SCENE,
    'Advanced Animation': ADVANCED_ANIM_SCENE,
    'Jaw Bone': JAW_SCENE,
    'Crude Jaw (Diagnostic)': CRUDE_JAW_SCENE,
    'Eyeball': EYE_SCENE,
    'Skinned Armature': SKINNING_SCENE,
    'Hierarchical Bend': HIERARCHY_BEND_SCENE,
    'Shader Bend': SHADER_BEND_SCENE,
    'Metaballs (GPU Mesh)': METABALLS_SCENE,
    'Marble Run': MARBLE_SCENE,
    'Procedural House': HOUSE_SCENE,
    'Sculpted Terrain': TERRAIN_SCENE,
    'Cloth on Cube': CLOTH_COLLISION_SCENE,
    'Cloth Flag': FLAG_SCENE,
    'Precious Metals': MATERIALS_SCENE,
    'CSG Operations': CSG_SCENE,
    'Instanced Grass': GRASS_SCENE,
    'Extruded Wheel': WHEEL_SCENE,
    'Procedural Tubes': TUBE_SCENE,
    'Primitive Shapes': PRIMITIVES_SCENE,
};


// B"H
import { getHumanSceneObjects } from './human/humanSceneObjects.js';
import { HUMAN_ANIMATIONS } from './human/humanAnimations.js';

export const SCENE_DATA = {
    globalShaderVars: {
        uAmbientLightColor:[0.38, 0.44, 0.52], 
        uDirectionalLightColor:[1.15, 1.1, 1.0],
        uSunAngles: { lat: 35, lon: -45 },
        uWindVector:[0.5, 0.05, 0.3],
        uSunIntensity: 0.58 
    },

    tracks: HUMAN_ANIMATIONS,

    camera: { 
        initialPosition:[-60, 80, 180], 
        target:[0, 25.0, 0] 
    },
    
    sky: { enabled: true },

    objects: function() {
        const objects = getHumanSceneObjects();
        const human = objects.find(o => o.id === 'golem_manifest');
        if (human) {
            human.keyframes =[{ 
                time: 0, 
                position:[0, 240, 0], 
                rotation:[0, 0, 0], 
                scale:[1, 1, 1] 
            }];
        }
        return objects;
    }
};


// B"H
/**
 * @file materialRegistry.js
 * @brief The Warehouse of Divine Garments.
 */
import { SkinMaterial } from '../../materials/skinMaterial.js';
import { HairMaterial } from '../../materials/hairMaterial.js';
import { LeafMaterial } from '../../materials/leafMaterial.js'; 
import { LambertMaterial } from '../../materials/lambert/index.js'; 
import { WireframeMaterial } from '../../materials/wireframe/index.js'; 
import { GrassMaterial } from '../../materials/grassMaterial.js';
import { WaterMaterial } from '../../materials/waterMaterial.js';
import { ReflectiveMaterial } from '../../materials/reflectiveMaterial.js';
import { SkinnedMaterial } from '../../materials/skinnedMaterial.js';
import { OceanMaterial } from '../../materials/ocean/index.js'; // B"H

export class MaterialRegistry {
    constructor(gl) {
        this.gl = gl;
        this.instances = new Map();
        
        this.definitions = {
            'skin': { Class: SkinMaterial, programKey: 'skinProgramInfo' },
            'hair': { Class: HairMaterial, programKey: 'hairProgramInfo' },
            'leaf': { Class: LeafMaterial, programKey: 'leafProgramInfo' },
            'lambert': { Class: LambertMaterial, programKey: 'lambertProgramInfo' },
            'wireframe': { Class: WireframeMaterial, programKey: 'wireframeProgramInfo' },
            'grass': { Class: GrassMaterial, programKey: 'grassProgramInfo' },
            'water': { Class: WaterMaterial, programKey: 'waterProgramInfo' },
            'reflective': { Class: ReflectiveMaterial, programKey: 'reflectiveProgramInfo' },
            'skinned': { Class: SkinnedMaterial, programKey: 'skinnedProgramInfo' },
            'ocean': { Class: OceanMaterial, programKey: 'oceanProgramInfo' } // B"H
        };
    }

    /**
     * @param {string} type - The material type key.
     * @param {ProgramManager} programManager - The manager holding compiled programs.
     */
    get(type, programManager) {
        if (this.instances.has(type)) {
            return this.instances.get(type);
        }

        const def = this.definitions[type];
        if (!def) return null;

        const programInfo = programManager[def.programKey];
        if (!programInfo) return null;

        const instance = new def.Class(this.gl);
        instance.setProgram(programInfo);
        
        this.instances.set(type, instance);
        return instance;
    }
}

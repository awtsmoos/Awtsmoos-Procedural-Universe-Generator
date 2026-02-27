
// B"H
/**
 * @file systemManager.js
 * @brief A vessel to hold and manage all the major subsystems of the rendering engine.
 */
import { ShadowSystem } from '../shadows.js';
import { SkySystem } from '../passes/skyPass.js';
import { FlareRenderer } from '../passes/flare/flareRenderer.js';
import { ClothSystem } from '../../../physics/clothSystem.js';
import { RigidBodySystem } from '../../../physics/rigidBodySystem.js';
import { MetaballSystem } from '../../../physics/metaballSystem.js';
import { TextureManager } from './textureManager.js';
import { PostProcessingSystem } from '../../postProcessing/index.js';

export class SystemManager {
    constructor(renderer) {
        this.renderer = renderer;
        this.gl = renderer.gl;
        
        this.shadowSystem = null;
        this.skySystem = null;
        this.flareSystem = null;
        this.postProcessingSystem = null;
        this.textureManager = null;
        this.clothSystem = null;
        this.rigidBodySystem = null;
        this.metaballSystem = null;
    }

    init() {
        console.log("B\"H - SystemManager: Initializing all subsystems...");
        
        this.shadowSystem = new ShadowSystem(this.gl);
        this.skySystem = new SkySystem(this.gl);
        this.skySystem.init();
        
        this.flareSystem = new FlareRenderer(this.gl);
        this.flareSystem.init(this.renderer);

        this.postProcessingSystem = new PostProcessingSystem(this.gl);
        this.postProcessingSystem.init();

        this.textureManager = new TextureManager(this.gl);
        this.textureManager.generateCoreTextures();
        
        this.clothSystem = new ClothSystem();
        this.rigidBodySystem = new RigidBodySystem();
        this.metaballSystem = new MetaballSystem();

        console.log("B\"H - SystemManager: All subsystems are online.");
    }

    // B"H - Allow easy access to physics systems for scene loading
    get physicsSystems() {
        return {
            cloth: this.clothSystem,
            rigidBody: this.rigidBodySystem,
            metaball: this.metaballSystem
        };
    }
}

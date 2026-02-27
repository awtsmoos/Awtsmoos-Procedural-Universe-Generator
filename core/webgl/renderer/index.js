
// B"H
/** @file index.js (Renderer) */
import { initWebGL } from './context.js';
import { manageScene } from './sceneManager.js';
import { animationLoop } from './animationLoop.js';
import { Camera } from '../camera/index.js';
import { ProgramManager } from './managers/programManager.js';
import { SystemManager } from './managers/systemManager.js';
import { DrawingManager } from './managers/drawingManager.js';
import { AnimationManager } from '../../animation/animationManager.js';
import { InputManager } from '../../../input/inputManager.js'; 
import { PlayerController } from '../../../input/playerController.js'; 

export class WebglRenderer {
    gl = null; canvas = null;
    camera = null;
    programManager = null;
    systemManager = null;
    drawingManager = null;
    animationManager = null;
    
    inputManager = null;
    playerController = null;
    isPlaying = false;

    sceneParser = null; orbitControls = null;
    rootAnimatedObjects = []; objectMap = new Map();
    cameraAnimation = []; isCameraAnimationEnabled = true;
    shadowsEnabled = true; wireframesEnabled = false; showSkeleton = false; 
    
    startTime = 0; lastFrameTime = 0; sceneData = null; frameCount = 0;

    init(containerId) {
        const context = initWebGL(containerId);
        if (!context) return;
        this.gl = context.gl; this.canvas = context.canvas;
        
        console.log(`B"H - WebglRenderer: Orchestrator Initializing...`);

        this.camera = new Camera();
        this.programManager = new ProgramManager(this.gl);
        this.programManager.init();
        
        this.systemManager = new SystemManager(this);
        this.systemManager.init();

        this.drawingManager = new DrawingManager(this);
        this.animationManager = new AnimationManager();
        
        this.inputManager = new InputManager();
        this.playerController = new PlayerController(this, this.inputManager);

        this.startTime = performance.now(); this.lastFrameTime = this.startTime;

        window.addEventListener('resize', () => this.resize(), false);
        this.resize();
    }

    setPlayMode(enabled) {
        this.isPlaying = enabled;
        if (enabled) {
            console.log("B\"H - Play Mode: ENGAGED.");
            this.inputManager.enable();
            
            const player = this.objectMap.get('golem_manifest');
            if (player) {
                this.playerController.setPlayerObject(player);
                this.isCameraAnimationEnabled = false;
                
                // Adjust Camera
                const pos = player.keyframes[0].position;
                this.camera.state.radius = 15;
                this.camera.state.beta = 0.2; 
                this.camera.state.target = [...pos];
                this.camera.state.isDirty = true;
            } else {
                console.warn("B\"H - Play Mode: No 'golem_manifest' found.");
            }
        } else {
            console.log("B\"H - Play Mode: DISENGAGED.");
            this.inputManager.disable();
            this.playerController.setAnimation('idle'); 
            this.isCameraAnimationEnabled = true;
        }
    }

    get textures() { return this.systemManager.textureManager.textures; }
    get skySystem() { return this.systemManager.skySystem; }
    get flareSystem() { return this.systemManager.flareSystem; }
    get postProcessingSystem() { return this.systemManager.postProcessingSystem; }
    get shadowSystem() { return this.systemManager.shadowSystem; }

    resize() {
        const resized = manageScene.onWindowResize(this);
        if (resized) {
            if (this.camera) { this.camera.state.setAspect(this.canvas.width, this.canvas.height); this.camera.update(); }
            if (this.postProcessingSystem) { this.postProcessingSystem.onResize(this.canvas.width, this.canvas.height); }
        }
    }

    loadScene(sceneData, orbitControls) { manageScene.loadScene(this, sceneData, orbitControls); this.resize(); }
    setCameraAnimationEnabled(enabled) { this.isCameraAnimationEnabled = enabled; }
    setShadowsEnabled(enabled) { manageScene.setShadowsEnabled(this, enabled); }
    setWireframesEnabled(enabled) { manageScene.setWireframesEnabled(this, enabled); }
    setSkeletonEnabled(enabled) { manageScene.setSkeletonEnabled(this, enabled); } 
    
    update(dt) {
        if (this.isPlaying) {
            this.playerController.update(dt);
        }
        
        const { clothSystem, rigidBodySystem, metaballSystem } = this.systemManager;
        if (clothSystem) clothSystem.update(dt);
        if (rigidBodySystem) rigidBodySystem.update(dt);
        if (metaballSystem) metaballSystem.update(dt);
    }

    animate() { animationLoop.animate(this); }
}

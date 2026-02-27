
// B"H
import { WebglRenderer } from './core/webgl/renderer/index.js';
import { UIManager } from './ui/uiManager.js';
import { Logger } from './ui/logger.js';
import { injectStyles } from './styles/cssManager.js';
import { OrbitControls } from './input/orbitControls/index.js';
import { SCENES } from './tests/scenes/index.js';

function initializeApp() {
    if (window.__AWTSMOOS_APP_STARTED__) return;
    window.__AWTSMOOS_APP_STARTED__ = true;

    injectStyles();
    const uiManager = new UIManager();
    uiManager.init('ui-container');
    const logger = new Logger(uiManager);
    logger.init();

    const webglRenderer = new WebglRenderer();
    webglRenderer.init('scene-container');

    // B"H - Handing the Master Context to the Orbit Controls
    const orbitControls = new OrbitControls(webglRenderer.canvas, webglRenderer.camera, webglRenderer);

    uiManager.setCameraAnimCallback((enabled) => webglRenderer.setCameraAnimationEnabled(enabled));
    uiManager.setShadowsCallback((enabled) => webglRenderer.setShadowsEnabled(enabled));
    uiManager.setWireframesCallback((enabled) => webglRenderer.setWireframesEnabled(enabled));
    uiManager.setSkeletonCallback((enabled) => webglRenderer.setSkeletonEnabled(enabled));
    uiManager.setPlayModeCallback((enabled) => webglRenderer.setPlayMode(enabled)); 

    const sceneNames = Object.keys(SCENES);
    const defaultSceneName = 'Human Mesh (T-Pose)';

    webglRenderer.loadScene(SCENES[defaultSceneName], orbitControls);
    webglRenderer.animate();

    uiManager.setTestScripts(sceneNames, (name) => {
        const data = SCENES[name];
        if (data) webglRenderer.loadScene(data, orbitControls);
    });

    console.log('B"H - Application initialized. The Way is open.');
}
initializeApp();

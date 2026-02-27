
// B"H
/**
 * @file drawingManager.js
 * @brief Calibrating the radiance of the World.
 */
import { drawShadowPass } from '../passes/shadowPass.js';
import { drawMainPass } from '../passes/mainPass.js';
import { Coordinates } from '../../../math/coordinates.js';
import { mat4_core } from '../../../math/mat4/core.js';

export class DrawingManager {
    constructor(renderer) {
        this.renderer = renderer;
        this.gl = renderer.gl;
    }

    renderFrame() {
        const r = this.renderer;
        const { gl, postProcessingSystem, camera, sceneParser, skySystem, flareSystem } = r;

        if (!gl || !postProcessingSystem) return;

        camera.state.setAspect(gl.canvas.clientWidth, gl.canvas.clientHeight);
        camera.update();

        let invView = mat4_core.identity();
        let cameraPos = [0, 0, 0];
        if (mat4_core.inverse(invView, camera.getView())) {
            cameraPos =[invView[12], invView[13], invView[14]];
        }

        const globalVars = sceneParser ? { ...sceneParser.globalShaderVars } : {};
        
        if (window.__COSMOS_STATE__) {
            const st = window.__COSMOS_STATE__;
            const sunVec = Coordinates.sphericalToVector(st.sunLat, st.sunLon);
            const diurnalRad = (st.ninthSphereRot * Math.PI) / 180.0;
            const c9 = Math.cos(diurnalRad), s9 = Math.sin(diurnalRad);
            
            const applyDiurnal = (v) => [v[0]*c9 - v[1]*s9, v[0]*s9 + v[1]*c9, v[2]];
            globalVars.uLightDirection = applyDiurnal(sunVec);
            
            // B"H - THE CALIBRATION TIKKUN
            // We cap intensity at 0.65 to ensure the ocean crests don't overexpose.
            const intensity = st.sunIntensity !== undefined ? st.sunIntensity : 0.65;
            globalVars.uSunIntensity = clamp(intensity, 0.1, 0.8);
            
            let sceneLight = (sceneParser?.globalShaderVars?.uDirectionalLightColor) || [1.0, 0.95, 0.9];
            globalVars.uDirectionalLightColor = [
                sceneLight[0] * globalVars.uSunIntensity,
                sceneLight[1] * globalVars.uSunIntensity,
                sceneLight[2] * globalVars.uSunIntensity
            ];

            let sceneAmb = (sceneParser?.globalShaderVars?.uAmbientLightColor) || [0.3, 0.3, 0.35];
            globalVars.uAmbientLightColor = [
                sceneAmb[0] * globalVars.uSunIntensity,
                sceneAmb[1] * globalVars.uSunIntensity,
                sceneAmb[2] * globalVars.uSunIntensity
            ];
            
            globalVars.uCloudDensity = st.cloudDensity;
            globalVars.uNinthSphereRot = diurnalRad; 
        }

        let lightDir = globalVars.uLightDirection ||[0.5, 1.0, 0.8];

        if (r.shadowsEnabled && r.systemManager.shadowSystem) {
            drawShadowPass(r, lightDir);
        }

        postProcessingSystem.beginFrame();
        const sceneFBO = postProcessingSystem.getSceneFBO();

        gl.bindFramebuffer(gl.FRAMEBUFFER, sceneFBO.framebuffer);
        gl.viewport(0, 0, sceneFBO.width, sceneFBO.height);
        gl.clearColor(0.0, 0.0, 0.0, 1.0); 
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

        const skyConfig = sceneParser ? sceneParser.sky : null;
        if ((!skyConfig || skyConfig.enabled !== false) && skySystem) {
            skySystem.draw(camera.getView(), camera.getProjection(), lightDir, globalVars, cameraPos);
        }

        drawMainPass(r, lightDir, globalVars);

        if (flareSystem) flareSystem.draw(camera.getView(), camera.getProjection(), lightDir, globalVars);

        // Sea level is zero, terrain is elevated.
        postProcessingSystem.applyEffectsAndComposite(cameraPos, 0.0);
    }
}

function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

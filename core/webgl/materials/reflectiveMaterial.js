
// B"H
/**
 * @file reflectiveMaterial.js
 * @brief PBR-lite material. Now supports textures for tiled surfaces.
 */
import { mat4_core } from '../../math/mat4/core.js';
import { Drawer } from '../renderer/utils/drawer.js';

export class ReflectiveMaterial {
    constructor(gl) {
        this.gl = gl;
        this.program = null;
        this.programInfo = null;
        this.drawer = null;
    }
    
    setProgram(programInfo) {
        this.program = programInfo.program;
        this.programInfo = programInfo;
        this.drawer = new Drawer(this.gl, this.program);
    }

    _bind(matrices, cameraPos, lightVars, materialVars, shadowSystem, shadowsEnabled, texture = null) {
        this.gl.useProgram(this.program);
        this.gl.uniformMatrix4fv(this.gl.getUniformLocation(this.program, 'uProjectionMatrix'), false, matrices.projection);
        this.gl.uniformMatrix4fv(this.gl.getUniformLocation(this.program, 'uModelViewMatrix'), false, matrices.modelView);
        this.gl.uniformMatrix4fv(this.gl.getUniformLocation(this.program, 'uModelMatrix'), false, matrices.worldModel);
        this.gl.uniformMatrix4fv(this.gl.getUniformLocation(this.program, 'uNormalMatrix'), false, matrices.normal);
        
        this.gl.activeTexture(this.gl.TEXTURE0);
        this.gl.bindTexture(this.gl.TEXTURE_2D, (shadowSystem && shadowSystem.depthTexture) ? shadowSystem.depthTexture : null);
        this.gl.uniform1i(this.gl.getUniformLocation(this.program, 'uShadowMap'), 0);
        this.gl.uniformMatrix4fv(this.gl.getUniformLocation(this.program, 'uLightSpaceMatrix'), false, shadowSystem ? shadowSystem.lightSpaceMatrix : mat4_core.identity());
        this.gl.uniform2f(this.gl.getUniformLocation(this.program, 'uShadowMapSize'), shadowSystem ? shadowSystem.resolution : 1, shadowSystem ? shadowSystem.resolution : 1);
        this.gl.uniform1f(this.gl.getUniformLocation(this.program, 'uShadowsEnabled'), shadowsEnabled ? 1.0 : 0.0);
        
        this.gl.uniform3fv(this.gl.getUniformLocation(this.program, 'uViewPos'), cameraPos);
        this.gl.uniform3fv(this.gl.getUniformLocation(this.program, 'uLightDirection'), lightVars.uLightDirection || [0.5, 1.0, 0.5]);
        this.gl.uniform3fv(this.gl.getUniformLocation(this.program, 'uDirectionalLightColor'), lightVars.uDirectionalLightColor || [1,1,1]);
        this.gl.uniform3fv(this.gl.getUniformLocation(this.program, 'uAmbientLightColor'), lightVars.uAmbientLightColor || [0.1,0.1,0.1]);
        
        this.gl.uniform3fv(this.gl.getUniformLocation(this.program, 'uBaseColor'), materialVars.uBaseColor || [1,1,1]);
        this.gl.uniform1f(this.gl.getUniformLocation(this.program, 'uMetallic'), materialVars.uMetallic ?? 0.0);
        this.gl.uniform1f(this.gl.getUniformLocation(this.program, 'uRoughness'), materialVars.uRoughness ?? 0.5);

        if (texture) {
            this.gl.activeTexture(this.gl.TEXTURE1);
            this.gl.bindTexture(this.gl.TEXTURE_2D, texture);
            this.gl.uniform1i(this.gl.getUniformLocation(this.program, 'uAlbedoMap'), 1);
            this.gl.uniform1f(this.gl.getUniformLocation(this.program, 'uUseTexture'), 1.0);
            this.gl.uniform1f(this.gl.getUniformLocation(this.program, 'uTextureScale'), materialVars.uTextureScale || 1.0);
        } else {
            this.gl.uniform1f(this.gl.getUniformLocation(this.program, 'uUseTexture'), 0.0);
        }
    }

    draw(obj, context) {
        const { renderer, projectionMatrix, viewMatrix, worldModelMatrix, cameraPos, globalShaderVars } = context;
        
        let modelViewMatrix = mat4_core.identity();
        mat4_core.multiply(modelViewMatrix, viewMatrix, worldModelMatrix);

        let normalMatrix = mat4_core.identity();
        let invModel = mat4_core.identity();
        if (mat4_core.inverse(invModel, worldModelMatrix)) {
            mat4_core.transpose(normalMatrix, invModel);
        }
        
        const matVars = { ...globalShaderVars, ...obj.shaderVars };
        const texName = matVars.uTexture;
        const texture = (texName && renderer.textures[texName]) ? renderer.textures[texName] : null;

        this._bind(
            { projection: projectionMatrix, modelView: modelViewMatrix, worldModel: worldModelMatrix, normal: normalMatrix },
            cameraPos,
            globalShaderVars,
            matVars,
            renderer.systemManager.shadowSystem,
            renderer.shadowsEnabled,
            texture
        );

        this.drawer.draw(obj, this.programInfo.attribLocations);
    }
}

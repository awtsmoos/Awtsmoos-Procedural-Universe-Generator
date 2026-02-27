
// B"H
/**
 * @file sceneGraphDrawer.js
 * @brief Master controller of object manifestation across the passes.
 * 
 * CHAPTER 42: THE MERGING OF SPARK AND VESSEL
 * The Bone must dance in the house where it dwells,
 * synchronized perfectly with the digital shells.
 * We pass the world-will to the Skeleton's breath,
 * conquering displacement and the staticness of death.
 * No matter where the parent in space may reside,
 * the bone shall stay aligned, with the mesh as its guide.
 */
import { mat4_core } from '../../../math/mat4/core.js';
import { MaterialRegistry } from '../drawers/materialRegistry.js';
import { drawSkeleton } from '../drawers/drawSkeleton.js'; 
import { drawSkinnedWireframe } from '../drawers/drawSkinnedWireframe.js'; 
import { drawReflectiveObject } from '../drawers/drawReflectiveObject.js';

const PASS_SOLID = 'solid';
const PASS_WIREFRAME = 'wireframe';
const PASS_SKELETON = 'skeleton';

class SceneGraphRenderer {
    /**
     * @param {WebglRenderer} renderer 
     */
    constructor(renderer) {
        this.renderer = renderer;
        this.gl = renderer.gl;
        this.registry = new MaterialRegistry(this.gl);
    }

    /**
     * B"H - Triggers the grand rendering sequence for all active world passes.
     */
    render(projectionMatrix, viewMatrix, cameraPos, lightDir, globalShaderVars) {
        const context = {
            renderer: this.renderer,
            projectionMatrix, viewMatrix, cameraPos, lightDir, globalShaderVars,
            currentTime: (performance.now() - this.renderer.startTime) / 1000,
            worldModelMatrix: mat4_core.identity()
        };

        this._traverseScene(this.renderer.rootAnimatedObjects, context);
    }

    /**
     * B"H - Iterates all passes in the proper sequence of creation.
     */
    _traverseScene(objects, context) {
        // 1. Pass: Solid (Body)
        objects.forEach(obj => this._traverse(obj, context, mat4_core.identity(), PASS_SOLID));

        // 2. Pass: Wireframe (Spirit Pattern)
        if (this.renderer.wireframesEnabled) {
            objects.forEach(obj => this._traverse(obj, context, mat4_core.identity(), PASS_WIREFRAME));
        }

        // 3. Pass: SKELETON (Only when commanded)
        if (this.renderer.showSkeleton) {
            objects.forEach(obj => {
                if (obj.skeletonInstance) {
                    this._traverse(obj, context, mat4_core.identity(), PASS_SKELETON);
                }
            });
        }
    }

    /**
     * B"H - Walks the parent-child lineage, accumulating world transforms.
     */
    _traverse(obj, context, parentMatrix, passType) {
        if (!obj || obj.visible === false || !obj.buffers) return;

        const localMatrix = this.renderer.animationManager.getInterpolatedTransform(obj.id, context.currentTime);
        const worldMatrix = mat4_core.identity();
        mat4_core.multiply(worldMatrix, parentMatrix, localMatrix);
        
        const nodeContext = { ...context, worldModelMatrix: worldMatrix };

        this._dispatchDraw(obj, nodeContext, passType);

        if (obj.children) {
            obj.children.forEach(child => this._traverse(child, nodeContext, worldMatrix, passType));
        }
    }

    /**
     * B"H - Chooses the appropriate material drawer for this specific vessel type and pass.
     */
    _dispatchDraw(obj, ctx, passType) {
        // --- SKELETON PASS ---
        if (passType === PASS_SKELETON) {
            if (obj.skeletonInstance) {
                drawSkeleton(ctx, obj, 
                    this.registry.get('lambert', this.renderer.programManager), 
                    this.registry.get('wireframe', this.renderer.programManager)
                );
            }
            return;
        }

        // --- WIREFRAME PASS ---
        if (passType === PASS_WIREFRAME) {
            if (obj.skeletonInstance) {
                drawSkinnedWireframe(ctx, obj);
            } else {
                const wire = this.registry.get('wireframe', this.renderer.programManager);
                if (wire) wire.draw(obj, ctx);
            }
            return;
        }
        
        // --- SOLID GEOMETRY PASS ---
        if (obj.skeletonInstance) {
             const skinned = this.registry.get('skinned', this.renderer.programManager);
             if (skinned) skinned.draw(obj, ctx);
             return;
        }

        const materialType = (obj.shaderVars?.uMaterialType || 'lambert');
        const material = this.registry.get(materialType, this.renderer.programManager);
        
        if (material && material.draw) {
            if (obj.doubleSided || obj.isMetaballSurface || materialType === 'ocean') {
                this.gl.disable(this.gl.CULL_FACE);
            } else {
                this.gl.enable(this.gl.CULL_FACE);
            }

            material.draw(obj, ctx);
            this.gl.enable(this.gl.CULL_FACE);
        }
    }
}

let instance = null;
/**
 * B"H - Public gateway to the conductor.
 */
export function drawSceneGraph(renderer, projectionMatrix, viewMatrix, cameraPos, lightDir, globalShaderVars) {
    if (!instance || instance.renderer !== renderer) {
        instance = new SceneGraphRenderer(renderer);
    }
    instance.render(projectionMatrix, viewMatrix, cameraPos, lightDir, globalShaderVars);
}

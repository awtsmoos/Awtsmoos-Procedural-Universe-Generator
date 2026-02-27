
// B"H
/**
 * @file sceneParser.js
 * @brief This divine interpreter reads the abstract JSON thought-forms and solidifies them
 *        into tangible WebGL-ready geometries. It gracefully infers static stillness
 *        when dynamic animation tracks are absent, conserving the sacred essence of RAM.
 */

import { generateProceduralGeometry } from '../geometry/geometryGenerator.js';

export class SceneParser {
    globalShaderVars = {};
    tracks = {}; 
    camera = null; 
    sky = null; 

    _parseObject(objData) {
        let geometry;

        const hasPositions = objData.positions && (Array.isArray(objData.positions) || ArrayBuffer.isView(objData.positions));

        if (hasPositions) {
            geometry = {
                positions: objData.positions,
                colors: objData.colors || [],
                normals: objData.normals || [],
                indices: objData.indices || [],
                drawMode: objData.drawMode || 'TRIANGLES'
            };
        } else {
            geometry = generateProceduralGeometry(
                objData.primitive || 'cube', 
                objData.parameters || {},
                objData.modifiers || [],
                objData 
            );
        }

        const instanceCount = objData.instanceCount || geometry.instanceCount || 0;
        const instanceOffsets = objData.instanceOffsets || geometry.instanceOffsets || null;
        const instanceScales = objData.instanceScales || geometry.instanceScales || null;
        const instanceRotations = objData.instanceRotations || geometry.instanceRotations || null;
        const instanceNormals = objData.instanceNormals || geometry.instanceNormals || null;
        const instanceRandoms = objData.instanceRandoms || geometry.instanceRandoms || null;

        // B"H - Extract implicit static transforms if no keyframes are provided.
        // This blesses the engine with the ability to define still objects compactly.
        let keyframes = objData.keyframes || [];
        if (keyframes.length === 0 && (objData.position || objData.rotation || objData.scale)) {
            keyframes = [{
                time: 0,
                position: objData.position || [0, 0, 0],
                rotation: objData.rotation || [0, 0, 0],
                scale: objData.scale || [1, 1, 1]
            }];
        }

        const parsedObj = {
            id: objData.id,
            visible: objData.visible !== false,
            ...geometry, 
            drawMode: geometry.drawMode || 'TRIANGLES',
            shaderVars: objData.shaderVars || {},
            animations: objData.animations ? [...objData.animations] : [],
            keyframes: keyframes,
            skeleton: objData.skeleton || null,
            isMetaballSource: objData.isMetaballSource || false,
            isMetaballSurface: objData.isMetaballSurface || false,
            simulation: objData.simulation || null,
            
            instanceCount,
            instanceOffsets,
            instanceScales,
            instanceRotations,
            instanceNormals,
            instanceRandoms,
            
            hairParams: objData.hairParams || null,
            children: [] 
        };

        if (keyframes.length > 0) {
            const trackId = `track_${objData.id}_auto`;
            this.tracks[trackId] = keyframes;
            parsedObj.animations.unshift({ track: trackId, speed: 1.0 });
        }

        if (objData.children && Array.isArray(objData.children)) {
            parsedObj.children = objData.children.map(childData => this._parseObject(childData));
        }
        return parsedObj;
    }

    parseScene(sceneData) {
        const rootObjects = [];
        this.tracks = sceneData.tracks || {}; 
        this.camera = sceneData.camera || null;
        this.sky = sceneData.sky || { enabled: true }; 

        if (sceneData.globalShaderVars) {
            this.globalShaderVars = sceneData.globalShaderVars;
        }

        let rawObjects = sceneData.objects;
        if (typeof rawObjects === 'function') {
            try {
                rawObjects = rawObjects();
            } catch (e) {
                console.error('B"H - SceneParser Error: Failed to generate dynamic objects:', e);
                rawObjects = [];
            }
        }

        if (rawObjects && Array.isArray(rawObjects)) {
            rawObjects.forEach(objData => {
                rootObjects.push(this._parseObject(objData));
            });
        }

        return { objects: rootObjects, tracks: this.tracks, camera: this.camera, sky: this.sky };
    }
}

// B"H
import { create3DText } from '../../core/text/text3D.js';

export const SCENE_DATA = {
    tracks: {},
    camera: { 
        initialPosition: [0, 5, 50], 
        target: [0, 0, 0] 
    },
    sky: { enabled: true },
    globalShaderVars: {
        uAmbientLightColor: [0.4, 0.4, 0.45], 
        uDirectionalLightColor: [1.0, 0.95, 0.9], 
        uLightDirection: [0.3, 0.5, 1.0] 
    },
    objects: function() {
        const root = {
            id: 'text_root',
            primitive: 'none',
            children: [],
            keyframes: [{ time: 0, position: [0, 0, 0] }]
        };

        // B"H - The "Load Font" button has been removed for purity and simplicity.
        const existingBtn = document.getElementById('font-load-btn');
        if (existingBtn) existingBtn.remove();
        
        // Generate Text using the default, reliable canvas method.
        console.log("B\"H - Creating 3D Text Object...");
        const textObj = create3DText("Shalom Olam", {
            depth: 4,
            color: [1.0, 0.85, 0.4, 1.0] 
        });
        
        // Add reflective material properties to each generated glyph
        if (textObj.children) {
            textObj.children.forEach(c => {
                c.shaderVars = {
                    uMaterialType: 'reflective',
                    uBaseColor: [1.0, 0.8, 0.2],
                    uMetallic: 0.8,
                    uRoughness: 0.2
                };
            });
        }

        root.children.push(textObj);
        
        // Add a ground plane for context
        root.children.push({
            id: 'floor',
            primitive: 'grid',
            parameters: { size: 100, divisions: 20, color: [0.3, 0.3, 0.3, 1] },
            keyframes: [{ time: 0, position: [0, -10, 0], rotation: [0, 0, 0] }]
        });

        return [root];
    }
};

// B"H
/**
 * @file meshData.js
 * @brief Prepares geometry for the GPU, orchestrating the unification of vertices and topology.
 * 
 * THE GATHERING OF SPARKS:
 * From the chaos of raw faces, we gather unique points (Vertices).
 * We consult the EdgeLedger to define the lines of the vessel (Wireframe).
 * We fill the indices array to give the vessel substance (Triangles).
 * All is prepared for the descent into the Buffer.
 */
import { VertexWelder } from './vertexWelder.js';
import { EdgeLedger } from './edgeLedger.js';

export function meshToRenderData(mesh) {
    if (mesh.positions && mesh.positions.constructor === Float32Array) return mesh;

    const positions = [], colors = [], normals = [], indices =[];
    const boneIndices = [], boneWeights =[];
    const ledger = new EdgeLedger();
    
    let hasSkinning = !!mesh.boneIndices;
    if (!hasSkinning && mesh.faces?.length > 0 && mesh.faces[0].vertices?.length > 0) {
        if (mesh.faces[0].vertices[0].boneIndices) hasSkinning = true;
    }

    let indexCounter = 0;
    const vertexMap = new Map();

    if (mesh.faces) {
        mesh.faces.forEach(face => {
            const v = face.vertices;
            const faceIndices =[];

            // 1. Unify Vertices (Welding)
            v.forEach(vertex => {
                const posHash = VertexWelder.getPositionHash(vertex.pos);
                const normKey = vertex.norm ? `|N:${vertex.norm[0].toFixed(3)}` : '';
                const key = `${posHash}|${vertex.col.join(',')}${normKey}`; 
                
                if (vertexMap.has(key)) {
                    faceIndices.push(vertexMap.get(key));
                } else {
                    const newIndex = indexCounter++;
                    vertexMap.set(key, newIndex);
                    faceIndices.push(newIndex);
                    
                    positions.push(...vertex.pos);
                    colors.push(...vertex.col);
                    if (vertex.norm) normals.push(...vertex.norm);
                    
                    if (hasSkinning) {
                        boneIndices.push(...(vertex.boneIndices || [0,0,0,0]));
                        boneWeights.push(...(vertex.boneWeights || [1,0,0,0]));
                    }
                }
            });
            
            // 2. Define Topology (Solid & Wire)
            if (v.length === 3) {
                indices.push(faceIndices[0], faceIndices[1], faceIndices[2]);
                ledger.add(faceIndices[0], faceIndices[1]);
                ledger.add(faceIndices[1], faceIndices[2]);
                ledger.add(faceIndices[2], faceIndices[0]);
                
            } else if (v.length === 4) {
                // Solid: Triangulate (0-1-2, 0-2-3)
                indices.push(faceIndices[0], faceIndices[1], faceIndices[2]);
                indices.push(faceIndices[0], faceIndices[2], faceIndices[3]);
                
                // Wire: STRICT QUAD BOUNDARY. 0-1, 1-2, 2-3, 3-0. No diagonals.
                ledger.add(faceIndices[0], faceIndices[1]);
                ledger.add(faceIndices[1], faceIndices[2]);
                ledger.add(faceIndices[2], faceIndices[3]);
                ledger.add(faceIndices[3], faceIndices[0]);
                
            } else {
                for (let i = 1; i < v.length - 1; i++) {
                    indices.push(faceIndices[0], faceIndices[i], faceIndices[i+1]);
                }
                for (let i = 0; i < v.length; i++) {
                    ledger.add(faceIndices[i], faceIndices[(i+1)%v.length]);
                }
            }
        });
    }

    const wireframeIndices = ledger.getWireframeIndices();
    
    console.log(`B"H - MeshData: Processed ${indexCounter} vertices. Wireframe Edges: ${ledger.getCount()/2}`);

    const finalData = { 
        positions, 
        colors, 
        normals, 
        indices, 
        wireframeIndices: wireframeIndices, 
        wireframeIndicesCount: wireframeIndices.length,
        drawMode: mesh.drawMode || 'TRIANGLES' 
    };

    if (hasSkinning) {
        finalData.boneIndices = boneIndices;
        finalData.boneWeights = boneWeights;
    }
    return finalData;
}

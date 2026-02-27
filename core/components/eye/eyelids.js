// B"H
import { CSG } from '../../geometry/csg/index.js';
import { createCubeMesh } from '../../geometry/primitives/cube.js';
import { createIcosphereMesh } from '../../geometry/primitives/icosphere.js';
import { meshToRenderData } from '../../geometry/utils/meshData.js';
import { Vec3 } from '../../math/vec3.js';

/**
 * B"H - Calculates smooth vertex normals by welding by position.
 */
function smithSmooth(mesh) {
    const { positions, indices } = mesh;
    const normals = new Float32Array(positions.length).fill(0);
    const posToNormal = new Map();
    const getK = (i) => `${positions[i*3].toFixed(4)}|${positions[i*3+1].toFixed(4)}|${positions[i*3+2].toFixed(4)}`;
    for (let i = 0; i < indices.length; i += 3) {
        const i0 = indices[i], i1 = indices[i+1], i2 = indices[i+2];
        const p0 = [positions[i0*3], positions[i0*3+1], positions[i0*3+2]];
        const p1 = [positions[i1*3], positions[i1*3+1], positions[i1*3+2]];
        const p2 = [positions[i2*3], positions[i2*3+1], positions[i2*3+2]];
        const n = Vec3.normalize(Vec3.cross(Vec3.sub(p1, p0), Vec3.sub(p2, p0)));
        [i0, i1, i2].forEach(idx => {
            const k = getK(idx);
            if (!posToNormal.has(k)) posToNormal.set(k, [0,0,0]);
            const acc = posToNormal.get(k);
            acc[0]+=n[0]; acc[1]+=n[1]; acc[2]+=n[2];
        });
    }
    for (let i = 0; i < positions.length / 3; i++) {
        const n = Vec3.normalize(posToNormal.get(getK(i)));
        normals[i*3]=n[0]; normals[i*3+1]=n[1]; normals[i*3+2]=n[2];
    }
    mesh.normals = normals;
    return mesh;
}

/**
 * B"H - Manifests smoothed quadrant eyelid mesh.
 */
export function getQuadrantLidMesh(isTop) {
    const sphere = meshToRenderData(createIcosphereMesh({ radius: 1.15, subdivisions: 3, smooth: true }));
    const cutterH = meshToRenderData(createCubeMesh({ size: 4.0 }));
    for (let i = 0; i < cutterH.positions.length; i += 3) cutterH.positions[i + 1] += isTop ? -2.0 : 2.0; 
    const cutterQ = meshToRenderData(createCubeMesh({ size: 4.0 }));
    for (let i = 0; i < cutterQ.positions.length; i += 3) cutterQ.positions[i + 2] -= 2.0; 
    const csgS = CSG.fromMesh(sphere), csgH = CSG.fromMesh(cutterH), csgQ = CSG.fromMesh(cutterQ);
    const res = smithSmooth(csgS.subtract(csgH).subtract(csgQ).toMesh());
    const vertCount = res.positions.length / 3;
    res.colors = new Float32Array(vertCount * 4).fill(1.0);
    return res;
}
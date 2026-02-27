
// B"H
/**
 * @file skinning.js
 * @brief Calculates bone influences using Volumetric Segment logic.
 * 
 * THE BINDING OF THE FLESH:
 * A bone is not a point; it is a path.
 * We calculate the distance from each vertex to the line segment of the bone.
 * This creates a cylindrical aura of influence, holding the mesh firm.
 */
import { Vec3 } from '../../math/vec3.js';
import { Skeleton } from '../../animation/skeleton.js';

const BONES_PER_VERTEX = 4;

/**
 * Calculates squared distance from point P to segment AB.
 */
function distSqToSegment(p, a, b) {
    const ab = Vec3.sub(b, a);
    const ap = Vec3.sub(p, a);
    const e = Vec3.dot(ap, ab);
    const f = Vec3.dot(ab, ab); // Length squared of segment
    
    // If segment is a point
    if (f < 0.0001) return Vec3.dot(ap, ap);

    let t = e / f; // Projection ratio
    t = Math.max(0.0, Math.min(1.0, t)); // Clamp to segment

    const closest = Vec3.add(a, Vec3.scale(ab, t));
    return Vec3.distSq(p, closest);
}

export function skinningModifier(mesh, skeletonData) {
    if (!skeletonData || !skeletonData.bones) return mesh;

    // 1. Reconstruct skeleton to get Bind Pose World Positions
    const skeleton = new Skeleton(skeletonData.bones);
    skeleton.updateWorldMatrices();

    // 2. Map Bone Indices to World Segments
    const boneSegments = skeleton.bones.map(bone => {
        const start = [bone.worldMatrix[12], bone.worldMatrix[13], bone.worldMatrix[14]];
        const ends =[];
        if (bone.children.length > 0) {
            bone.children.forEach(c => {
                ends.push([c.worldMatrix[12], c.worldMatrix[13], c.worldMatrix[14]]);
            });
        } else {
            // Leaf bone: Extrude slightly along local Y to give it volume
            const yAxis = [bone.worldMatrix[4], bone.worldMatrix[5], bone.worldMatrix[6]];
            ends.push(Vec3.add(start, Vec3.scale(Vec3.normalize(yAxis), 0.5)));
        }
        return { start, ends };
    });

    const processedVertices = new Set();

    mesh.faces.forEach(face => {
        face.vertices.forEach(vertex => {
            if (processedVertices.has(vertex)) return;

            // Only auto-weight if weights are missing or empty
            if (!vertex.boneWeights || vertex.boneWeights.reduce((a,b)=>a+b,0) < 0.01) {
                const influences =[];

                for (let i = 0; i < skeleton.bones.length; i++) {
                    const segmentData = boneSegments[i];
                    let minDistSq = Infinity;

                    if (segmentData.ends.length > 0) {
                        for (const end of segmentData.ends) {
                            const d = distSqToSegment(vertex.pos, segmentData.start, end);
                            if (d < minDistSq) minDistSq = d;
                        }
                    } else {
                        minDistSq = Vec3.distSq(vertex.pos, segmentData.start);
                    }

                    // Weight formula: Inverse distance squared for sharp limb separation
                    const weight = 1.0 / (Math.pow(minDistSq, 2.0) + 0.00001);
                    influences.push({ index: i, weight: weight });
                }

                influences.sort((a, b) => b.weight - a.weight);
                const top = influences.slice(0, BONES_PER_VERTEX);
                let total = top.reduce((sum, inf) => sum + inf.weight, 0);
                
                vertex.boneIndices =[0, 0, 0, 0];
                vertex.boneWeights =[0, 0, 0, 0];
                
                if (total > 0) {
                    top.forEach((inf, i) => {
                        vertex.boneIndices[i] = inf.index;
                        vertex.boneWeights[i] = inf.weight / total;
                    });
                } else {
                    vertex.boneWeights[0] = 1.0; 
                }
            }
            processedVertices.add(vertex);
        });
    });
    
    // Attach array placeholders to satisfy the buffer creator validation
    mesh.boneIndices = []; 
    mesh.boneWeights =[];
    
    return mesh;
}

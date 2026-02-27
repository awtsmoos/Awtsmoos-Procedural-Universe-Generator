// B"H
/**
 * @file polygon.js
 * @brief A convex boundary of creation.
 */
import { Plane } from './plane.js';
import { Vector3D } from '../math/vector3.js';

export class Polygon {
    constructor(vertices, shared, plane) {
        this.vertices = vertices;
        this.shared = shared || null;
        this.plane = plane || Plane.fromVector3Ds(vertices[0].pos, vertices[1].pos, vertices[2].pos);
    }

    flipped() {
        const newvertices = this.vertices.map(v => v.flipped()).reverse();
        return new Polygon(newvertices, this.shared, this.plane.flipped());
    }

    transform(matrix4x4) {
        const newvertices = this.vertices.map(v => v.transform(matrix4x4));
        if (matrix4x4.isMirroring()) newvertices.reverse();
        // Recalculate plane or transform it correctly
        return new Polygon(newvertices, this.shared);
    }

    boundingBox() {
        if (!this.cachedBoundingBox) {
            let min = this.vertices[0].pos.clone(), max = this.vertices[0].pos.clone();
            for (let i = 1; i < this.vertices.length; i++) {
                const p = this.vertices[i].pos;
                min.x = Math.min(min.x, p.x); min.y = Math.min(min.y, p.y); min.z = Math.min(min.z, p.z);
                max.x = Math.max(max.x, p.x); max.y = Math.max(max.y, p.y); max.z = Math.max(max.z, p.z);
            }
            this.cachedBoundingBox = [min, max];
        }
        return this.cachedBoundingBox;
    }

    boundingSphere() {
        const [min, max] = this.boundingBox();
        const center = min.plus(max).times(0.5);
        return [center, max.minus(center).length()];
    }
}

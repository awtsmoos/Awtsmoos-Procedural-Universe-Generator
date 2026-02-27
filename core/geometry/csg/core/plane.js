// B"H
/**
 * @file plane.js
 * @brief A divine boundary that divides space into "before" and "after".
 */
import { Vector3D } from '../math/vector3.js';

const EPSILON = 1e-5;

export class Plane {
    constructor(normal, w) {
        this.normal = normal;
        this.w = w;
    }

    static fromVector3Ds(a, b, c) {
        const n = b.minus(a).cross(c.minus(a)).unit();
        return new Plane(n, n.dot(a));
    }

    flipped() { return new Plane(this.normal.negated(), -this.w); }

    splitPolygon(polygon) {
        const result = { type: null, front: null, back: null };
        const numvertices = polygon.vertices.length;
        if (polygon.plane.equals(this)) {
            result.type = 0; return result;
        }

        const vertexIsBack = [];
        let hasfront = false, hasback = false;
        for (let i = 0; i < numvertices; i++) {
            const t = this.normal.dot(polygon.vertices[i].pos) - this.w;
            const isback = t < -EPSILON;
            vertexIsBack.push(isback);
            if (t > EPSILON) hasfront = true;
            if (t < -EPSILON) hasback = true;
        }

        if (!hasfront && !hasback) {
            result.type = this.normal.dot(polygon.plane.normal) >= 0 ? 0 : 1;
        } else if (!hasback) {
            result.type = 2;
        } else if (!hasfront) {
            result.type = 3;
        } else {
            this._handleSpanning(polygon, vertexIsBack, result);
        }
        return result;
    }

    _handleSpanning(polygon, vertexIsBack, result) {
        result.type = 4;
        const fv = [], bv = [];
        for (let i = 0; i < polygon.vertices.length; i++) {
            const j = (i + 1) % polygon.vertices.length;
            const vi = polygon.vertices[i], vj = polygon.vertices[j];
            const bi = vertexIsBack[i], bj = vertexIsBack[j];
            if (bi === bj) {
                (bi ? bv : fv).push(vi);
            } else {
                const t = (this.w - this.normal.dot(vi.pos)) / this.normal.dot(vj.pos.minus(vi.pos));
                const v = vi.interpolate(vj, t);
                if (bi) { bv.push(vi); bv.push(v); fv.push(v); }
                else { fv.push(vi); fv.push(v); bv.push(v); }
            }
        }
        if (fv.length >= 3) result.front = new polygon.constructor(fv, polygon.shared, polygon.plane);
        if (bv.length >= 3) result.back = new polygon.constructor(bv, polygon.shared, polygon.plane);
    }

    equals(n) { return this.normal.equals(n.normal) && this.w === n.w; }
}

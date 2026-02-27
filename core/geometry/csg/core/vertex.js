// B"H
/**
 * @file vertex.js
 * @brief A singular point in space, potentially carrying the light of color and direction.
 */
import { Vector3D } from '../math/vector3.js';

let tagCounter = 1;

export class Vertex {
    constructor(pos) {
        this.pos = pos;
        this.tag = null;
    }

    getTag() {
        if (!this.tag) this.tag = tagCounter++;
        return this.tag;
    }

    flipped() { return this; }

    interpolate(other, t) {
        return new Vertex(this.pos.lerp(other.pos, t));
    }

    transform(matrix4x4) {
        return new Vertex(matrix4x4.leftMultiply1x3Vector(this.pos));
    }

    clone() {
        return new Vertex(this.pos.clone());
    }
}

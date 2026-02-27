
// B"H
/**
 * @file csg.js
 * @brief The Constructive Solid Geometry master class, manifested with performance in mind.
 */
import { Tree } from './bsp/tree.js';
import { meshToPolygons, polygonsToMesh } from './utils/meshUtils.js';

export class CSG {
    constructor() { this.polygons = []; }

    static fromPolygons(polygons) {
        const csg = new CSG();
        csg.polygons = polygons;
        return csg;
    }

    static fromMesh(renderData) {
        if (!renderData || !renderData.positions || renderData.positions.length === 0) return new CSG();
        return CSG.fromPolygons(meshToPolygons(renderData));
    }

    toMesh() { return polygonsToMesh(this.polygons); }

    union(csg) {
        if (!this.polygons.length) return csg;
        if (!csg.polygons.length) return this;
        const a = new Tree(this.polygons), b = new Tree(csg.polygons);
        a.clipTo(b, false); b.clipTo(a, true); b.invert(); b.clipTo(a, false); b.invert();
        a.addPolygons(b.allPolygons());
        return CSG.fromPolygons(a.allPolygons());
    }

    subtract(csg) {
        if (!this.polygons.length) return new CSG();
        if (!csg.polygons.length) return this;
        const a = new Tree(this.polygons), b = new Tree(csg.polygons);
        a.invert(); a.clipTo(b, false); b.clipTo(a, true); b.invert(); b.clipTo(a, false); b.invert();
        a.addPolygons(b.allPolygons()); a.invert();
        return CSG.fromPolygons(a.allPolygons());
    }

    intersect(csg) {
        if (!this.polygons.length || !csg.polygons.length) return new CSG();
        const a = new Tree(this.polygons), b = new Tree(csg.polygons);
        a.invert(); b.clipTo(a, true); b.invert(); a.clipTo(b, true); b.clipTo(a, true);
        a.addPolygons(b.allPolygons()); a.invert();
        return CSG.fromPolygons(a.allPolygons());
    }
}
